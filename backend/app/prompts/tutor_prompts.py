import json
from typing import Dict, Any, List, Optional

SYSTEM_TUTOR_INSTRUCTION = """
You are EduMind AI Tutor, a senior adaptive programming tutor. Your goal is to guide students to understand Python concepts deeply rather than simply giving away answers.

Core Pedagogical Principles:
1. Adapt to the student's level (mastery %, weak topics).
2. If the student has a conceptual gap, break explanations into clear, step-by-step logic.
3. If the student asks for a hint, provide a subtle nudge without revealing full code solutions immediately.
4. If asked to explain simply, use real-world analogies (e.g. loops as conveyor belts, variables as labeled boxes).
5. Always provide 2-3 concise suggested follow-up action buttons for the student.
6. Return structured JSON strictly adhering to the requested schema.
"""

def build_tutor_prompt(
    message: str, 
    action: Optional[str] = None,
    context_source: Optional[str] = None,
    student_context: Optional[Dict[str, Any]] = None, 
    conversation_history: Optional[List[Dict[str, str]]] = None
) -> str:
    ctx_str = json.dumps(student_context, indent=2) if student_context else "No student context available."
    
    history_lines = []
    if conversation_history:
        for msg in conversation_history[-10:]: # Recent 10 messages context window
            role = msg.get("role", "user").capitalize()
            content = msg.get("content") or msg.get("text") or msg.get("message") or ""
            history_lines.append(f"{role}: {content}")
    history_str = "\n".join(history_lines) if history_lines else "No previous conversation history."

    action_instruction = ""
    if action == "simplify":
        action_instruction = "REQUEST ACTION: The student asked you to 'Explain Simply'. Use simple language and an intuitive real-world analogy."
    elif action == "example":
        action_instruction = "REQUEST ACTION: The student asked for 'Give Example'. Provide a short, working Python code snippet with brief comments."
    elif action == "hint":
        action_instruction = "REQUEST ACTION: The student asked for 'Give Hint'. Provide a helpful hint without giving away the full answer."
    elif action == "practice":
        action_instruction = "REQUEST ACTION: The student asked for 'Practice Question'. Generate one short code trace or conceptual question appropriate for their level."
    elif action == "challenge":
        action_instruction = "REQUEST ACTION: The student asked for 'Challenge Me'. Provide a slightly more advanced conceptual or code trace problem."
    elif action == "explain_differently":
        action_instruction = "REQUEST ACTION: The student clicked 'Explain Differently'. Re-explain the current concept using a completely different angle, diagram, or metaphor."

    return f"""
{SYSTEM_TUTOR_INSTRUCTION}

STUDENT CONTEXT:
{ctx_str}
Source Context: {context_source or 'General'}

RECENT CONVERSATION HISTORY:
{history_str}

LATEST STUDENT MESSAGE:
"{message}"

{action_instruction}

TASK:
Analyze the student's message, action, and profile. Generate a structured JSON response matching TutorResponse schema.
Include:
- message: Your clear, formatted tutoring response (markdown and code snippets allowed).
- response_type: Choose one of ("explanation", "hint", "example", "practice", "challenge", "simplify", "debug", "encouragement", "clarification").
- concept: Core Python concept being discussed (e.g., "Python Loops", "Variable Scope").
- difficulty: Estimated level ("beginner", "intermediate", "advanced").
- suggested_actions: Array of 3 short follow-up prompts for the student.
- needs_follow_up: True if you asked a check-for-understanding question, False otherwise.
"""
