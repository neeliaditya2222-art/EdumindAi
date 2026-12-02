from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
import uuid

# ==========================================
# Database Models
# ==========================================

class UserDB(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), alias="_id")
    firebase_uid: Optional[str] = None
    name: str
    email: str
    role: str = "student"
    created_at: Optional[str] = None
    updated_at: Optional[str] = None

class AssessmentDB(BaseModel):
    id: Optional[str] = Field(alias="_id", default=None)
    student_id: str
    subject: str = "Python"
    score: int = 0
    total_questions: int = 0
    correct_answers: int = 0
    incorrect_answers: int = 0
    started_at: str
    completed_at: Optional[str] = None
    time_spent: int = 0

class AnswerDB(BaseModel):
    id: Optional[str] = Field(alias="_id", default=None)
    assessment_id: str
    student_id: str
    question_id: str
    topic: str
    difficulty: str
    student_answer: str
    correct_answer: str
    is_correct: bool
    misconception_type: Optional[str] = None
    ai_confidence: Optional[float] = None
    ai_feedback: Optional[str] = None
    recommended_action: Optional[str] = None
    created_at: str

class TopicStatsDB(BaseModel):
    attempted: int = 0
    correct: int = 0
    accuracy: int = 0
    mastery: int = 0
    status: str = "NEEDS_PRACTICE"

class MisconceptionRecordDB(BaseModel):
    type: str
    topic: str
    frequency: int = 1
    recent_occurrences: int = 1
    resolved: bool = False
    last_seen: str

class KnowledgeProfileDB(BaseModel):
    id: Optional[str] = Field(alias="_id", default=None)
    student_id: str
    subject: str = "Python"
    topics: Dict[str, TopicStatsDB] = Field(default_factory=dict)
    weak_topics: List[str] = Field(default_factory=list)
    recently_mastered_topics: List[str] = Field(default_factory=list)
    overall_mastery: int = 0
    recent_accuracy: int = 0
    learning_velocity: float = 0.0
    confidence_estimate: float = 0.8
    preferred_explanation_style: str = "STEP_BY_STEP" # SIMPLE, STEP_BY_STEP, EXAMPLE_BASED, VISUAL_ANALOGY, TECHNICAL
    misconceptions: List[MisconceptionRecordDB] = Field(default_factory=list)
    updated_at: str

class LearningPathNodeDB(BaseModel):
    topic: str
    status: str # RECOMMENDED, CURRENT, REVIEW, MASTERED, LOCKED
    progress: int
    recommendation_reason: Optional[str] = None

class LearningPathDB(BaseModel):
    id: Optional[str] = Field(alias="_id", default=None)
    student_id: str
    subject: str = "Python"
    topics: List[LearningPathNodeDB] = Field(default_factory=list)
    updated_at: str

class GoalDB(BaseModel):
    id: Optional[str] = Field(alias="_id", default=None)
    student_id: str
    goal: str
    target_topic: str
    target_mastery: int = 80
    deadline: Optional[str] = None
    created_at: str
    updated_at: str

class TutorMessageDB(BaseModel):
    role: str
    content: str
    timestamp: str

class TutorConversationDB(BaseModel):
    id: Optional[str] = Field(alias="_id", default=None)
    student_id: str
    title: str
    messages: List[TutorMessageDB] = Field(default_factory=list)
    created_at: str
    updated_at: str

# ==========================================
# Academic LMS & Adaptive Learning Models
# ==========================================

class AcademicModuleItemDB(BaseModel):
    id: str
    title: str
    type: str # lesson, practice, quiz, remediation
    status: str = "LOCKED" # LOCKED, NOT_STARTED, IN_PROGRESS, DEVELOPING, ALMOST_MASTERED, PROFICIENT, MASTERED, NEEDS_REVIEW, MASTERED_DIAGNOSTIC
    mastery: int = 0
    recommended: bool = False
    reason: Optional[str] = None

class AcademicUnitItemDB(BaseModel):
    id: str
    unit_number: int
    title: str
    status: str = "LOCKED"
    mastery: int = 0
    modules: List[AcademicModuleItemDB] = Field(default_factory=list)

