# =============================================================
# EduMind AI — Exam System Routes
# =============================================================
# Complete examination lifecycle: eligibility, attempts, timer,
# answer persistence, submission, scoring, and result retrieval.
# =============================================================

from fastapi import APIRouter, HTTPException, Depends
from app.models.db_models import UserDB, ExamAttemptDB, CourseEnrollmentDB
from app.data.exam_definitions import EXAM_DEFINITIONS, EXAM_ORDER
from app.data.question_bank import QUESTION_BANK
from app.data.coding_questions import CODING_QUESTIONS
from app.data.course_data import COURSE_CS101
from app.database import get_db
from app.auth import get_current_user
from datetime import datetime, timedelta
from typing import Dict, Any, List
import uuid
import random
import subprocess
import sys
import json

router = APIRouter(prefix="/api/exams", tags=["Examination System"])


# =============================================================
# Helper: Build question set from blueprint
# =============================================================
def build_question_set(
    blueprint: Dict[str, int],
    exclude_ids: List[str] = None,
    coding_blueprint: Dict[str, int] = None
) -> List[Dict[str, Any]]:
    """Selects MCQ and optional coding questions from the bank according to the exam blueprint."""
    exclude_ids = exclude_ids or []
    selected = []

    for module_id, count in blueprint.items():
        pool = [q for q in QUESTION_BANK if q["module_id"] == module_id and q["id"] not in exclude_ids]
        random.shuffle(pool)
        selected.extend(pool[:count])

    random.shuffle(selected)

    safe_questions = []
    for i, q in enumerate(selected):
        safe_questions.append({
            "index": i,
            "id": q["id"],
            "topic": q["topic"],
            "difficulty": q["difficulty"],
            "question_type": q["question_type"],
            "question_text": q["question_text"],
            "options": q["options"],
            "marks": q.get("marks", 2),
        })

    # Append coding questions (for Unit, Mid-Term, Pre-Final, and Final exams)
    if coding_blueprint:
        selected_coding = []
        for unit_id, count in coding_blueprint.items():
            c_pool = [cq for cq in CODING_QUESTIONS if cq["unit_id"] == unit_id and cq["id"] not in exclude_ids]
            random.shuffle(c_pool)
            selected_coding.extend(c_pool[:count])

        for cq in selected_coding:
            safe_questions.append({
                "index": len(safe_questions),
                "id": cq["id"],
                "topic": cq["topic"],
                "difficulty": cq["difficulty"],
                "question_type": "CODING",
                "question_text": cq["question_text"],
                "starter_code": cq["starter_code"],
                "sample_tests": [
                    {"call": t["call"], "expected": repr(t["expected"])}
                    for t in cq.get("sample_tests", [])
                ],
                "marks": cq.get("marks", 5),
            })

    return safe_questions


def evaluate_coding_submission(code: str, test_cases: List[Dict[str, Any]]) -> Dict[str, Any]:
    """Executes student Python code in a subprocess and evaluates test cases."""
    if not code or not code.strip():
        return {
            "passed": False,
            "passed_count": 0,
            "total_count": len(test_cases),
            "results": [],
            "error": "No code submitted."
        }

    runner = (
        "import json, sys\n"
        "namespace = {}\n"
        "code = sys.stdin.read()\n"
        "try:\n"
        "    exec(compile(code, '<student_code>', 'exec'), namespace)\n"
        "except Exception as e:\n"
        "    print(json.dumps({'compile_error': f'{type(e).__name__}: {e}'}))\n"
        "    sys.exit(0)\n"
        f"tests = {json.dumps(test_cases)}\n"
        "results = []\n"
        "for t in tests:\n"
        "    try:\n"
        "        actual = eval(t['call'], namespace)\n"
        "        expected = t['expected']\n"
        "        # Convert tuples serialized as lists back for comparison\n"
        "        if isinstance(actual, tuple):\n"
        "            actual_cmp = list(actual)\n"
        "        else:\n"
        "            actual_cmp = actual\n"
        "        ok = (actual_cmp == expected)\n"
        "        results.append({'call': t['call'], 'expected': repr(expected), 'actual': repr(actual), 'passed': ok, 'error': None})\n"
        "    except Exception as e:\n"
        "        results.append({'call': t['call'], 'expected': repr(t['expected']), 'actual': None, 'passed': False, 'error': f'{type(e).__name__}: {e}'})\n"
        "print(json.dumps({'results': results}))\n"
    )

    try:
        proc = subprocess.run(
            [sys.executable, "-c", runner],
            input=code,
            capture_output=True,
            text=True,
            timeout=4.0
        )
        if proc.returncode != 0:
            return {
                "passed": False,
                "passed_count": 0,
                "total_count": len(test_cases),
                "results": [],
                "error": proc.stderr.strip() or "Execution failed."
            }
        out_line = (proc.stdout or "").strip().splitlines()[-1] if (proc.stdout or "").strip() else "{}"
        parsed = json.loads(out_line)
        if parsed.get("compile_error"):
            return {
                "passed": False,
                "passed_count": 0,
                "total_count": len(test_cases),
                "results": [],
                "error": parsed["compile_error"]
            }
        results = parsed.get("results", [])
        passed_count = sum(1 for r in results if r.get("passed"))
        return {
            "passed": len(results) > 0 and passed_count == len(results),
            "passed_count": passed_count,
            "total_count": len(results),
            "results": results,
            "error": None
        }
    except subprocess.TimeoutExpired:
        return {
            "passed": False,
            "passed_count": 0,
            "total_count": len(test_cases),
            "results": [],
            "error": "Execution timed out (max 4s). Check for infinite loops."
        }
    except Exception as e:
        return {
            "passed": False,
            "passed_count": 0,
            "total_count": len(test_cases),
            "results": [],
            "error": str(e)
        }


