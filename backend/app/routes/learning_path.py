from fastapi import APIRouter, HTTPException, Depends
from app.models.db_models import AcademicLearningPathDB, UserDB, KnowledgeProfileDB
from app.data.course_data import COURSE_CS101
from app.data.exam_definitions import EXAM_DEFINITIONS
from app.data.question_bank import QUESTION_BANK
from app.services.learning_path_engine import LearningPathEngine, MasteryState
from app.database import get_db
from app.auth import get_current_user
from datetime import datetime
from typing import Dict, Any, List

router = APIRouter(prefix="/api", tags=["Academic Learning Path & Courses"])

# ==========================================
# Course Structure Endpoints
# ==========================================

@router.get("/courses")
async def get_courses():
    """Returns list of available academic courses."""
    return [
        {
            "id": COURSE_CS101["id"],
            "code": COURSE_CS101["code"],
            "title": COURSE_CS101["title"],
            "subtitle": COURSE_CS101["subtitle"],
            "description": COURSE_CS101["description"],
            "instructor": COURSE_CS101["instructor"],
            "total_units": COURSE_CS101["total_units"],
            "total_modules": COURSE_CS101["total_modules"],
            "estimated_hours": COURSE_CS101["estimated_hours"]
        }
    ]

@router.get("/courses/{course_id}")
async def get_course_detail(course_id: str):
    """Returns full academic course hierarchy for course_id."""
    if course_id != COURSE_CS101["id"]:
        raise HTTPException(status_code=404, detail="Course not found")
    return COURSE_CS101

@router.get("/units/{unit_id}")
async def get_unit_detail(unit_id: str):
    """Returns unit details and modules."""
    unit = next((u for u in COURSE_CS101["units"] if u["id"] == unit_id), None)
    if not unit:
        raise HTTPException(status_code=404, detail="Unit not found")
    return unit

@router.get("/modules/{module_id}")
async def get_module_detail(module_id: str):
    """Returns module details and lessons."""
    for u in COURSE_CS101["units"]:
        for m in u["modules"]:
            if m["id"] == module_id:
                return {**m, "unit_id": u["id"], "unit_title": u["title"]}
    raise HTTPException(status_code=404, detail="Module not found")

@router.get("/lessons/{lesson_id}")
async def get_lesson_detail(lesson_id: str):
    """Returns full lesson structure with pool of questions for quiz practice."""
    for u in COURSE_CS101["units"]:
        for m in u["modules"]:
            for les in m["lessons"]:
                if les["id"] == lesson_id:
                    mod_questions = [
                        {
                            "question": q["question_text"],
                            "options": q["options"],
                            "answer": q["correct_answer"],
                            "explanation": q.get("explanation", "")
                        }
                        for q in QUESTION_BANK
                        if q.get("module_id") == m["id"]
                    ]
                    # Ensure primary quick_check is first if present
                    primary_qc = les.get("quick_check") or les.get("quickCheck")
                    all_questions = []
                    if primary_qc:
                        all_questions.append(primary_qc)
                    for mq in mod_questions:
                        if not any(q.get("question") == mq["question"] for q in all_questions):
                            all_questions.append(mq)
                    
                    return {
                        **les,
                        "quick_check": all_questions[0] if all_questions else les.get("quick_check"),
                        "questions": all_questions,
                        "unit_id": u["id"],
                        "unit_title": u["title"],
                        "module_id": m["id"],
                        "module_title": m["title"]
                    }
    raise HTTPException(status_code=404, detail="Lesson not found")

# ==========================================
# Lesson Completion
# ==========================================

