from fastapi import APIRouter, HTTPException, Depends
from app.models.db_models import AcademicAssessmentDB, AssessmentDB, UserDB, KnowledgeProfileDB
from app.database import get_db
from app.auth import get_current_user
from app.services.learning_path_engine import LearningPathEngine
from app.data.course_data import COURSE_CS101
from typing import List, Dict, Any, Optional
from datetime import datetime
import uuid

router = APIRouter(prefix="/api/assessments", tags=["Academic Assessments"])

@router.post("/diagnostic/start")
async def start_diagnostic_assessment(current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    """Starts a Diagnostic Assessment covering concepts across all 6 course units."""
    diagnostic_id = f"diag-{uuid.uuid4().hex[:8]}"
    now = datetime.utcnow().isoformat()

    # Generate diagnostic questions covering core units
    questions = [
        {"id": "d1", "topic": "Variables & Data Types", "question": "What is the type of x after `x = 5.0`?", "options": ["int", "float", "str", "bool"], "correct_answer": "float"},
        {"id": "d2", "topic": "Operators", "question": "What is the output of `15 // 4` in Python?", "options": ["3.75", "3", "4", "3.0"], "correct_answer": "3"},
        {"id": "d3", "topic": "Conditionals", "question": "Which block executes when `x = 10` in `if x > 15: ... elif x > 5: ...`?", "options": ["if block", "elif block", "else block", "none"], "correct_answer": "elif block"},
        {"id": "d4", "topic": "Loops", "question": "How many times does `for i in range(2, 5):` run?", "options": ["2", "3", "4", "5"], "correct_answer": "3"},
        {"id": "d5", "topic": "Functions", "question": "What keyword sends a result back from a Python function?", "options": ["send", "output", "return", "def"], "correct_answer": "return"},
        {"id": "d6", "topic": "Lists & Dictionaries", "question": "Which data type is immutable in Python?", "options": ["List", "Dictionary", "Tuple", "Set"], "correct_answer": "Tuple"}
    ]

    record = AcademicAssessmentDB(
        assessment_id=diagnostic_id,
        student_id=current_user.id,
        course_id=COURSE_CS101["id"],
        assessment_type="DIAGNOSTIC",
        questions=questions,
        started_at=now,
        status="IN_PROGRESS"
    )

    if db is not None:
        await db.academic_assessments.insert_one(record.model_dump(by_alias=True, exclude={"id"}))

    return record

@router.post("/formative/start")
async def start_formative_quiz(module_id: str, current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    """Starts a short formative module quiz (5 questions)."""
    quiz_id = f"quiz-{uuid.uuid4().hex[:8]}"
    now = datetime.utcnow().isoformat()

    record = AcademicAssessmentDB(
        assessment_id=quiz_id,
        student_id=current_user.id,
        course_id=COURSE_CS101["id"],
        module_id=module_id,
        assessment_type="FORMATIVE_QUIZ",
        started_at=now,
        status="IN_PROGRESS"
    )

    if db is not None:
        await db.academic_assessments.insert_one(record.model_dump(by_alias=True, exclude={"id"}))

    return record

@router.post("/unit/start")
async def start_unit_assessment(unit_id: str, current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    """Starts a comprehensive Unit Assessment (20 questions)."""
    exam_id = f"unit-exam-{uuid.uuid4().hex[:8]}"
    now = datetime.utcnow().isoformat()

    record = AcademicAssessmentDB(
        assessment_id=exam_id,
        student_id=current_user.id,
        course_id=COURSE_CS101["id"],
        unit_id=unit_id,
        assessment_type="UNIT_ASSESSMENT",
        started_at=now,
        status="IN_PROGRESS"
    )

    if db is not None:
        await db.academic_assessments.insert_one(record.model_dump(by_alias=True, exclude={"id"}))

    return record

@router.post("/final/start")
async def start_final_assessment(current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    """Starts the 50-question Final Summative Assessment."""
    final_id = f"final-exam-{uuid.uuid4().hex[:8]}"
    now = datetime.utcnow().isoformat()

    record = AcademicAssessmentDB(
        assessment_id=final_id,
        student_id=current_user.id,
        course_id=COURSE_CS101["id"],
        assessment_type="SUMMATIVE_FINAL",
        started_at=now,
        status="IN_PROGRESS"
    )

    if db is not None:
        await db.academic_assessments.insert_one(record.model_dump(by_alias=True, exclude={"id"}))

    return record

@router.post("/{assessment_id}/submit")
async def submit_academic_assessment(
    assessment_id: str,
    submission: Dict[str, Any],
    current_user: UserDB = Depends(get_current_user),
    db=Depends(get_db)
):
    """Submits assessment answers, computes score & mastery, and triggers adaptive learning rules."""
    answers = submission.get("answers", [])
    time_taken = submission.get("time_taken", 0)
    now = datetime.utcnow().isoformat()

    total = len(answers)
    correct = sum(1 for a in answers if a.get("is_correct"))
    score = round((correct / total) * 100) if total > 0 else 0

    # Process diagnostic or quiz evaluation
    is_diagnostic = submission.get("assessment_type") == "DIAGNOSTIC" or assessment_id.startswith("diag-")
    
    diagnostic_result = None
    if is_diagnostic:
        diagnostic_result = LearningPathEngine.process_diagnostic(answers)

    # Calculate mastery & misconceptions
    misconceptions = [a.get("misconception") for a in answers if not a.get("is_correct") and a.get("misconception")]

    evaluation = LearningPathEngine.evaluate_quiz_submission(
        quiz_id=assessment_id,
        student_answers=answers
    )

    # Save to MongoDB
    if db is not None:
        await db.academic_assessments.update_one(
            {"assessment_id": assessment_id, "student_id": current_user.id},
            {
                "$set": {
                    "answers": answers,
                    "score": score,
                    "completed_at": now,
                    "time_taken": time_taken,
                    "status": "COMPLETED",
                    "misconceptions": list(set(misconceptions))
                }
            },
            upsert=True
        )

        # Update Knowledge Profile in DB
        kp_doc = await db.knowledge_profiles.find_one({"student_id": current_user.id})
        if not kp_doc:
            kp_doc = {"student_id": current_user.id, "topics": {}, "overall_mastery": score, "updated_at": now}

        topics = kp_doc.get("topics", {})
        
        # Merge answers into topic stats
        for a in answers:
            t_name = a.get("topic", "General")
            curr = topics.get(t_name, {"attempted": 0, "correct": 0, "mastery": 50, "status": "IN_PROGRESS"})
            curr["attempted"] += 1
            if a.get("is_correct"):
                curr["correct"] += 1
            
            acc = round((curr["correct"] / curr["attempted"]) * 100)
            curr["accuracy"] = acc
            curr["mastery"] = acc
            curr["status"] = "MASTERED" if acc >= 85 else ("DEVELOPING" if acc >= 40 else "NEEDS_REVIEW")
            topics[t_name] = curr

        # Calculate overall mastery
        all_masteries = [v.get("mastery", 0) for v in topics.values()]
        overall_mastery = round(sum(all_masteries) / len(all_masteries)) if all_masteries else score

        await db.knowledge_profiles.update_one(
            {"student_id": current_user.id},
            {
                "$set": {
                    "topics": topics,
                    "overall_mastery": overall_mastery,
                    "diagnostic_completed": True if is_diagnostic else kp_doc.get("diagnostic_completed", False),
                    "updated_at": now
                }
            },
            upsert=True
        )

    return {
        "assessment_id": assessment_id,
        "score": score,
        "correct_answers": correct,
        "total_questions": total,
        "evaluation": evaluation,
        "diagnostic_result": diagnostic_result,
        "completed_at": now
    }

@router.get("/me")
async def get_my_academic_assessments(current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    """Returns all assessment records for current student."""
    if db is None:
        return []
    cursor = db.academic_assessments.find({"student_id": current_user.id}).sort("started_at", -1)
    return [doc async for doc in cursor]
