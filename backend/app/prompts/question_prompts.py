def build_generate_question_prompt(topic: str, difficulty: str, student_level: str, previous_mistakes: list = None) -> str:
    mistakes_str = ', '.join(previous_mistakes) if previous_mistakes else "None"
    return f"""
Generate a high-quality, multiple-choice Python programming question.

Requirements:
- Topic: {topic}
- Difficulty: {difficulty}
- Student Level: {student_level}
- Target Misconceptions to test: {mistakes_str}

Rules:
1. Valid Python syntax only.
2. Exactly 4 unique options.
3. Correct answer MUST be one of the options.
4. Clear explanation of why the correct answer works.
"""