# =============================================================
# Helper: Check eligibility
# =============================================================
async def check_eligibility(exam_def: dict, student_id: str, db) -> Dict[str, Any]:
    """Checks if a student meets all eligibility requirements for an exam."""
    requirements = []
    all_met = True

    # Check required units completed (all lessons done)
    enrollment = await db.course_enrollments.find_one({"student_id": student_id, "course_id": "python-cs101"})
    units_completed = enrollment.get("units_completed", []) if enrollment else []
    exams_passed = enrollment.get("exams_passed", []) if enrollment else []
    overall_mastery = enrollment.get("overall_mastery", 0) if enrollment else 0

    for req_unit in exam_def.get("required_units", []):
        met = req_unit in units_completed
        unit_data = next((u for u in COURSE_CS101["units"] if u["id"] == req_unit), None)
        unit_title = unit_data["title"] if unit_data else req_unit
        requirements.append({"type": "unit", "id": req_unit, "label": f"Complete {unit_title}", "met": met})
        if not met:
            all_met = False

    # Check required assessments passed
    for req_exam in exam_def.get("required_assessments", []):
        met = req_exam in exams_passed
        req_def = EXAM_DEFINITIONS.get(req_exam, {})
        label = req_def.get("title", req_exam)
        requirements.append({"type": "assessment", "id": req_exam, "label": f"Pass {label}", "met": met})
        if not met:
            all_met = False

    # Check minimum mastery
    min_mastery = exam_def.get("minimum_mastery", 0)
    if min_mastery > 0:
        met = overall_mastery >= min_mastery
        requirements.append({"type": "mastery", "label": f"Achieve {min_mastery}% overall mastery", "met": met, "current": overall_mastery})
        if not met:
            all_met = False

    # Check attempt limit
    attempts_allowed = exam_def.get("attempts_allowed", 0)
    if attempts_allowed > 0:
        attempt_count = await db.exam_attempts.count_documents({
            "student_id": student_id,
            "exam_id": exam_def["exam_id"],
            "status": {"$in": ["SUBMITTED", "AUTO_SUBMITTED"]}
        })
        met = attempt_count < attempts_allowed
        requirements.append({
            "type": "attempts",
            "label": f"Attempts: {attempt_count}/{attempts_allowed}",
            "met": met,
            "used": attempt_count,
            "allowed": attempts_allowed
        })
        if not met:
            all_met = False

    return {"eligible": all_met, "requirements": requirements}


