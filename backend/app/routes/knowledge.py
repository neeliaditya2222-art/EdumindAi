from fastapi import APIRouter, HTTPException, Depends
from app.models.db_models import KnowledgeProfileDB, UserDB
from app.database import get_db
from app.auth import get_current_user

router = APIRouter(prefix="/api/knowledge", tags=["Knowledge"])

@router.get("/me")
async def get_my_knowledge(current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    if db is None:
        raise HTTPException(status_code=503, detail="Database not available")
        
    profile = await db.knowledge_profiles.find_one({"student_id": current_user.id})
    if not profile:
        return KnowledgeProfileDB(student_id=current_user.id, updated_at="")
    if "_id" in profile:
        profile["_id"] = str(profile["_id"])
    return KnowledgeProfileDB(**profile)

@router.get("/{student_id}")
async def get_knowledge(student_id: str, current_user: UserDB = Depends(get_current_user), db=Depends(get_db)):
    if db is None:
        raise HTTPException(status_code=503, detail="Database not available")
        
    if current_user.role == "student" and current_user.id != student_id:
        raise HTTPException(status_code=403, detail="Forbidden")

    profile = await db.knowledge_profiles.find_one({"student_id": student_id})
    if not profile:
        return KnowledgeProfileDB(student_id=student_id, updated_at="")
    if "_id" in profile:
        profile["_id"] = str(profile["_id"])
    return KnowledgeProfileDB(**profile)