class AcademicLearningPathDB(BaseModel):
    id: Optional[str] = Field(alias="_id", default=None)
    student_id: str
    course_id: str = "python-cs101"
    current_unit: str = "unit-1"
    current_module: str = "mod-1-1"
    current_lesson: str = "les-1-1-1"
    diagnostic_completed: bool = False
    diagnostic_completed_at: Optional[str] = None
    remediation_active: bool = False
    active_remediation_topic: Optional[str] = None
    units: List[AcademicUnitItemDB] = Field(default_factory=list)
    updated_at: str

class AcademicAssessmentDB(BaseModel):
    id: Optional[str] = Field(alias="_id", default=None)
    assessment_id: str
    student_id: str
    course_id: str = "python-cs101"
    unit_id: Optional[str] = None
    module_id: Optional[str] = None
    assessment_type: str # DIAGNOSTIC, FORMATIVE_QUIZ, MODULE_QUIZ, UNIT_ASSESSMENT, PRACTICE_TEST, SUMMATIVE_FINAL
    questions: List[Dict[str, Any]] = Field(default_factory=list)
    answers: List[Dict[str, Any]] = Field(default_factory=list)
    score: int = 0
    topic_scores: Dict[str, int] = Field(default_factory=dict)
    difficulty_scores: Dict[str, int] = Field(default_factory=dict)
    misconceptions: List[str] = Field(default_factory=list)
    started_at: str
    completed_at: Optional[str] = None
    time_taken: int = 0 # seconds
    status: str = "NOT_STARTED" # NOT_STARTED, IN_PROGRESS, COMPLETED

# ==========================================
# Course Portal & Exam System Models
# ==========================================

class LessonProgressDB(BaseModel):
    """Tracks individual lesson completion."""
    id: Optional[str] = Field(alias="_id", default=None)
    student_id: str
    course_id: str = "python-cs101"
    unit_id: str
    module_id: str
    lesson_id: str
    completed_at: str
    quick_check_correct: Optional[bool] = None

class CourseEnrollmentDB(BaseModel):
    """Tracks student enrollment and overall course progress."""
    id: Optional[str] = Field(alias="_id", default=None)
    student_id: str
    course_id: str = "python-cs101"
    status: str = "IN_PROGRESS"  # IN_PROGRESS, COMPLETED, ON_HOLD
    enrolled_at: str
    completed_at: Optional[str] = None
    current_unit: str = "unit-1"
    current_module: str = "mod-1-1"
    current_lesson: str = "les-1-1-1"
    overall_progress: int = 0  # 0-100
    overall_mastery: int = 0
    final_score: Optional[int] = None
    final_percentage: Optional[float] = None
    final_exam_attempt_id: Optional[str] = None
    units_completed: List[str] = Field(default_factory=list)
    exams_passed: List[str] = Field(default_factory=list)
    updated_at: str

class ExamAttemptDB(BaseModel):
    """A single exam attempt with backend-authoritative timer."""
    id: Optional[str] = Field(alias="_id", default=None)
    attempt_id: str
    student_id: str
    exam_id: str
    course_id: str = "python-cs101"
    started_at: str
    expires_at: str  # Backend-authoritative timer endpoint
    status: str = "IN_PROGRESS"  # IN_PROGRESS, SUBMITTED, AUTO_SUBMITTED, EXPIRED
    questions: List[Dict[str, Any]] = Field(default_factory=list)  # Frozen question set
    answers: Dict[str, str] = Field(default_factory=dict)  # {question_id: selected_answer}
    marked_for_review: List[str] = Field(default_factory=list)
    current_question_index: int = 0
    score: Optional[int] = None
    total_marks: Optional[int] = None
    percentage: Optional[float] = None
    passed: Optional[bool] = None
    correct_count: Optional[int] = None
    incorrect_count: Optional[int] = None
    unanswered_count: Optional[int] = None
    topic_performance: Dict[str, Dict[str, Any]] = Field(default_factory=dict)
    submitted_at: Optional[str] = None
    time_taken_seconds: Optional[int] = None

