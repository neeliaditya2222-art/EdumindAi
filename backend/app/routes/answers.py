from fastapi import APIRouter, HTTPException, Depends
from app.models.ai_models import AnalyzeAnswerRequest
from app.models.db_models import AnswerDB, UserDB, KnowledgeProfileDB
from app.services.gemini_service import GeminiService
from app.services.knowledge_service import KnowledgeService
from app.services.learning_path_service import LearningPathService
from app.database import get_db
from app.auth import get_current_user
from datetime import datetime

router = APIRouter(prefix="/api/answers", tags=["Answers"])

@router.post("")
async def submit_answer(request: AnalyzeAnswerRequest, assessment_id: str = "demo-session", current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    if db is None:
        raise HTTPException(status_code=503, detail="Database not available")

    student_id = current_user.id

    # 1. Call Gemini for Analysis
    analysis = None
    try:
        if GeminiService.is_configured():
            analysis = GeminiService.analyze_answer(request)
    except Exception as e:
        print(f"Gemini failed: {e}")
        # We fall back on the frontend if this raises an exception.
        # But wait! The prompt wants the backend to handle everything.
        # If Gemini fails, we could return a 503 and let frontend fallback, or do fallback here.
        # The prompt says: "Do not make the frontend responsible for directly writing to MongoDB. All database operations must go through FastAPI."
        raise HTTPException(status_code=503, detail="AI analysis failed")

    # 2. Save Answer to DB
    answer = AnswerDB(
        assessment_id=assessment_id,
        student_id=student_id,
        question_id="dynamic", # In a real app we'd pass this
        topic=request.topic,
        difficulty=request.difficulty,
        student_answer=request.student_answer,
        correct_answer=request.correct_answer,
        is_correct=analysis.is_correct,
        misconception_type=analysis.misconception_type,
        ai_confidence=analysis.confidence,
        ai_feedback=analysis.explanation,
        recommended_action=analysis.recommended_action,
        created_at=datetime.utcnow().isoformat()
    )
    await db.answers.insert_one(answer.model_dump(by_alias=True, exclude={"id"}))

    # 3. Update Knowledge Profile
    profile_data = await db.knowledge_profiles.find_one({"student_id": student_id})
    if profile_data:
        profile = KnowledgeProfileDB(**profile_data)
    else:
        profile = KnowledgeProfileDB(student_id=student_id, updated_at=datetime.utcnow().isoformat())
        
    updated_profile = KnowledgeService.update_profile(profile, request.topic, analysis.is_correct)
    
    await db.knowledge_profiles.update_one(
        {"student_id": student_id},
        {"$set": updated_profile.model_dump(by_alias=True, exclude={"id"})},
        upsert=True
    )

    # 4. Update Learning Path
    path = LearningPathService.generate_path(updated_profile)
    await db.learning_paths.update_one(
        {"student_id": student_id},
        {"$set": path.model_dump(by_alias=True, exclude={"id"})},
        upsert=True
    )

    # Return analysis to frontend
    return analysis