@router.post("/lessons/{lesson_id}/complete")
async def complete_lesson(
    lesson_id: str,
    current_user: UserDB = Depends(get_current_user),
    db=Depends(get_db)
):
    """Marks a lesson as completed and updates module/unit/course progress."""
    student_id = current_user.id
    now = datetime.utcnow().isoformat()

    # Find lesson in curriculum
    found = None
    for u in COURSE_CS101["units"]:
        for m in u["modules"]:
            for les in m["lessons"]:
                if les["id"] == lesson_id:
                    found = {"unit_id": u["id"], "module_id": m["id"], "lesson": les, "unit": u, "module": m}
                    break

    if not found:
        raise HTTPException(status_code=404, detail="Lesson not found")

    # Check if already completed
    existing = await db.lesson_progress.find_one({
        "student_id": student_id, "lesson_id": lesson_id
    })
    if existing:
        return {"status": "already_completed", "lesson_id": lesson_id}

    # Save lesson progress
    await db.lesson_progress.insert_one({
        "student_id": student_id,
        "course_id": "python-cs101",
        "unit_id": found["unit_id"],
        "module_id": found["module_id"],
        "lesson_id": lesson_id,
        "completed_at": now,
    })

    # Calculate module progress (how many lessons in this module are done)
    module_lessons = [l["id"] for l in found["module"]["lessons"]]
    completed_in_module = await db.lesson_progress.count_documents({
        "student_id": student_id,
        "module_id": found["module_id"],
    })

    # Calculate unit progress
    unit_lessons = []
    for m in found["unit"]["modules"]:
        for l in m["lessons"]:
            unit_lessons.append(l["id"])
    completed_in_unit = await db.lesson_progress.count_documents({
        "student_id": student_id,
        "unit_id": found["unit_id"],
    })

    # Calculate overall course progress
    total_lessons = sum(
        len(les_list)
        for u in COURSE_CS101["units"]
        for m in u["modules"]
        for les_list in [m["lessons"]]
    )
    total_completed = await db.lesson_progress.count_documents({
        "student_id": student_id,
        "course_id": "python-cs101",
    })

    overall_progress = round((total_completed / total_lessons) * 100) if total_lessons > 0 else 0

    # Ensure enrollment exists and mark unit completed if all unit lessons are done
    unit_done = len(unit_lessons) > 0 and completed_in_unit >= len(unit_lessons)
    enrollment_update = {
        "$set": {
            "overall_progress": overall_progress,
            "updated_at": now,
        },
        "$setOnInsert": {
            "student_id": student_id,
            "course_id": "python-cs101",
            "status": "IN_PROGRESS",
            "enrolled_at": now,
            "exams_passed": [],
            "overall_mastery": 0,
        },
    }
    if unit_done:
        enrollment_update["$addToSet"] = {"units_completed": found["unit_id"]}
    else:
        enrollment_update["$setOnInsert"]["units_completed"] = []

    await db.course_enrollments.update_one(
        {"student_id": student_id, "course_id": "python-cs101"},
        enrollment_update,
        upsert=True,
    )

    return {
        "status": "completed",
        "lesson_id": lesson_id,
        "module_progress": f"{completed_in_module}/{len(module_lessons)}",
        "unit_progress": f"{completed_in_unit}/{len(unit_lessons)}",
        "overall_progress": overall_progress,
    }


# ==========================================
# Student Academic Learning Path (Real Data)
# ==========================================

