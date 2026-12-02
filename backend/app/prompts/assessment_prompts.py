import json
from typing import Dict, Any

def build_analyze_answer_prompt(
    question: str,
    topic: str,
    difficulty: str,
    options: list,
    student_answer: str,
    correct_answer: str,
    student_context: Dict[str, Any] = None
) -> str:
    ctx_str = json.dumps(student_context, indent=2) if student_context else "None provided."
    
    return f"""
You are an expert AI educational diagnostic engine for Python programming.

Question Details:
- Topic: {topic} (Difficulty: {difficulty})
- Question: {question}
- Options: {', '.join(options)}
- Correct Answer: {correct_answer}
- Student's Submitted Answer: {student_answer}

Student Learning Profile:
{ctx_str}

TASK:
Determine whether the answer is correct. If incorrect, diagnose the precise misconception type from:
[CONCEPTUAL_GAP, SYNTAX_CONFUSION, LOGIC_ERROR, CALCULATION_ERROR, MISREAD_QUESTION, CARELESS_ERROR, NONE]

Provide:
1. is_correct: boolean
2. misconception_type: string
3. confidence: float (0.0 to 1.0)
4. short_feedback: concise 1-sentence feedback
5. explanation: clear, level-tailored explanation of why the correct answer is right and where the student misstepped
6. hint: targeted hint for their next attempt
7. recommended_action: pedagogical action (e.g. "Review loop execution step-by-step")
8. recommended_difficulty: "easy", "medium", or "hard"
9. recommended_topic: target topic to study next
"""

def build_compare_students_prompt(question: str, correct_answer: str, student_a: dict, student_b: dict) -> str:
    return f"""
Demonstrate EduMind AI's core differentiator: SAME QUESTION + DIFFERENT STUDENT CONTEXT = DIFFERENT MISCONCEPTION + DIFFERENT EXPLANATION + DIFFERENT RECOMMENDATION.

Question: {question}
Correct Answer: {correct_answer}

Student A Profile:
- Answer given: {student_a.get('answer')}
- History: {student_a.get('history')}
- Weak Topics: {', '.join(student_a.get('weak_topics', []))}

Student B Profile:
- Answer given: {student_b.get('answer')}
- History: {student_b.get('history')}
- Weak Topics: {', '.join(student_b.get('weak_topics', []))}

Task:
Generate contrasting diagnoses demonstrating why Student A (conceptual gap) needs a step-by-step RETEACH strategy while Student B (syntax typo / high mastery) needs a REINFORCE strategy.
"""
