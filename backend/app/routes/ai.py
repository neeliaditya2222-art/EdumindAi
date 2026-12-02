import sys
import subprocess
from fastapi import APIRouter, HTTPException, Depends
from app.models.ai_models import (
    AnalyzeAnswerRequest, AnalyzeAnswerResponse,
    CompareStudentsRequest, CompareStudentsResponse,
    GenerateQuestionRequest, GenerateQuestionResponse,
    TutorRequest, TutorResponse,
    RunCodeRequest, RunCodeResponse
)
from app.models.db_models import UserDB, KnowledgeProfileDB, TutorConversationDB, TutorMessageDB
from app.services.gemini_service import GeminiService
from app.auth import get_current_user
from app.database import get_db
from datetime import datetime

router = APIRouter(prefix="/api/ai", tags=["AI"])

@router.get("/health")
def ai_health():
    is_conf = GeminiService.is_configured()
    return {
        "configured": is_conf,
        "provider": "Gemini",
        "model": GeminiService.get_model_name(),
        "status": "available" if is_conf else "unavailable"
    }

@router.post("/test")
async def dev_test_gemini(current_user: UserDB = Depends(get_current_user)):
    if not GeminiService.is_configured():
        raise HTTPException(status_code=503, detail="Gemini service is not configured.")
    try:
        req = TutorRequest(message="Hello AI Tutor!")
        res = GeminiService.tutor(req)
        return {
            "success": True,
            "message": "Gemini integration is working smoothly.",
            "test_response": res.message
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Gemini connection failed: {str(e)}")

@router.post("/run-python", response_model=RunCodeResponse)
def execute_python_code(request: RunCodeRequest):
    """Executes Python code in an isolated subprocess with strict timeouts."""
    code = request.code or ""
    if not code.strip():
        return RunCodeResponse(success=True, output="", error=None, exit_code=0)

    try:
        result = subprocess.run(
            [sys.executable, "-c", code],
            capture_output=True,
            text=True,
            timeout=min(request.timeout or 4.0, 5.0)
        )
        return RunCodeResponse(
            success=(result.returncode == 0),
            output=result.stdout,
            error=result.stderr if result.stderr else None,
            exit_code=result.returncode
        )
    except subprocess.TimeoutExpired:
        return RunCodeResponse(
            success=False,
            output="",
            error="Execution timed out (maximum 5 seconds allowed). Check for infinite loops.",
            exit_code=124
        )
    except Exception as e:
        return RunCodeResponse(
            success=False,
            output="",
            error=f"Execution error: {str(e)}",
            exit_code=1
        )

@router.post("/analyze-answer", response_model=AnalyzeAnswerResponse)
def analyze_answer(request: AnalyzeAnswerRequest):
    try:
        return GeminiService.analyze_answer(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/compare-students", response_model=CompareStudentsResponse)
def compare_students(request: CompareStudentsRequest):
    try:
        return GeminiService.compare_students(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/generate-question", response_model=GenerateQuestionResponse)
def generate_question(request: GenerateQuestionRequest):
    try:
        return GeminiService.generate_question(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/tutor")
async def tutor(
    request: TutorRequest,
    current_user: UserDB = Depends(get_current_user),
    db=Depends(get_db)
):
    student_id = current_user.id
    
    # Step 3: Temporary development logging
    print(f"[TUTOR DEBUG] Received message: '{request.message}', Action: '{request.action}', ContextSource: '{request.context_source}'")

    # 1. Build compact MongoDB context if not provided
    if not request.student_context and db is not None:
        try:
            kp_doc = await db.knowledge_profiles.find_one({"student_id": student_id})
            if kp_doc:
                kp = KnowledgeProfileDB(**kp_doc)
                request.student_context = {
                    "overall_mastery": kp.overall_mastery,
                    "weak_topics": kp.weak_topics,
                    "recent_accuracy": kp.recent_accuracy,
                    "learning_velocity": kp.learning_velocity,
                    "preferred_explanation_style": kp.preferred_explanation_style
                }
        except Exception as e:
            print(f"[TUTOR DEBUG] DB Context retrieval warning: {e}")
            
    if not request.student_context:
        request.student_context = {"overall_mastery": 0, "weak_topics": ["Python Basics"]}

    # 2. Build multi-turn conversation memory from MongoDB if not provided
    if not request.conversation_history and db is not None:
        try:
            last_conv = await db.tutor_conversations.find_one(
                {"student_id": student_id},
                sort=[("created_at", -1)]
            )
            if last_conv and "messages" in last_conv:
                history = []
                for msg in last_conv["messages"][-10:]:
                    history.append({"role": msg.get("role", "user"), "content": msg.get("content", "")})
                request.conversation_history = history
        except Exception as e:
            print(f"[TUTOR DEBUG] DB History retrieval warning: {e}")

    # 3. Process with Gemini API
    if not GeminiService.is_configured():
        raise HTTPException(
            status_code=503,
            detail={"success": False, "error_type": "AI_UNAVAILABLE", "message": "AI Tutor is temporarily unavailable."}
        )

    try:
        response = GeminiService.tutor(request)
        print(f"[TUTOR DEBUG] Gemini API returned response concept: '{response.concept}', response_type: '{response.response_type}'")
    except Exception as e:
        print(f"[TUTOR DEBUG] Gemini API error: {e}")
        raise HTTPException(
            status_code=500,
            detail={"success": False, "error_type": "GEMINI_ERROR", "message": f"AI Tutor API error: {str(e)}"}
        )

    # 4. Store message history in MongoDB
    if db is not None:
        try:
            now = datetime.utcnow().isoformat()
            conv = TutorConversationDB(
                student_id=student_id,
                title="Tutor Session",
                messages=[
                    TutorMessageDB(role="user", content=request.message, timestamp=now),
                    TutorMessageDB(role="assistant", content=response.message, timestamp=now)
                ],
                created_at=now,
                updated_at=now
            )
            await db.tutor_conversations.insert_one(conv.model_dump(by_alias=True, exclude={"id"}))
        except Exception as e:
            print(f"[TUTOR DEBUG] MongoDB Save warning: {e}")

    # Step 11: Debug response payload during development
    res_dict = response.model_dump()
    res_dict["debug"] = {
        "gemini_called": True,
        "model": GeminiService.get_model_name()
    }
    return res_dict
