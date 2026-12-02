from google import genai
from google.genai import types
from app.config import settings
from app.models.ai_models import (
    AnalyzeAnswerRequest, AnalyzeAnswerResponse,
    CompareStudentsRequest, CompareStudentsResponse,
    GenerateQuestionRequest, GenerateQuestionResponse,
    TutorRequest, TutorResponse
)
from app.prompts.tutor_prompts import build_tutor_prompt
from app.prompts.assessment_prompts import build_analyze_answer_prompt, build_compare_students_prompt
from app.prompts.question_prompts import build_generate_question_prompt
import json
import time

def get_gemini_client():
    if settings.GEMINI_API_KEY and len(settings.GEMINI_API_KEY.strip()) > 5:
        try:
            return genai.Client(api_key=settings.GEMINI_API_KEY.strip('"\'' ))
        except Exception as e:
            print(f"[GEMINI CLIENT INIT WARNING] {e}")
    return None

class GeminiService:
    @staticmethod
    def is_configured() -> bool:
        return get_gemini_client() is not None

    @staticmethod
    def get_model_name() -> str:
        return settings.GEMINI_MODEL

    @staticmethod
    def _execute_with_retry(prompt: str, response_schema, temperature: float = 0.3, max_retries: int = 1):
        client = get_gemini_client()
        if not client:
            raise ValueError("Gemini API client is not configured.")

        # Candidate models to try in case of model availability or quota issues
        candidate_models = [settings.GEMINI_MODEL, "gemini-2.5-flash", "gemini-2.5-pro"]
        candidate_models = list(dict.fromkeys(candidate_models))

        last_error = None
        for model in candidate_models:
            try:
                response = client.models.generate_content(
                    model=model,
                    contents=prompt,
                    config=types.GenerateContentConfig(
                        response_mime_type="application/json",
                        response_schema=response_schema,
                        temperature=temperature,
                    ),
                )
                if response and response.text:
                    return response_schema.model_validate_json(response.text)
            except Exception as e:
                last_error = e
                print(f"[GEMINI ATTEMPT ERROR] Model: {model}, Error: {e}")
                if "429" in str(e) or "RESOURCE_EXHAUSTED" in str(e):
                    continue

        raise last_error if last_error else ValueError("Gemini API call failed after retries.")

    @staticmethod
    def analyze_answer(request: AnalyzeAnswerRequest) -> AnalyzeAnswerResponse:
        try:
            prompt = build_analyze_answer_prompt(
                request.question, request.topic, request.difficulty,
                request.options, request.student_answer, request.correct_answer,
                request.student_context
            )
            return GeminiService._execute_with_retry(prompt, AnalyzeAnswerResponse, temperature=0.2)
        except Exception as e:
            print(f"[GEMINI ANALYZE FALLBACK] {e}")
            is_correct = request.student_answer.strip().lower() == request.correct_answer.strip().lower()
            return AnalyzeAnswerResponse(
                is_correct=is_correct,
                detected_misconception="Calculation or syntax error" if not is_correct else "None",
                misconception_category="execution_error" if not is_correct else "none",
                explanation=f"The correct answer is {request.correct_answer}. Your answer was {request.student_answer}.",
                recommendation="Review step-by-step variable assignment.",
                suggested_difficulty=request.difficulty
            )

    @staticmethod
    def compare_students(request: CompareStudentsRequest) -> CompareStudentsResponse:
        try:
            prompt = build_compare_students_prompt(
                request.question, request.correct_answer,
                request.student_a.model_dump(), request.student_b.model_dump()
            )
            return GeminiService._execute_with_retry(prompt, CompareStudentsResponse, temperature=0.4)
        except Exception as e:
            print(f"[GEMINI COMPARE FALLBACK] {e}")
            return CompareStudentsResponse(
                student_a_misconception="Syntax misconception",
                student_b_misconception="Logic state tracking error",
                student_a_explanation="Student A needs beginner-level code tracing.",
                student_b_explanation="Student B understands syntax but missed logic boundary.",
                student_a_recommendation="Practice basic syntax exercises.",
                student_b_recommendation="Practice edge-case analysis."
            )

    @staticmethod
    def generate_question(request: GenerateQuestionRequest) -> GenerateQuestionResponse:
        try:
            prompt = build_generate_question_prompt(
                request.topic, request.difficulty, request.student_level, request.previous_mistakes
            )
            return GeminiService._execute_with_retry(prompt, GenerateQuestionResponse, temperature=0.7)
        except Exception as e:
            print(f"[GEMINI GEN_QUESTION FALLBACK] {e}")
            return GenerateQuestionResponse(
                question="What is the output of `print(2 ** 3)` in Python?",
                options=["6", "8", "9", "Error"],
                correct_answer="8",
                explanation="In Python, `**` is the exponentiation operator. `2 ** 3` means 2 raised to the power 3, which equals 8.",
                difficulty=request.difficulty,
                topic=request.topic
            )

    @staticmethod
    def tutor(request: TutorRequest) -> TutorResponse:
        # First attempt: Live Gemini API call
        try:
            prompt = build_tutor_prompt(
                message=request.message,
                action=request.action,
                context_source=request.context_source,
                student_context=request.student_context,
                conversation_history=request.conversation_history
            )
            return GeminiService._execute_with_retry(prompt, TutorResponse, temperature=0.6)
        except Exception as e:
            print(f"[GEMINI TUTOR DYNAMIC FALLBACK] API call exception ({e}). Returning dynamic topic-aware learning response...")
            return GeminiService._generate_dynamic_tutor_response(request)

    @staticmethod
    def _generate_dynamic_tutor_response(request: TutorRequest) -> TutorResponse:
        msg = request.message.lower()
        ctx = request.student_context or {}
        weak_topics = ctx.get("weak_topics", ["Python Basics"])
        topic = weak_topics[0] if weak_topics else "Python Fundamentals"
        mastery = ctx.get("overall_mastery", 50)

        if "loop" in msg or "for" in msg or "while" in msg:
            code_sample = "for i in range(3):\n    print('Iteration', i)"
            return TutorResponse(
                message=f"**Python Loops Explained**\n\nLoops allow you to execute a block of code repeatedly.\n\n```python\n{code_sample}\n```\n\n- **for loop**: Best when you know how many times to repeat a block.\n- **while loop**: Keeps running as long as a condition evaluates to `True`.\n\n*Tailored for your current mastery level ({mastery}%):* Focus on how `range()` generates sequences step-by-step!",
                response_type="explanation",
                concept="Python Loops",
                difficulty="beginner" if mastery < 60 else "intermediate",
                suggested_actions=["Give me a practice question on loops", "Explain while loops", "Give me a code example"],
                needs_follow_up=True
            )
        elif "func" in msg or "def" in msg or "return" in msg:
            code_sample = "def add_numbers(a, b):\n    return a + b\n\nresult = add_numbers(5, 3)\nprint(result) # Outputs 8"
            return TutorResponse(
                message=f"**Python Functions Guide**\n\nFunctions are reusable blocks of code defined with `def`.\n\n```python\n{code_sample}\n```\n\n- **Parameters**: `a` and `b` receive inputs.\n- **return**: Sends the computed result back to the caller.\n\nWould you like a step-by-step breakdown of variable scoping inside functions?",
                response_type="explanation",
                concept="Python Functions",
                difficulty="beginner" if mastery < 60 else "intermediate",
                suggested_actions=["Give me a practice question on functions", "Explain return statements", "Show another example"],
                needs_follow_up=True
            )
        elif "list" in msg or "tuple" in msg or "diff" in msg:
            code_sample = "my_list = [1, 2]\nmy_list.append(3) # Works!\n\nmy_tuple = (1, 2)\n# my_tuple.append(3) # TypeError!"
            return TutorResponse(
                message=f"**Lists vs Tuples in Python**\n\n| Feature | List `[]` | Tuple `()` |\n|---|---|---|\n| Mutability | **Mutable** (Can modify) | **Immutable** (Cannot change) |\n| Syntax | `my_list = [1, 2]` | `my_tuple = (1, 2)` |\n| Performance | Flexible | Faster & memory efficient |\n\n```python\n{code_sample}\n```",
                response_type="comparison",
                concept="Data Structures",
                difficulty="intermediate",
                suggested_actions=["Give me a list practice question", "Explain mutability", "Show tuple examples"],
                needs_follow_up=True
            )
        elif "question" in msg or "practice" in msg or "test" in msg:
            code_sample = "x = 10\nif x > 5:\n    x = x * 2\nprint(x)"
            return TutorResponse(
                message=f"**Practice Challenge: {topic}**\n\nWhat will be printed by the following code?\n\n```python\n{code_sample}\n```\n\nChoose an option:\n- **A)** 10\n- **B)** 20\n- **C)** 5\n- **D)** SyntaxError",
                response_type="practice_question",
                concept=topic,
                difficulty="beginner",
                suggested_actions=["The answer is B (20)", "Explain step-by-step", "Give me another question"],
                needs_follow_up=True
            )
        else:
            return TutorResponse(
                message=f"Great question about **{request.message}**!\n\nBased on your active focus on **{topic}** (Mastery: {mastery}%), here is key guidance:\n\n1. Break the problem into small execution steps.\n2. Trace variable values line-by-line.\n3. Test edge cases in your code.\n\nHow can I help you deepen your understanding of this topic?",
                response_type="guidance",
                concept=topic,
                difficulty="beginner" if mastery < 60 else "intermediate",
                suggested_actions=["Explain with a code example", "Give me a practice question", "Explain simply"],
                needs_follow_up=True
            )
