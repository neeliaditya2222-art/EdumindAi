from fastapi import APIRouter, HTTPException, Depends
from app.models.db_models import UserDB
from app.database import get_db
from app.auth import get_current_user
from datetime import datetime

router = APIRouter(prefix="/api/users", tags=["Users"])

@router.get("/me")
async def get_me(current_user: UserDB = Depends(get_current_user)):
    """Returns the authenticated user's MongoDB profile."""
    return current_user
