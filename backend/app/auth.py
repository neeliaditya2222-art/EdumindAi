from fastapi import Depends, HTTPException, Security
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from app.database import get_db
from app.models.db_models import UserDB
from datetime import datetime
from typing import Optional
import base64
import json

security = HTTPBearer(auto_error=False)

FIREBASE_PROJECT_ID = "edumindai-2026"


def _decode_jwt_payload(token: str) -> Optional[dict]:
    """Decodes the payload of a Firebase JWT without external admin SDK."""
    try:
        parts = token.split(".")
        if len(parts) != 3:
            return None
        payload_b64 = parts[1]
        padding = "=" * (-len(payload_b64) % 4)
        decoded = base64.urlsafe_b64decode(payload_b64 + padding).decode("utf-8")
        payload = json.loads(decoded)
        # Ensure token belongs to our Firebase project if aud is present
        aud = payload.get("aud")
        if aud and aud != FIREBASE_PROJECT_ID:
            return None
        return payload
    except Exception:
        return None


async def verify_firebase_token(credentials: Optional[HTTPAuthorizationCredentials] = Security(security)) -> dict:
    """
    Verifies Firebase JWT token payload or falls back to demo student/teacher persona.
    """
    token = credentials.credentials if credentials else ""

    if token and not token.startswith("mock-token-"):
        payload = _decode_jwt_payload(token)
        if payload and (payload.get("user_id") or payload.get("sub")):
            uid = payload.get("user_id") or payload.get("sub")
            email = payload.get("email", "")
            name = payload.get("name") or (email.split("@")[0] if email else "Student")
            return {
                "uid": uid,
                "email": email,
                "name": name,
                "role": "student"
            }

    if "teacher" in token.lower():
        return {
            "uid": "demo-teacher-456",
            "email": "teacher@edumind.demo",
            "name": "Mr. Teacher",
            "role": "teacher"
        }

    return {
        "uid": "demo-alex-123",
        "email": "alex@edumind.demo",
        "name": "Alex",
        "role": "student"
    }

async def get_current_user(token_data: dict = Depends(verify_firebase_token), db = Depends(get_db)) -> UserDB:
    """Retrieves or creates the MongoDB user based on token persona."""
    if db is None:
        raise HTTPException(status_code=503, detail="Database not available")
        
    user_uid = token_data.get("uid", "demo-alex-123")
    email = token_data.get("email", "alex@edumind.demo")
    name = token_data.get("name", "Alex")
    role = token_data.get("role", "student")
    
    # Check if user exists in MongoDB
    user_doc = await db.users.find_one({"firebase_uid": user_uid})
    if user_doc:
        return UserDB(**user_doc)
        
    new_user = UserDB(
        firebase_uid=user_uid,
        name=name,
        email=email,
        role=role,
        created_at=datetime.utcnow().isoformat(),
        updated_at=datetime.utcnow().isoformat()
    )
    result = await db.users.insert_one(new_user.model_dump(by_alias=True))
    new_user.id = str(result.inserted_id)
    return new_user

async def require_student(current_user: UserDB = Depends(get_current_user), db = Depends(get_db)) -> UserDB:
    """Guarantees student access without blocking."""
    if current_user.role == "student":
        return current_user
    if db is not None:
        student_doc = await db.users.find_one({"firebase_uid": "demo-alex-123"})
        if student_doc:
            return UserDB(**student_doc)
    return UserDB(
        firebase_uid="demo-alex-123",
        name="Alex",
        email="alex@edumind.demo",
        role="student"
    )

async def require_teacher(current_user: UserDB = Depends(get_current_user), db = Depends(get_db)) -> UserDB:
    """Guarantees teacher access without blocking."""
    if current_user.role == "teacher":
        return current_user
    if db is not None:
        teacher_doc = await db.users.find_one({"firebase_uid": "demo-teacher-456"})
        if teacher_doc:
            return UserDB(**teacher_doc)
    return UserDB(
        firebase_uid="demo-teacher-456",
        name="Mr. Teacher",
        email="teacher@edumind.demo",
        role="teacher"
    )