@router.get("/learning-path/me")
async def get_my_learning_path(current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    """Returns student's academic learning path computed from real progress data."""
    student_id = current_user.id

    # Fetch enrollment and progress data
    enrollment = await db.course_enrollments.find_one({"student_id": student_id, "course_id": "python-cs101"})

    # Get all completed lessons
    lesson_cursor = db.lesson_progress.find({"student_id": student_id, "course_id": "python-cs101"})
    completed_lessons = set()
    async for doc in lesson_cursor:
        completed_lessons.add(doc["lesson_id"])

    # Get exams passed
    exams_passed = set(enrollment.get("exams_passed", [])) if enrollment else set()
    units_completed = set(enrollment.get("units_completed", [])) if enrollment else set()

    # Get knowledge profile for mastery data
    profile_data = await db.knowledge_profiles.find_one({"student_id": student_id})
    kp_topics = profile_data.get("topics", {}) if profile_data else {}

    # Build unit/module states from real data
    units_state = []
    prev_unit_completed = True  # First unit is always available

    for u in COURSE_CS101["units"]:
        mod_items = []
        unit_all_lessons_done = True
        unit_all_quizzes_done = True
        unit_mastery_sum = 0
        prev_mod_done = prev_unit_completed  # Modules within unit unlock sequentially

        for m in u["modules"]:
            # Check lesson completion for this module
            module_lesson_ids = [l["id"] for l in m["lessons"]]
            lessons_done = sum(1 for lid in module_lesson_ids if lid in completed_lessons)
            total_lessons = len(module_lesson_ids)
            lessons_complete = lessons_done >= total_lessons

            # Check quiz completion
            quiz_id = m.get("quiz", {}).get("id")
            quiz_passed = quiz_id in exams_passed if quiz_id else True

            module_complete = lessons_complete # Allow progression based on lesson completion

            if not lessons_complete:
                unit_all_lessons_done = False
            if not quiz_passed and quiz_id:
                unit_all_quizzes_done = False

            # Determine module status
            topic_key = m["title"]
            stats = kp_topics.get(topic_key, {})
            mastery = stats.get("mastery", 0)

            if module_complete and mastery >= 85:
                mod_status = "MASTERED"
            elif module_complete:
                mod_status = "COMPLETED"
            elif lessons_done > 0 or mastery > 0:
                mod_status = "IN_PROGRESS"
            elif prev_mod_done:
                mod_status = "AVAILABLE"
            else:
                mod_status = "LOCKED"

            # Build lessons list with completion status
            is_mod_locked = (mod_status == "LOCKED")
            lessons_list = []
            for les in m["lessons"]:
                les_done = les["id"] in completed_lessons
                lessons_list.append({
                    "id": les["id"],
                    "title": les["title"],
                    "status": "COMPLETED" if les_done else ("LOCKED" if is_mod_locked else "AVAILABLE"),
                })

            unit_mastery_sum += mastery
            mod_items.append({
                "id": m["id"],
                "title": m["title"],
                "type": "module",
                "moduleNumber": m.get("module_number", 0),
                "status": mod_status,
                "mastery": mastery,
                "lessons_count": total_lessons,
                "lessons_completed": lessons_done,
                "lessons": lessons_list,
                "quiz_id": quiz_id,
                "quiz_passed": quiz_passed,
            })

            prev_mod_done = module_complete

        # Unit assessment status
        ua = u.get("unit_assessment", {})
        ua_id = ua.get("id")
        ua_passed = ua_id in exams_passed if ua_id else False
        unit_complete = u["id"] in units_completed or (unit_all_lessons_done and unit_all_quizzes_done and ua_passed)

        avg_unit_mastery = round(unit_mastery_sum / len(u["modules"])) if u["modules"] else 0

        # Unit status
        if unit_complete:
            unit_status = "COMPLETED"
        elif any(mi["status"] not in ["LOCKED"] for mi in mod_items):
            unit_status = "IN_PROGRESS"
        elif prev_unit_completed:
            unit_status = "AVAILABLE"
        else:
            unit_status = "LOCKED"

        units_state.append({
            "id": u["id"],
            "unit_number": u["unit_number"],
            "unitNumber": u["unit_number"],
            "title": u["title"],
            "description": u["description"],
            "status": unit_status,
            "mastery": avg_unit_mastery,
            "modules": mod_items,
            "unit_assessment": {
                "id": ua_id,
                "title": ua.get("title", ""),
                "passed": ua_passed,
                "status": "PASSED" if ua_passed else ("AVAILABLE" if unit_all_lessons_done and unit_all_quizzes_done else "LOCKED"),
            } if ua_id else None,
        })

        prev_unit_completed = unit_complete

    # Exam milestones
    exam_milestones = []
    for eid in ["midterm-cs101", "prefinal-cs101", "final-cs101"]:
        edef = EXAM_DEFINITIONS.get(eid, {})
        passed = eid in exams_passed

        # Get best score
        best = await db.exam_attempts.find_one(
            {"student_id": student_id, "exam_id": eid, "passed": True},
            sort=[("percentage", -1)]
        )

        exam_milestones.append({
            "exam_id": eid,
            "title": edef.get("title", eid),
            "exam_type": edef.get("exam_type", ""),
            "status": "PASSED" if passed else "LOCKED",
            "score": best.get("percentage") if best else None,
        })

    # Find current position
    current_unit = "unit-1"
    current_module = "mod-1-1"
    current_lesson = None
    for us in units_state:
        for mi in us["modules"]:
            if mi["status"] in ["AVAILABLE", "IN_PROGRESS"]:
                current_unit = us["id"]
                current_module = mi["id"]
                # Find first incomplete lesson
                u_data = next((u for u in COURSE_CS101["units"] if u["id"] == us["id"]), None)
                if u_data:
                    m_data = next((m for m in u_data["modules"] if m["id"] == mi["id"]), None)
                    if m_data:
                        for l in m_data["lessons"]:
                            if l["id"] not in completed_lessons:
                                current_lesson = l["id"]
                                break
                break
        if current_lesson:
            break

    overall_mastery = enrollment.get("overall_mastery", 0) if enrollment else (profile_data.get("overall_mastery", 0) if profile_data else 0)
    overall_progress = enrollment.get("overall_progress", 0) if enrollment else 0

    return {
        "student_id": student_id,
        "course_id": COURSE_CS101["id"],
        "course_title": COURSE_CS101["title"],
        "course_code": COURSE_CS101["code"],
        "instructor": COURSE_CS101["instructor"],
        "current_unit": current_unit,
        "current_module": current_module,
        "current_lesson": current_lesson,
        "overall_mastery": overall_mastery,
        "overall_progress": overall_progress,
        "course_status": enrollment.get("status", "IN_PROGRESS") if enrollment else "IN_PROGRESS",
        "units": units_state,
        "exam_milestones": exam_milestones,
        "lessons_completed": len(completed_lessons),
        "total_lessons": sum(len(m["lessons"]) for u in COURSE_CS101["units"] for m in u["modules"]),
        "updated_at": datetime.utcnow().isoformat()
    }

@router.get("/learning-path/me/current")
async def get_current_focus(current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    """Returns student's active current unit, module, and lesson focus."""
    path = await get_my_learning_path(current_user=current_user, db=db)

    current_unit_id = path.get("current_unit", "unit-1")
    current_mod_id = path.get("current_module", "mod-1-1")

    unit = next((u for u in COURSE_CS101["units"] if u["id"] == current_unit_id), COURSE_CS101["units"][0])
    mod = next((m for m in unit["modules"] if m["id"] == current_mod_id), unit["modules"][0])
    les = mod["lessons"][0] if mod["lessons"] else None

    return {
        "course_title": COURSE_CS101["title"],
        "unit": {
            "id": unit["id"],
            "unit_number": unit["unit_number"],
            "title": unit["title"]
        },
        "module": {
            "id": mod["id"],
            "module_number": mod["module_number"],
            "title": mod["title"]
        },
        "lesson": les,
        "overall_mastery": path.get("overall_mastery", 0),
        "overall_progress": path.get("overall_progress", 0),
    }

@router.get("/learning-path/me/recommendation")
async def get_learning_path_recommendation(current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    """Generates the single Next Best Learning Action."""
    student_id = current_user.id
    profile_data = await db.knowledge_profiles.find_one({"student_id": student_id}) if db is not None else None
    kp_topics = profile_data.get("topics", {}) if profile_data else {}

    rec = LearningPathEngine.compute_next_learning_action(
        current_unit="unit-1",
        current_module="mod-1-1",
        knowledge_profile=kp_topics
    )
    return rec

@router.get("/progress/me")
async def get_my_progress(current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    """Returns student progress overview from real data."""
    student_id = current_user.id

    enrollment = await db.course_enrollments.find_one({"student_id": student_id, "course_id": "python-cs101"})
    profile_data = await db.knowledge_profiles.find_one({"student_id": student_id})

    total_answers = await db.answers.count_documents({"student_id": student_id})
    lessons_done = await db.lesson_progress.count_documents({"student_id": student_id})
    exams_taken = await db.exam_attempts.count_documents({"student_id": student_id, "status": {"$in": ["SUBMITTED", "AUTO_SUBMITTED"]}})

    return {
        "student_id": student_id,
        "course_id": COURSE_CS101["id"],
        "course_title": COURSE_CS101["title"],
        "overall_mastery": enrollment.get("overall_mastery", 0) if enrollment else (profile_data.get("overall_mastery", 0) if profile_data else 0),
        "overall_progress": enrollment.get("overall_progress", 0) if enrollment else 0,
        "units_completed": len(enrollment.get("units_completed", [])) if enrollment else 0,
        "total_units": 6,
        "lessons_completed": lessons_done,
        "total_lessons": sum(len(m["lessons"]) for u in COURSE_CS101["units"] for m in u["modules"]),
        "questions_solved": total_answers,
        "exams_taken": exams_taken,
        "exams_passed": len(enrollment.get("exams_passed", [])) if enrollment else 0,
        "course_status": enrollment.get("status", "IN_PROGRESS") if enrollment else "IN_PROGRESS",
    }

@router.get("/mastery/me")
async def get_my_mastery(current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    """Returns breakdown of mastery states across topics."""
    student_id = current_user.id
    profile_data = await db.knowledge_profiles.find_one({"student_id": student_id}) if db is not None else None

    kp_topics = profile_data.get("topics", {}) if profile_data else {}

    breakdown = []
    for u in COURSE_CS101["units"]:
        for m in u["modules"]:
            topic_key = m["title"]
            stats = kp_topics.get(topic_key) or {}
            mastery = stats.get("mastery", 0)
            state = LearningPathEngine.calculate_composite_mastery(
                recent_accuracy=stats.get("accuracy", 0),
                historical_accuracy=mastery
            )["state"]

            breakdown.append({
                "unit_id": u["id"],
                "unit_title": u["title"],
                "module_id": m["id"],
                "topic": topic_key,
                "mastery_percentage": mastery,
                "state": state
            })

    return {
        "overall_mastery": profile_data.get("overall_mastery", 0) if profile_data else 0,
        "topics_mastery_breakdown": breakdown
    }
