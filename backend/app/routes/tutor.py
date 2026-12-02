from fastapi import APIRouter, HTTPException, Depends
from app.models.db_models import TutorConversationDB, TutorMessageDB, UserDB
from app.models.ai_models import TutorRequest
from app.services.gemini_service import GeminiService
from app.database import get_db
from app.auth import get_current_user
from typing import List
from datetime import datetime

router = APIRouter(prefix="/api/tutor/conversations", tags=["Tutor"])

@router.post("")
async def tutor_chat(request: TutorRequest, current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    if db is None:
        raise HTTPException(status_code=503, detail="Database not available")
        
    student_id = current_user.id
    
    # Enrich context automatically from DB if missing
    if not request.student_context:
        knowledge_doc = await db.knowledge_profiles.find_one({"student_id": student_id})
        if knowledge_doc:
            request.student_context = {
                "weak_topics": knowledge_doc.get("weak_topics", []),
                "overall_mastery": knowledge_doc.get("overall_mastery", 0)
            }
        
    response = None
    try:
        if GeminiService.is_configured():
            response = GeminiService.tutor_chat(request)
    except Exception as e:
        print(f"Tutor error: {e}")
        raise HTTPException(status_code=503, detail="AI Tutor unavailable")
        
    conv = TutorConversationDB(
        student_id=student_id,
        title="Tutor Session",
        messages=[
            TutorMessageDB(role="user", content=request.message, timestamp=datetime.utcnow().isoformat()),
            TutorMessageDB(role="assistant", content=response.message if hasattr(response, 'message') else str(response), timestamp=datetime.utcnow().isoformat())
        ],
        created_at=datetime.utcnow().isoformat(),
        updated_at=datetime.utcnow().isoformat()
    )
    
    await db.tutor_conversations.insert_one(conv.model_dump(by_alias=True, exclude={"id"}))
    
    return response

@router.get("/me")
async def get_my_tutor_conversations(current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    if db is None:
        raise HTTPException(status_code=503, detail="Database not available")
        
    cursor = db.tutor_conversations.find({"student_id": current_user.id}).sort("created_at", -1)
    return [TutorConversationDB(**doc) async for doc in cursor]
