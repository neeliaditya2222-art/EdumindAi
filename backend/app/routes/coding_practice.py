from fastapi import APIRouter, HTTPException, Depends
from app.data.coding_practice_bank import CODING_PRACTICE_BANK
from app.routes.exams import evaluate_coding_submission
from app.models.db_models import UserDB
from app.database import get_db
from app.auth import get_current_user
from datetime import datetime
from typing import Dict, Any

router = APIRouter(prefix="/api/coding-practice", tags=["Coding Practice"])


@router.get("")
async def list_practice_problems(
    current_user: UserDB = Depends(get_current_user),
    db=Depends(get_db)
):
    """Returns all 103 coding practice problems WITHOUT topic/module names."""
    prog = await db.coding_practice_progress.find_one({"student_id": current_user.id})
    solved_ids = set(prog.get("solved_ids", [])) if prog else set()
    saved_code = prog.get("saved_code", {}) if prog else {}

    problems = []
    for idx, p in enumerate(CODING_PRACTICE_BANK, start=1):
        problems.append({
            "id": p["id"],
            "number": idx,
            "difficulty": p["difficulty"],
            "question_text": p["question_text"],
            "starter_code": p["starter_code"],
            "sample_tests": [
                {"call": t["call"], "expected": repr(t["expected"])}
                for t in p.get("sample_tests", [])
            ],
            "solved": p["id"] in solved_ids,
            "saved_code": saved_code.get(p["id"]),
        })

    return {
        "total": len(problems),
        "solved_count": len(solved_ids),
        "problems": problems,
    }


@router.post("/run")
async def run_practice_problem(
    body: Dict[str, Any],
    current_user: UserDB = Depends(get_current_user),
    db=Depends(get_db)
):
    """Runs student Python code against sample tests or full test suite."""
    problem_id = body.get("problem_id")
    code = body.get("code", "")
    submit = bool(body.get("submit", False))

    problem = next((p for p in CODING_PRACTICE_BANK if p["id"] == problem_id), None)
    if not problem:
        raise HTTPException(status_code=404, detail="Problem not found")

    tests = problem.get("test_cases", []) if submit else problem.get("sample_tests", [])
    result = evaluate_coding_submission(code, tests)

    now = datetime.utcnow().isoformat() + "Z"
    update_ops: Dict[str, Any] = {
        "$set": {
            f"saved_code.{problem_id}": code,
            "updated_at": now,
        },
        "$setOnInsert": {
            "student_id": current_user.id,
        }
    }
    if submit and result.get("passed"):
        update_ops["$addToSet"] = {"solved_ids": problem_id}

    await db.coding_practice_progress.update_one(
        {"student_id": current_user.id},
        update_ops,
        upsert=True,
    )

    if submit:
        result["explanation"] = problem.get("explanation", "")
        result["solved"] = bool(result.get("passed"))

    return result
