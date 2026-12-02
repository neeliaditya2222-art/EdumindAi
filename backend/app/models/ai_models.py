from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

# ==========================================
# Misconception Analysis Models
# ==========================================
class AnalyzeAnswerRequest(BaseModel):
    question: str
    topic: str
    difficulty: str
    student_answer: str
    correct_answer: str
    options: List[str]
    student_context: Optional[Dict[str, Any]] = None

class AnalyzeAnswerResponse(BaseModel):
    is_correct: bool
    misconception_type: str = Field(description="Must be one of: CONCEPTUAL_GAP, SYNTAX_CONFUSION, LOGIC_ERROR, CALCULATION_ERROR, MISREAD_QUESTION, CARELESS_ERROR, NONE")
    confidence: float = Field(ge=0.0, le=1.0)
    short_feedback: str
    explanation: str
    hint: str
    recommended_action: str
    recommended_difficulty: str
    recommended_topic: str

# ==========================================
# Hard Mode Demo Models
# ==========================================
class StudentDemoContext(BaseModel):
    answer: str
    history: str
    weak_topics: List[str]

class CompareStudentsRequest(BaseModel):
    question: str
    correct_answer: str
    student_a: StudentDemoContext
    student_b: StudentDemoContext

class StudentDemoResponse(BaseModel):
    misconception: str
    explanation: str
    recommendation: str

class CompareStudentsResponse(BaseModel):
    student_a: StudentDemoResponse
    student_b: StudentDemoResponse

# ==========================================
# Question Generation Models
# ==========================================
class GenerateQuestionRequest(BaseModel):
    topic: str
    difficulty: str
    student_level: str = "beginner"
    previous_mistakes: Optional[List[str]] = None

class GenerateQuestionResponse(BaseModel):
    question: str
    options: List[str]
    correct_answer: str
    explanation: str
    topic: str
    difficulty: str

# ==========================================
# Tutor Models
# ==========================================
class TutorRequest(BaseModel):
    message: str
    action: Optional[str] = None # simplify, example, hint, practice, challenge, debug, explain_differently
    context_source: Optional[str] = None # assessment, learning_path, dashboard, progress
    student_context: Optional[Dict[str, Any]] = None
    conversation_history: Optional[List[Dict[str, str]]] = None

class TutorResponse(BaseModel):
    message: str
    response_type: str = Field(default="explanation", description="Must be one of: explanation, hint, example, practice, challenge, simplify, debug, encouragement, clarification")
    concept: str = "Python Programming"
    difficulty: str = "beginner"
    suggested_actions: List[str] = Field(default_factory=lambda: ["Give me an example", "Give me a practice question", "Explain simply"])
    needs_follow_up: bool = False

# ==========================================
# Code Execution Models
# ==========================================
class RunCodeRequest(BaseModel):
    code: str
    timeout: Optional[float] = 4.0

class RunCodeResponse(BaseModel):
    success: bool
    output: str
    error: Optional[str] = None
    exit_code: int = 0
