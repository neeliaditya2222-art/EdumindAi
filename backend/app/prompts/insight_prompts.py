import json

def build_learning_insight_prompt(profile_data: dict, total_answers: int) -> str:
    return f"""
Generate 2-3 concise, encouraging, data-backed learning insights for a Python student.

Student Profile:
{json.dumps(profile_data, indent=2)}
Total Questions Solved: {total_answers}

Rules:
- Base insights strictly on the provided performance metrics.
- Never invent unverified stats.
- Keep bullet points action-oriented.
"""

def build_teacher_summary_prompt(student_name: str, profile_data: dict) -> str:
    return f"""
Generate a concise 2-sentence AI summary for an educator about student {student_name}.

Profile:
{json.dumps(profile_data, indent=2)}

Rules:
- Highlight main strengths and key focus areas needing teacher intervention.
- Professional, actionable tone.
"""
