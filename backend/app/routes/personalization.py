from fastapi import APIRouter, HTTPException, Depends
from app.models.ai_models import AnalyzeAnswerRequest
from app.models.db_models import KnowledgeProfileDB, GoalDB, UserDB
from app.database import get_db
from app.auth import get_current_user
from app.services.gemini_service import GeminiService
from app.services.personalization_service import PersonalizationService
from app.services.next_question_service import NextQuestionService
from datetime import datetime
from typing import List, Dict, Any, Optional

router = APIRouter(prefix="/api", tags=["Personalization"])

@router.post("/ai/personalized-analysis")
async def personalized_analysis(request: AnalyzeAnswerRequest, explanation_style: Optional[str] = None, current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    if db is None:
        raise HTTPException(status_code=503, detail="Database not available")
        
    student_id = current_user.id
    
    # 1. Fetch student's knowledge profile
    profile_data = await db.knowledge_profiles.find_one({"student_id": student_id})
    if profile_data:
        profile = KnowledgeProfileDB(**profile_data)
    else:
        profile = KnowledgeProfileDB(student_id=student_id, updated_at=datetime.utcnow().isoformat())
        
    # 2. Build Gemini context
    ctx = PersonalizationService.build_gemini_context(
        profile, request.question, request.student_answer, request.correct_answer,
        request.topic, request.difficulty, explanation_style
    )
    
    request.student_context = ctx
    
    # 3. Analyze via Gemini
    analysis = None
    try:
        if GeminiService.is_configured():
            analysis = GeminiService.analyze_answer(request)
    except Exception as e:
        print(f"Gemini error: {e}")
        
    # 4. Fallback if Gemini unavailable
    if not analysis:
        is_correct = request.student_answer.strip() == request.correct_answer.strip()
        misconception_type = "NONE" if is_correct else "CONCEPTUAL_GAP"
        
        from app.models.ai_models import AnalyzeAnswerResponse
        analysis = AnalyzeAnswerResponse(
            is_correct=is_correct,
            misconception_type=misconception_type,
            confidence=0.75,
            short_feedback="Correct answer!" if is_correct else "Incorrect answer.",
            explanation="Let's trace this code step by step." if not is_correct else "Great job!",
            hint="Remember how variables change state in Python loops.",
            recommended_action="Review loop execution step-by-step.",
            recommended_difficulty="EASY" if not is_correct else "MEDIUM",
            recommended_topic=request.topic
        )
        
    # 5. Update misconceptions in profile & database
    updated_profile = PersonalizationService.update_misconceptions(
        profile, request.topic, analysis.misconception_type, analysis.is_correct
    )
    
    await db.knowledge_profiles.update_one(
        {"student_id": student_id},
        {"$set": updated_profile.model_dump(by_alias=True, exclude={"id"})},
        upsert=True
    )
    
    return {
        "analysis": analysis,
        "recommendation": NextQuestionService.recommend_next_step(
            updated_profile, request.topic, analysis.is_correct, analysis.misconception_type
        )
    }

@router.post("/ai/next-question")
async def get_next_question_recommendation(topic: str, is_correct: bool, misconception_type: str = "NONE", current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    if db is None:
        raise HTTPException(status_code=503, detail="Database not available")
        
    profile_data = await db.knowledge_profiles.find_one({"student_id": current_user.id})
    profile = KnowledgeProfileDB(**profile_data) if profile_data else KnowledgeProfileDB(student_id=current_user.id, updated_at="")
    
    return NextQuestionService.recommend_next_step(profile, topic, is_correct, misconception_type)

@router.get("/personalization/me")
async def get_my_personalization(current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    if db is None:
        raise HTTPException(status_code=503, detail="Database not available")
        
    profile_data = await db.knowledge_profiles.find_one({"student_id": current_user.id})
    if not profile_data:
        return {"overall_mastery": 0, "weak_topics": [], "misconceptions": [], "learning_velocity": 0.0}
    return KnowledgeProfileDB(**profile_data)

@router.get("/insights/me")
async def get_my_insights(current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    if db is None:
        raise HTTPException(status_code=503, detail="Database not available")
        
    profile_data = await db.knowledge_profiles.find_one({"student_id": current_user.id})
    total_answers = await db.answers.count_documents({"student_id": current_user.id})
    
    insights = []
    if total_answers < 3:
        insights.append("Complete more assessments to unlock personalized learning insights!")
    else:
        insights.append(f"You have solved {total_answers} practice questions so far.")
        if profile_data:
            kp = KnowledgeProfileDB(**profile_data)
            if kp.weak_topics:
                insights.append(f"Focus area: {kp.weak_topics[0]} needs additional practice.")
            if kp.overall_mastery > 70:
                insights.append("Strong overall mastery! You are performing well across Python core topics.")
                
    return {"insights": insights}

@router.post("/goals")
async def set_goal(goal: str, target_topic: str, target_mastery: int = 80, deadline: Optional[str] = None, current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    if db is None:
        raise HTTPException(status_code=503, detail="Database not available")
        
    now = datetime.utcnow().isoformat()
    goal_doc = GoalDB(
        student_id=current_user.id,
        goal=goal,
        target_topic=target_topic,
        target_mastery=target_mastery,
        deadline=deadline,
        created_at=now,
        updated_at=now
    )
    
    await db.goals.update_one(
        {"student_id": current_user.id},
        {"$set": goal_doc.model_dump(by_alias=True, exclude={"id"})},
        upsert=True
    )
    return goal_doc

@router.get("/goals/me")
async def get_my_goal(current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    if db is None:
        raise HTTPException(status_code=503, detail="Database not available")
        
    goal = await db.goals.find_one({"student_id": current_user.id})
    if not goal:
        return {
            "goal": "Master Python Basics",
            "target_topic": "Loops",
            "target_mastery": 80,
            "created_at": datetime.utcnow().isoformat()
        }
    return GoalDB(**goal)
