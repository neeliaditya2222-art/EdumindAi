const rawApiBase = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api').replace(/\/+$/, '');
const API_BASE_URL = rawApiBase.endsWith('/api') ? rawApiBase : `${rawApiBase}/api`;

// Helper to get authorization token
async function getAuthToken() {
  const saved = localStorage.getItem('edumind_demo_user');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed.idToken) return parsed.idToken;
    } catch (e) {
      // ignore
    }
  }
  return 'mock-token-demo-alex';
}

// Helper to handle fetch responses and gracefully fallback
async function fetchWithFallback(url, options = {}) {
  try {
    const token = await getAuthToken();
    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...(options.headers || {})
    };

    const response = await fetch(url, { ...options, headers });
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Fetch failed for ${url}:`, error);
    throw error;
  }
}

// User Profile
export const getCurrentUser = () => 
  fetchWithFallback(`${API_BASE_URL}/users/me`);

// Assessments
export const submitAssessment = (assessmentData) => 
  fetchWithFallback(`${API_BASE_URL}/assessments`, {
    method: 'POST',
    body: JSON.stringify(assessmentData)
  });

export const getAssessments = () => 
  fetchWithFallback(`${API_BASE_URL}/assessments/me`);

// Answers (Core Orchestrator)
export const submitAnswer = (answerData, assessmentId = "session-123") => 
  fetchWithFallback(`${API_BASE_URL}/answers?assessment_id=${assessmentId}`, {
    method: 'POST',
    body: JSON.stringify(answerData)
  });

// Knowledge & Learning Path
export const getKnowledgeProfile = () => 
  fetchWithFallback(`${API_BASE_URL}/knowledge/me`);

export const getLearningPath = () => 
  fetchWithFallback(`${API_BASE_URL}/learning-path/me`);

export const getLearningPathCurrent = () =>
  fetchWithFallback(`${API_BASE_URL}/learning-path/me/current`);

export const getProgress = () =>
  fetchWithFallback(`${API_BASE_URL}/progress/me`);

// Tutor Endpoints
export const sendTutorMessage = (tutorData) =>
  fetchWithFallback(`${API_BASE_URL}/ai/tutor`, {
    method: 'POST',
    body: JSON.stringify(tutorData)
  });

export const getTutorConversations = () => 
  fetchWithFallback(`${API_BASE_URL}/tutor/conversations/me`);

export const saveTutorConversation = (messageData) => 
  fetchWithFallback(`${API_BASE_URL}/tutor/conversations`, {
    method: 'POST',
    body: JSON.stringify(messageData)
  });

// Personalization & Insights
export const getPersonalizationProfile = () =>
  fetchWithFallback(`${API_BASE_URL}/personalization/me`);

export const getInsights = () =>
  fetchWithFallback(`${API_BASE_URL}/insights/me`);

export const getGoal = () =>
  fetchWithFallback(`${API_BASE_URL}/goals/me`);

export const setGoal = (goal, target_topic, target_mastery = 80) =>
  fetchWithFallback(`${API_BASE_URL}/goals?goal=${encodeURIComponent(goal)}&target_topic=${encodeURIComponent(target_topic)}&target_mastery=${target_mastery}`, {
    method: 'POST'
  });

// Teacher Analytics
export const getTeacherOverview = () => 
  fetchWithFallback(`${API_BASE_URL}/teacher/overview`);

export const getStudents = () => 
  fetchWithFallback(`${API_BASE_URL}/teacher/students`);

export const getTeacherMisconceptions = () => 
  fetchWithFallback(`${API_BASE_URL}/teacher/misconceptions`);

export const getStudentSummary = (studentId) => 
  fetchWithFallback(`${API_BASE_URL}/teacher/students/${studentId}/summary`);

// Academic Courses & Hierarchy
export const getCourses = () =>
  fetchWithFallback(`${API_BASE_URL}/courses`);

export const getCourseDetail = (courseId = "python-cs101") =>
  fetchWithFallback(`${API_BASE_URL}/courses/${courseId}`);

export const getUnitDetail = (unitId) =>
  fetchWithFallback(`${API_BASE_URL}/units/${unitId}`);

export const getModuleDetail = (moduleId) =>
  fetchWithFallback(`${API_BASE_URL}/modules/${moduleId}`);

export const getLessonDetail = (lessonId) =>
  fetchWithFallback(`${API_BASE_URL}/lessons/${lessonId}`);

// Lesson Completion
export const completeLesson = (lessonId) =>
  fetchWithFallback(`${API_BASE_URL}/lessons/${lessonId}/complete`, { method: 'POST' });

// Academic Assessment Endpoints
export const startDiagnosticAssessment = () =>
  fetchWithFallback(`${API_BASE_URL}/assessments/diagnostic/start`, { method: 'POST' });

export const startFormativeQuiz = (moduleId) =>
  fetchWithFallback(`${API_BASE_URL}/assessments/formative/start?module_id=${moduleId}`, { method: 'POST' });

export const startUnitAssessment = (unitId) =>
  fetchWithFallback(`${API_BASE_URL}/assessments/unit/start?unit_id=${unitId}`, { method: 'POST' });

export const startFinalAssessment = () =>
  fetchWithFallback(`${API_BASE_URL}/assessments/final/start`, { method: 'POST' });

export const submitAcademicAssessment = (assessmentId, submissionData) =>
  fetchWithFallback(`${API_BASE_URL}/assessments/${assessmentId}/submit`, {
    method: 'POST',
    body: JSON.stringify(submissionData)
  });

// ==========================================
// Exam Portal & Online Examination System
// ==========================================

export const getExams = () =>
  fetchWithFallback(`${API_BASE_URL}/exams`);

export const getExamDetail = (examId) =>
  fetchWithFallback(`${API_BASE_URL}/exams/${examId}`);

export const startExam = (examId) =>
  fetchWithFallback(`${API_BASE_URL}/exams/${examId}/start`, { method: 'POST' });

export const getExamAttempt = (attemptId) =>
  fetchWithFallback(`${API_BASE_URL}/exams/attempt/${attemptId}`);

export const saveExamAnswer = (attemptId, data) =>
  fetchWithFallback(`${API_BASE_URL}/exams/attempt/${attemptId}/answers`, {
    method: 'POST',
    body: JSON.stringify(data)
  });

export const toggleMarkReview = (attemptId, data) =>
  fetchWithFallback(`${API_BASE_URL}/exams/attempt/${attemptId}/mark-review`, {
    method: 'POST',
    body: JSON.stringify(data)
  });

export const runExamCode = (attemptId, data) =>
  fetchWithFallback(`${API_BASE_URL}/exams/attempt/${attemptId}/run-code`, {
    method: 'POST',
    body: JSON.stringify(data)
  });

export const submitExam = (attemptId) =>
  fetchWithFallback(`${API_BASE_URL}/exams/attempt/${attemptId}/submit`, { method: 'POST' });

export const getExamResult = (attemptId) =>
  fetchWithFallback(`${API_BASE_URL}/exams/attempt/${attemptId}/result`);

export const getMyExamResults = () =>
  fetchWithFallback(`${API_BASE_URL}/exams/my-results`);

export const getAcademicRecord = () =>
  fetchWithFallback(`${API_BASE_URL}/exams/academic-record`);

// Hard Mode Personalization Demo
export const compareStudents = async (payload) => {
  return fetchWithFallback(`${API_BASE_URL}/ai/compare-students`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
};

// Real Python Code Execution
export const runPythonCode = async (code, timeout = 4.0) => {
  return fetchWithFallback(`${API_BASE_URL}/ai/run-python`, {
    method: 'POST',
    body: JSON.stringify({ code, timeout })
  });
};

// Coding Practice
export const getCodingPracticeProblems = () =>
  fetchWithFallback(`${API_BASE_URL}/coding-practice`);

export const runCodingPractice = (data) =>
  fetchWithFallback(`${API_BASE_URL}/coding-practice/run`, {
    method: 'POST',
    body: JSON.stringify(data)
  });