# =============================================================
# GET /api/exams — List all exams with eligibility
# =============================================================
@router.get("")
async def list_exams(current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    """Returns all exam definitions with student's eligibility status."""
    student_id = current_user.id
    exams = []

    # Fetch enrollment and all student attempts in 2 fast queries instead of 130+
    enrollment = await db.course_enrollments.find_one({"student_id": student_id, "course_id": "python-cs101"})
    units_completed = set(enrollment.get("units_completed", [])) if enrollment else set()
    exams_passed = set(enrollment.get("exams_passed", [])) if enrollment else set()
    overall_mastery = enrollment.get("overall_mastery", 0) if enrollment else 0

    attempts_by_exam: Dict[str, List[dict]] = {}
    async for doc in db.exam_attempts.find({"student_id": student_id}):
        eid = doc.get("exam_id")
        if eid:
            attempts_by_exam.setdefault(eid, []).append(doc)

    unit_titles = {u["id"]: u["title"] for u in COURSE_CS101.get("units", [])}

    ordered_ids = [eid for eid in EXAM_ORDER if eid in EXAM_DEFINITIONS]
    for eid in EXAM_DEFINITIONS:
        if eid not in ordered_ids:
            ordered_ids.append(eid)

    for exam_id in ordered_ids:
        exam_def = EXAM_DEFINITIONS[exam_id]
        exam_attempts = attempts_by_exam.get(exam_id, [])
        submitted_attempts = [a for a in exam_attempts if a.get("status") in ("SUBMITTED", "AUTO_SUBMITTED")]

        # Compute eligibility in memory
        requirements = []
        all_met = True
        for req_unit in exam_def.get("required_units", []):
            met = req_unit in units_completed
            requirements.append({"type": "unit", "id": req_unit, "label": f"Complete {unit_titles.get(req_unit, req_unit)}", "met": met})
            if not met:
                all_met = False

        for req_exam in exam_def.get("required_assessments", []):
            met = req_exam in exams_passed
            req_def = EXAM_DEFINITIONS.get(req_exam, {})
            requirements.append({"type": "assessment", "id": req_exam, "label": f"Pass {req_def.get('title', req_exam)}", "met": met})
            if not met:
                all_met = False

        min_mastery = exam_def.get("minimum_mastery", 0)
        if min_mastery > 0:
            met = overall_mastery >= min_mastery
            requirements.append({"type": "mastery", "label": f"Achieve {min_mastery}% overall mastery", "met": met, "current": overall_mastery})
            if not met:
                all_met = False

        attempts_allowed = exam_def.get("attempts_allowed", 0)
        if attempts_allowed > 0:
            attempt_count = len(submitted_attempts)
            met = attempt_count < attempts_allowed
            requirements.append({"type": "attempts", "label": f"Attempts: {attempt_count}/{attempts_allowed}", "met": met, "used": attempt_count, "allowed": attempts_allowed})
            if not met:
                all_met = False

        eligibility = {"eligible": all_met, "requirements": requirements}

        passed_attempts = [a for a in submitted_attempts if a.get("passed")]
        best_attempt = max(passed_attempts, key=lambda a: a.get("percentage", 0)) if passed_attempts else None
        latest_attempt = max(submitted_attempts, key=lambda a: a.get("submitted_at", "")) if submitted_attempts else None
        active_attempt = next((a for a in exam_attempts if a.get("status") == "IN_PROGRESS"), None)

        status = "LOCKED"
        if best_attempt and best_attempt.get("passed"):
            status = "PASSED"
        elif active_attempt:
            status = "IN_PROGRESS"
        elif eligibility["eligible"]:
            status = "ELIGIBLE"

        exams.append({
            "exam_id": exam_id,
            "title": exam_def["title"],
            "description": exam_def["description"],
            "exam_type": exam_def["exam_type"],
            "unit_id": exam_def.get("unit_id"),
            "module_id": exam_def.get("module_id"),
            "duration_minutes": exam_def["duration_minutes"],
            "total_questions": exam_def["total_questions"],
            "max_marks": exam_def["max_marks"],
            "passing_score": exam_def["passing_score"],
            "attempts_allowed": exam_def["attempts_allowed"],
            "status": status,
            "eligibility": eligibility,
            "best_score": best_attempt.get("percentage") if best_attempt else None,
            "latest_score": latest_attempt.get("percentage") if latest_attempt else None,
            "active_attempt_id": active_attempt.get("attempt_id") if active_attempt else None,
            "instructions": exam_def.get("instructions", []),
        })

    return exams


# =============================================================
# GET /api/exams/my-results — All completed exam results
# =============================================================
@router.get("/my-results")
async def get_my_results(current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    """Returns all completed exam results for current student."""
    cursor = db.exam_attempts.find(
        {"student_id": current_user.id, "status": {"$in": ["SUBMITTED", "AUTO_SUBMITTED"]}},
    ).sort("submitted_at", -1)

    results = []
    async for doc in cursor:
        doc.pop("_id", None)
        doc.pop("questions", None)  # Don't send full questions in list view
        exam_def = EXAM_DEFINITIONS.get(doc.get("exam_id", ""), {})
        doc["exam_title"] = exam_def.get("title", "")
        doc["exam_type"] = exam_def.get("exam_type", "")
        results.append(doc)

    return results


# =============================================================
# GET /api/exams/academic-record — Full academic transcript
# =============================================================
@router.get("/academic-record")
async def get_academic_record(current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    """Returns complete academic record for the student."""
    student_id = current_user.id

    enrollment = await db.course_enrollments.find_one({"student_id": student_id, "course_id": "python-cs101"})

    # Get all completed attempts (best score per exam)
    cursor = db.exam_attempts.find(
        {"student_id": student_id, "status": {"$in": ["SUBMITTED", "AUTO_SUBMITTED"]}},
    ).sort("submitted_at", -1)

    exam_records = {}
    async for doc in cursor:
        eid = doc.get("exam_id")
        if eid not in exam_records or (doc.get("percentage", 0) > exam_records[eid].get("percentage", 0)):
            exam_def = EXAM_DEFINITIONS.get(eid, {})
            exam_records[eid] = {
                "exam_id": eid,
                "exam_title": exam_def.get("title", eid),
                "exam_type": exam_def.get("exam_type", ""),
                "score": doc.get("score"),
                "total_marks": doc.get("total_marks"),
                "percentage": doc.get("percentage"),
                "passed": doc.get("passed"),
                "submitted_at": doc.get("submitted_at"),
                "attempt_id": doc.get("attempt_id"),
            }

    # Get lesson progress count
    lessons_completed = await db.lesson_progress.count_documents({"student_id": student_id})

    return {
        "student_id": student_id,
        "course_id": "python-cs101",
        "course_title": COURSE_CS101["title"],
        "course_code": COURSE_CS101["code"],
        "instructor": COURSE_CS101["instructor"],
        "enrollment_status": enrollment.get("status", "NOT_ENROLLED") if enrollment else "NOT_ENROLLED",
        "enrolled_at": enrollment.get("enrolled_at") if enrollment else None,
        "completed_at": enrollment.get("completed_at") if enrollment else None,
        "overall_mastery": enrollment.get("overall_mastery", 0) if enrollment else 0,
        "overall_progress": enrollment.get("overall_progress", 0) if enrollment else 0,
        "final_score": enrollment.get("final_score") if enrollment else None,
        "final_percentage": enrollment.get("final_percentage") if enrollment else None,
        "units_completed": enrollment.get("units_completed", []) if enrollment else [],
        "exams_passed": enrollment.get("exams_passed", []) if enrollment else [],
        "lessons_completed": lessons_completed,
        "exam_records": list(exam_records.values()),
    }


# =============================================================
# GET /api/exams/{exam_id} — Exam detail + eligibility
# =============================================================
@router.get("/{exam_id}")
async def get_exam_detail(exam_id: str, current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    """Returns exam details with full eligibility check."""
    exam_def = EXAM_DEFINITIONS.get(exam_id)
    if not exam_def:
        raise HTTPException(status_code=404, detail="Exam not found")

    student_id = current_user.id
    eligibility = await check_eligibility(exam_def, student_id, db)

    # Count attempts
    attempt_count = await db.exam_attempts.count_documents({
        "student_id": student_id, "exam_id": exam_id,
        "status": {"$in": ["SUBMITTED", "AUTO_SUBMITTED"]}
    })

    # Check for active attempt
    active_attempt = await db.exam_attempts.find_one(
        {"student_id": student_id, "exam_id": exam_id, "status": "IN_PROGRESS"}
    )

    return {
        **exam_def,
        "eligibility": eligibility,
        "attempts_used": attempt_count,
        "active_attempt_id": active_attempt.get("attempt_id") if active_attempt else None,
    }


# =============================================================
# POST /api/exams/{exam_id}/start — Create exam attempt
# =============================================================
@router.post("/{exam_id}/start")
async def start_exam(exam_id: str, current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    """Creates a new exam attempt: freezes questions, sets timer."""
    exam_def = EXAM_DEFINITIONS.get(exam_id)
    if not exam_def:
        raise HTTPException(status_code=404, detail="Exam not found")

    student_id = current_user.id

    # Check for existing in-progress attempt
    existing = await db.exam_attempts.find_one(
        {"student_id": student_id, "exam_id": exam_id, "status": "IN_PROGRESS"}
    )
    if existing:
        # Return existing attempt instead of creating new one
        return {"attempt_id": existing["attempt_id"], "resumed": True, "expires_at": existing["expires_at"]}

    # Check eligibility
    eligibility = await check_eligibility(exam_def, student_id, db)
    if not eligibility["eligible"]:
        raise HTTPException(status_code=403, detail="Not eligible for this exam")

    # Build frozen question set (MCQ + optional coding problems)
    questions = build_question_set(
        exam_def["question_blueprint"],
        coding_blueprint=exam_def.get("coding_blueprint")
    )

    now = datetime.utcnow()
    expires_at = now + timedelta(minutes=exam_def["duration_minutes"])
    attempt_id = f"att-{uuid.uuid4().hex[:12]}"

    attempt = {
        "attempt_id": attempt_id,
        "student_id": student_id,
        "exam_id": exam_id,
        "course_id": "python-cs101",
        "started_at": now.isoformat() + "Z",
        "expires_at": expires_at.isoformat() + "Z",
        "status": "IN_PROGRESS",
        "questions": questions,
        "answers": {},
        "marked_for_review": [],
        "current_question_index": 0,
    }

    await db.exam_attempts.insert_one(attempt)

    return {
        "attempt_id": attempt_id,
        "resumed": False,
        "expires_at": expires_at.isoformat() + "Z",
        "total_questions": len(questions),
    }


# =============================================================
# GET /api/exams/attempt/{attempt_id} — Get attempt state
# =============================================================
@router.get("/attempt/{attempt_id}")
async def get_attempt(attempt_id: str, current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    """Returns full attempt state for refresh-safe exam restoration."""
    attempt = await db.exam_attempts.find_one(
        {"attempt_id": attempt_id, "student_id": current_user.id}
    )
    if not attempt:
        raise HTTPException(status_code=404, detail="Attempt not found")

    # Check if expired
    remaining_seconds = 0
    if attempt["status"] == "IN_PROGRESS":
        expires_at = datetime.fromisoformat(attempt["expires_at"].replace("Z", ""))
        now_utc = datetime.utcnow()
        if now_utc >= expires_at:
            # Auto-submit
            result = await _score_and_submit(attempt, db, auto=True)
            return result
        remaining_seconds = max(0, int((expires_at - now_utc).total_seconds()))

    # Remove _id for JSON serialization
    attempt.pop("_id", None)
    exam_def = EXAM_DEFINITIONS.get(attempt.get("exam_id", ""), {})
    return {
        **attempt,
        "exam_title": exam_def.get("title", attempt.get("exam_id", "")),
        "remaining_seconds": remaining_seconds,
    }


# =============================================================
# POST /api/exams/attempt/{attempt_id}/answers — Save answer
# =============================================================
@router.post("/attempt/{attempt_id}/answers")
async def save_answer(
    attempt_id: str,
    body: Dict[str, Any],
    current_user: UserDB = Depends(get_current_user),
    db=Depends(get_db)
):
    """Saves a single answer immediately. Prevents data loss on refresh."""
    attempt = await db.exam_attempts.find_one(
        {"attempt_id": attempt_id, "student_id": current_user.id, "status": "IN_PROGRESS"}
    )
    if not attempt:
        raise HTTPException(status_code=404, detail="Active attempt not found")

    # Check timer
    expires_at = datetime.fromisoformat(attempt["expires_at"].replace("Z", ""))
    if datetime.utcnow() >= expires_at:
        result = await _score_and_submit(attempt, db, auto=True)
        raise HTTPException(status_code=410, detail="Exam time expired. Auto-submitted.")

    question_id = body.get("question_id")
    selected_answer = body.get("selected_answer")

    if not question_id or selected_answer is None:
        raise HTTPException(status_code=400, detail="question_id and selected_answer required")

    # Update answer and optionally marked_for_review
    update = {"$set": {f"answers.{question_id}": selected_answer}}

    marked = body.get("marked_for_review")
    if marked is not None:
        current_marked = attempt.get("marked_for_review", [])
        if marked and question_id not in current_marked:
            update["$addToSet"] = {"marked_for_review": question_id}
        elif not marked and question_id in current_marked:
            update["$pull"] = {"marked_for_review": question_id}

    await db.exam_attempts.update_one({"attempt_id": attempt_id}, update)

    return {"saved": True, "question_id": question_id}


# =============================================================
# POST /api/exams/attempt/{attempt_id}/mark-review — Toggle review
# =============================================================
@router.post("/attempt/{attempt_id}/mark-review")
async def toggle_mark_review(
    attempt_id: str,
    body: Dict[str, Any],
    current_user: UserDB = Depends(get_current_user),
    db=Depends(get_db)
):
    """Toggles mark-for-review status on a question."""
    attempt = await db.exam_attempts.find_one(
        {"attempt_id": attempt_id, "student_id": current_user.id, "status": "IN_PROGRESS"}
    )
    if not attempt:
        raise HTTPException(status_code=404, detail="Active attempt not found")

    question_id = body.get("question_id")
    mark = body.get("mark", True)

    if mark:
        await db.exam_attempts.update_one({"attempt_id": attempt_id}, {"$addToSet": {"marked_for_review": question_id}})
    else:
        await db.exam_attempts.update_one({"attempt_id": attempt_id}, {"$pull": {"marked_for_review": question_id}})

    return {"marked": mark, "question_id": question_id}


# =============================================================
# POST /api/exams/attempt/{attempt_id}/run-code — Test coding answer
# =============================================================
@router.post("/attempt/{attempt_id}/run-code")
async def run_exam_code(
    attempt_id: str,
    body: Dict[str, Any],
    current_user: UserDB = Depends(get_current_user),
    db=Depends(get_db)
):
    """Saves student's Python code and runs it against visible sample test cases."""
    attempt = await db.exam_attempts.find_one(
        {"attempt_id": attempt_id, "student_id": current_user.id, "status": "IN_PROGRESS"}
    )
    if not attempt:
        raise HTTPException(status_code=404, detail="Active attempt not found")

    expires_at = datetime.fromisoformat(attempt["expires_at"].replace("Z", ""))
    if datetime.utcnow() >= expires_at:
        await _score_and_submit(attempt, db, auto=True)
        raise HTTPException(status_code=410, detail="Exam time expired. Auto-submitted.")

    question_id = body.get("question_id")
    code = body.get("code", "")
    if not question_id:
        raise HTTPException(status_code=400, detail="question_id required")

    coding_q = next((cq for cq in CODING_QUESTIONS if cq["id"] == question_id), None)
    if not coding_q:
        raise HTTPException(status_code=404, detail="Coding question not found")

    # Save current code immediately
    await db.exam_attempts.update_one(
        {"attempt_id": attempt_id},
        {"$set": {f"answers.{question_id}": code}}
    )

    # Evaluate against sample_tests only (hidden test_cases are evaluated on submit)
    return evaluate_coding_submission(code, coding_q.get("sample_tests", []))


# =============================================================
# POST /api/exams/attempt/{attempt_id}/submit — Final submission
# =============================================================
@router.post("/attempt/{attempt_id}/submit")
async def submit_exam(attempt_id: str, current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    """Final exam submission: locks attempt, scores, updates everything."""
    attempt = await db.exam_attempts.find_one(
        {"attempt_id": attempt_id, "student_id": current_user.id}
    )
    if not attempt:
        raise HTTPException(status_code=404, detail="Attempt not found")

    if attempt["status"] in ["SUBMITTED", "AUTO_SUBMITTED"]:
        # Already submitted, return existing result
        attempt.pop("_id", None)
        return attempt

    result = await _score_and_submit(attempt, db, auto=False)
    return result


# =============================================================
# Scoring Engine
# =============================================================
async def _score_and_submit(attempt: dict, db, auto: bool = False) -> dict:
    """Core scoring pipeline: grade, update mastery, update learning path."""
    exam_id = attempt["exam_id"]
    student_id = attempt["student_id"]
    exam_def = EXAM_DEFINITIONS.get(exam_id, {})

    questions = attempt.get("questions", [])
    student_answers = attempt.get("answers", {})

    # Build answer lookup from MCQ bank and coding bank
    qbank_lookup = {q["id"]: q for q in QUESTION_BANK}
    coding_lookup = {cq["id"]: cq for cq in CODING_QUESTIONS}

    correct_count = 0
    incorrect_count = 0
    unanswered_count = 0
    total_marks = 0
    earned_marks = 0
    topic_perf = {}
    coding_results = {}

    for q in questions:
        qid = q["id"]
        q_marks = q.get("marks", 2)
        total_marks += q_marks
        topic = q.get("topic", "General")

        if topic not in topic_perf:
            topic_perf[topic] = {"total": 0, "correct": 0, "marks_total": 0, "marks_earned": 0}

        topic_perf[topic]["total"] += 1
        topic_perf[topic]["marks_total"] += q_marks

        if q.get("question_type") == "CODING":
            code_str = student_answers.get(qid, "")
            coding_q = coding_lookup.get(qid)
            if not code_str or not str(code_str).strip() or (coding_q and code_str.strip() == coding_q.get("starter_code", "").strip()):
                unanswered_count += 1
            elif coding_q:
                eval_res = evaluate_coding_submission(code_str, coding_q.get("test_cases", []))
                coding_results[qid] = eval_res
                if eval_res.get("passed"):
                    correct_count += 1
                    earned_marks += q_marks
                    topic_perf[topic]["correct"] += 1
                    topic_perf[topic]["marks_earned"] += q_marks
                else:
                    incorrect_count += 1
                    passed_cnt = eval_res.get("passed_count", 0)
                    total_cnt = eval_res.get("total_count", 0)
                    if total_cnt > 0 and passed_cnt > 0:
                        earned_marks += round(q_marks * (passed_cnt / total_cnt), 1)
                        topic_perf[topic]["marks_earned"] += round(q_marks * (passed_cnt / total_cnt), 1)
            else:
                unanswered_count += 1
        elif qid in student_answers:
            correct_answer = qbank_lookup.get(qid, {}).get("correct_answer", "")
            if student_answers[qid] == correct_answer:
                correct_count += 1
                earned_marks += q_marks
                topic_perf[topic]["correct"] += 1
                topic_perf[topic]["marks_earned"] += q_marks
            else:
                incorrect_count += 1
        else:
            unanswered_count += 1

    # Calculate percentage and pass/fail
    percentage = round((earned_marks / total_marks) * 100, 1) if total_marks > 0 else 0
    passing_score = exam_def.get("passing_score", 50)
    passed = percentage >= passing_score

    # Calculate time taken
    started = datetime.fromisoformat(attempt["started_at"].replace("Z", ""))
    time_taken = int((datetime.utcnow() - started).total_seconds())

    # Calculate topic performance percentages
    for topic in topic_perf:
        t = topic_perf[topic]
        t["percentage"] = round((t["correct"] / t["total"]) * 100) if t["total"] > 0 else 0

    now = datetime.utcnow().isoformat()
    status = "AUTO_SUBMITTED" if auto else "SUBMITTED"

    # Update attempt document
    await db.exam_attempts.update_one(
        {"attempt_id": attempt["attempt_id"]},
        {"$set": {
            "status": status,
            "score": earned_marks,
            "total_marks": total_marks,
            "percentage": percentage,
            "passed": passed,
            "correct_count": correct_count,
            "incorrect_count": incorrect_count,
            "unanswered_count": unanswered_count,
            "topic_performance": topic_perf,
            "coding_results": coding_results,
            "submitted_at": now,
            "time_taken_seconds": time_taken,
        }}
    )

    # Update course enrollment if passed
    if passed:
        enrollment = await db.course_enrollments.find_one({"student_id": student_id, "course_id": "python-cs101"})
        if not enrollment:
            enrollment = {
                "student_id": student_id,
                "course_id": "python-cs101",
                "status": "IN_PROGRESS",
                "enrolled_at": now,
                "units_completed": [],
                "exams_passed": [],
                "overall_mastery": 0,
                "updated_at": now,
            }
            await db.course_enrollments.insert_one(enrollment)

        update_ops = {"$addToSet": {"exams_passed": exam_id}, "$set": {"updated_at": now}}

        # If unit assessment passed, mark unit as completed
        if exam_def.get("exam_type") == "UNIT_ASSESSMENT" and exam_def.get("unit_id"):
            update_ops["$addToSet"]["units_completed"] = exam_def["unit_id"]

        # If final exam passed, mark course as completed
        if exam_def.get("exam_type") == "FINAL_EXAMINATION":
            update_ops["$set"]["status"] = "COMPLETED"
            update_ops["$set"]["completed_at"] = now
            update_ops["$set"]["final_score"] = earned_marks
            update_ops["$set"]["final_percentage"] = percentage
            update_ops["$set"]["final_exam_attempt_id"] = attempt["attempt_id"]

        await db.course_enrollments.update_one(
            {"student_id": student_id, "course_id": "python-cs101"},
            update_ops,
            upsert=True
        )

    # Update knowledge profile with topic performance
    kp = await db.knowledge_profiles.find_one({"student_id": student_id})
    if kp:
        topics = kp.get("topics", {})
        for topic_name, perf in topic_perf.items():
            curr = topics.get(topic_name, {"attempted": 0, "correct": 0, "mastery": 0, "accuracy": 0, "status": "IN_PROGRESS"})
            curr["attempted"] = curr.get("attempted", 0) + perf["total"]
            curr["correct"] = curr.get("correct", 0) + perf["correct"]
            acc = round((curr["correct"] / curr["attempted"]) * 100) if curr["attempted"] > 0 else 0
            curr["accuracy"] = acc
            curr["mastery"] = acc
            curr["status"] = "MASTERED" if acc >= 85 else ("DEVELOPING" if acc >= 40 else "NEEDS_REVIEW")
            topics[topic_name] = curr

        all_masteries = [v.get("mastery", 0) for v in topics.values()]
        overall = round(sum(all_masteries) / len(all_masteries)) if all_masteries else 0

        await db.knowledge_profiles.update_one(
            {"student_id": student_id},
            {"$set": {"topics": topics, "overall_mastery": overall, "updated_at": now}},
            upsert=True
        )

        # Also update enrollment mastery
        await db.course_enrollments.update_one(
            {"student_id": student_id, "course_id": "python-cs101"},
            {"$set": {"overall_mastery": overall}},
            upsert=True
        )

    # Return result
    return {
        "attempt_id": attempt["attempt_id"],
        "exam_id": exam_id,
        "status": status,
        "score": earned_marks,
        "total_marks": total_marks,
        "percentage": percentage,
        "passed": passed,
        "passing_score": passing_score,
        "correct_count": correct_count,
        "incorrect_count": incorrect_count,
        "unanswered_count": unanswered_count,
        "topic_performance": topic_perf,
        "time_taken_seconds": time_taken,
        "submitted_at": now,
    }


# =============================================================
# GET /api/exams/attempt/{attempt_id}/result — Exam result
# =============================================================
@router.get("/attempt/{attempt_id}/result")
async def get_exam_result(attempt_id: str, current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    """Returns exam result after submission."""
    attempt = await db.exam_attempts.find_one(
        {"attempt_id": attempt_id, "student_id": current_user.id}
    )
    if not attempt:
        raise HTTPException(status_code=404, detail="Attempt not found")

    if attempt["status"] == "IN_PROGRESS":
        raise HTTPException(status_code=400, detail="Exam not yet submitted")

    exam_def = EXAM_DEFINITIONS.get(attempt["exam_id"], {})
    attempt.pop("_id", None)

    qbank_lookup = {q["id"]: q for q in QUESTION_BANK}
    coding_lookup = {cq["id"]: cq for cq in CODING_QUESTIONS}
    student_answers = attempt.get("answers", {})
    coding_results = attempt.get("coding_results", {})
    question_review = []
    for q in attempt.get("questions", []):
        qid = q["id"]
        selected = student_answers.get(qid)
        if q.get("question_type") == "CODING":
            cq = coding_lookup.get(qid, {})
            cres = coding_results.get(qid, {})
            question_review.append({
                "id": qid,
                "question_type": "CODING",
                "topic": q.get("topic", "General"),
                "question_text": q.get("question_text", ""),
                "options": [],
                "selected_answer": selected,
                "correct_answer": f"Passed {cres.get('passed_count', 0)}/{cres.get('total_count', len(cq.get('test_cases', [])))} test cases",
                "is_correct": bool(cres.get("passed")),
                "coding_result": cres,
                "explanation": cq.get("explanation", ""),
            })
        else:
            bank_q = qbank_lookup.get(qid, {})
            correct = bank_q.get("correct_answer", "")
            question_review.append({
                "id": qid,
                "question_type": q.get("question_type", "MCQ"),
                "topic": q.get("topic", "General"),
                "question_text": q.get("question_text", ""),
                "options": q.get("options", []),
                "selected_answer": selected,
                "correct_answer": correct,
                "is_correct": selected == correct if selected is not None else False,
                "explanation": bank_q.get("explanation", ""),
            })

    return {
        **attempt,
        "exam_title": exam_def.get("title", ""),
        "exam_type": exam_def.get("exam_type", ""),
        "passing_score": exam_def.get("passing_score", 50),
        "question_review": question_review,
    }
