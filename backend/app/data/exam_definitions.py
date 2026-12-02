# =============================================================
# EduMind AI — Exam Definitions
# =============================================================
# Defines all examination blueprints: module quizzes, unit
# assessments, midterm, pre-final, and final examination.
# Aligned with the 6-Unit, 23-Module CS101 Python Curriculum.
# =============================================================

EXAM_DEFINITIONS = {
    # =========================================================
    # UNIT 1: Python Fundamentals & Core Data Types
    # =========================================================
    "quiz-1-1": {
        "exam_id": "quiz-1-1",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 1.1 Quiz: Introduction, Environment & Standard I/O",
        "description": "Quiz covering Python execution model, comments, print(), and input().",
        "unit_id": "unit-1",
        "module_id": "mod-1-1",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-1-1": 5},
        "instructions": [
            "This is a 5-question module quiz on Python Execution & Standard I/O.",
            "You have 10 minutes to complete the quiz.",
            "You may navigate between questions freely.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "quiz-1-2": {
        "exam_id": "quiz-1-2",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 1.2 Quiz: Core Primitive Data Types",
        "description": "Quiz on str, int, float, bool, dynamic typing, and type conversion.",
        "unit_id": "unit-1",
        "module_id": "mod-1-2",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-1-2": 5},
        "instructions": [
            "This is a 5-question module quiz on Primitive Data Types.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "quiz-1-3": {
        "exam_id": "quiz-1-3",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 1.3 Quiz: Calculations & Operators",
        "description": "Quiz on arithmetic operators, precedence, floor division, modulo, and compound assignment.",
        "unit_id": "unit-1",
        "module_id": "mod-1-3",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-1-3": 5},
        "instructions": [
            "This is a 5-question module quiz on Arithmetic & Operators.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "unit-1-exam": {
        "exam_id": "unit-1-exam",
        "course_id": "python-cs101",
        "exam_type": "UNIT_ASSESSMENT",
        "title": "Unit 1 Exam: Python Fundamentals & Core Data Types",
        "description": "Comprehensive unit exam covering I/O basics, primitive data types, and arithmetic operators.",
        "unit_id": "unit-1",
        "module_id": None,
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 75,
        "duration_minutes": 30,
        "attempts_allowed": 5,
        "total_questions": 19,
        "max_marks": 50,
        "question_blueprint": {"mod-1-1": 5, "mod-1-2": 5, "mod-1-3": 5},
        "coding_blueprint": {"unit-1": 4},
        "instructions": [
            "This is a comprehensive Unit 1 Assessment (15 MCQs + 4 Python Coding Problems).",
            "You have 30 minutes to complete 19 questions across Modules 1.1–1.3.",
            "You need 75% or higher to pass this assessment.",
            "You have 5 attempts maximum."
        ]
    },

    # =========================================================
    # UNIT 2: Working with Strings & Formatting
    # =========================================================
    "quiz-2-1": {
        "exam_id": "quiz-2-1",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 2.1 Quiz: String Indexing, Slicing & Operations",
        "description": "Quiz on positive/negative indexing, string slicing, concatenation, and reversing.",
        "unit_id": "unit-2",
        "module_id": "mod-2-1",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-2-1": 5},
        "instructions": [
            "This is a 5-question module quiz on String Indexing & Slicing.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "quiz-2-2": {
        "exam_id": "quiz-2-2",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 2.2 Quiz: Built-in String Methods",
        "description": "Quiz on string transformation, searching, splitting, joining, and validation methods.",
        "unit_id": "unit-2",
        "module_id": "mod-2-2",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-2-2": 5},
        "instructions": [
            "This is a 5-question module quiz on Built-in String Methods.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "quiz-2-3": {
        "exam_id": "quiz-2-3",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 2.3 Quiz: String Formatting & Escape Sequences",
        "description": "Quiz on f-strings, .format(), % formatting, and escape characters.",
        "unit_id": "unit-2",
        "module_id": "mod-2-3",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-2-3": 5},
        "instructions": [
            "This is a 5-question module quiz on String Formatting & Escapes.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "unit-2-exam": {
        "exam_id": "unit-2-exam",
        "course_id": "python-cs101",
        "exam_type": "UNIT_ASSESSMENT",
        "title": "Unit 2 Exam: Working with Strings & Formatting",
        "description": "Comprehensive unit exam covering string slicing, built-in methods, and formatting.",
        "unit_id": "unit-2",
        "module_id": None,
        "required_units": ["unit-1"],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 75,
        "duration_minutes": 30,
        "attempts_allowed": 5,
        "total_questions": 19,
        "max_marks": 50,
        "question_blueprint": {"mod-2-1": 5, "mod-2-2": 5, "mod-2-3": 5},
        "coding_blueprint": {"unit-2": 4},
        "instructions": [
            "This is a comprehensive Unit 2 Assessment (15 MCQs + 4 Python Coding Problems).",
            "You have 30 minutes to complete 19 questions across Modules 2.1–2.3.",
            "You need 75% or higher to pass.",
            "You have 5 attempts maximum."
        ]
    },

    # =========================================================
    # UNIT 3: Conditionals, Logic & Iteration
    # =========================================================
    "quiz-3-1": {
        "exam_id": "quiz-3-1",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 3.1 Quiz: Relational & Logical Operators",
        "description": "Quiz on comparisons, truth tables, and, or, not, and short-circuit evaluation.",
        "unit_id": "unit-3",
        "module_id": "mod-3-1",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-3-1": 5},
        "instructions": [
            "This is a 5-question module quiz on Relational & Logical Operators.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "quiz-3-2": {
        "exam_id": "quiz-3-2",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 3.2 Quiz: Conditional Statements & Indentation",
        "description": "Quiz on if, elif, else branching, nested conditionals, and indentation rules.",
        "unit_id": "unit-3",
        "module_id": "mod-3-2",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-3-2": 5},
        "instructions": [
            "This is a 5-question module quiz on Conditional Statements.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "quiz-3-3": {
        "exam_id": "quiz-3-3",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 3.3 Quiz: While Loops, For Loops & Range",
        "description": "Quiz covering while loops, for loops, and range() sequence generation.",
        "unit_id": "unit-3",
        "module_id": "mod-3-3",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-3-3": 5},
        "instructions": [
            "This is a 5-question module quiz on Loops & Range.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "quiz-3-4": {
        "exam_id": "quiz-3-4",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 3.4 Quiz: Nested Loops & Loop Control",
        "description": "Quiz on nested loops, break, continue, pass, and loop-else behavior.",
        "unit_id": "unit-3",
        "module_id": "mod-3-4",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-3-4": 5},
        "instructions": [
            "This is a 5-question module quiz on Nested Loops & Loop Control.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "unit-3-exam": {
        "exam_id": "unit-3-exam",
        "course_id": "python-cs101",
        "exam_type": "UNIT_ASSESSMENT",
        "title": "Unit 3 Exam: Conditionals, Logic & Iteration",
        "description": "Comprehensive assessment covering Boolean logic, branching, loops, and loop control.",
        "unit_id": "unit-3",
        "module_id": None,
        "required_units": ["unit-2"],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 75,
        "duration_minutes": 35,
        "attempts_allowed": 5,
        "total_questions": 24,
        "max_marks": 60,
        "question_blueprint": {"mod-3-1": 5, "mod-3-2": 5, "mod-3-3": 5, "mod-3-4": 5},
        "coding_blueprint": {"unit-3": 4},
        "instructions": [
            "This is a comprehensive Unit 3 Assessment (20 MCQs + 4 Python Coding Problems).",
            "You have 35 minutes to complete 24 questions across Modules 3.1–3.4.",
            "You need 75% or higher to pass.",
            "You have 5 attempts maximum."
        ]
    },

    # =========================================================
    # MID-TERM EXAMINATION (Units 1–3)
    # =========================================================
    "midterm-cs101": {
        "exam_id": "midterm-cs101",
        "course_id": "python-cs101",
        "exam_type": "MIDTERM_EXAM",
        "title": "Mid-Term Examination: Python Programming (Units 1–3)",
        "description": "Comprehensive mid-term exam covering Python fundamentals, strings, conditionals, and loops.",
        "unit_id": None,
        "module_id": None,
        "required_units": ["unit-1", "unit-2", "unit-3"],
        "required_assessments": ["unit-1-exam", "unit-2-exam", "unit-3-exam"],
        "minimum_mastery": 0,
        "passing_score": 60,
        "duration_minutes": 45,
        "attempts_allowed": 1,
        "total_questions": 25,
        "max_marks": 65,
        "question_blueprint": {
            "mod-1-1": 2, "mod-1-2": 2, "mod-1-3": 2,
            "mod-2-1": 2, "mod-2-2": 2, "mod-2-3": 2,
            "mod-3-1": 2, "mod-3-2": 2, "mod-3-3": 2, "mod-3-4": 2
        },
        "coding_blueprint": {"unit-1": 2, "unit-2": 2, "unit-3": 1},
        "instructions": [
            "This is the Mid-Term Examination for CS101 Python Programming (20 MCQs + 5 Coding Problems).",
            "You have 45 minutes to complete 25 questions covering Units 1, 2, and 3.",
            "A score of 60% or higher is required to pass.",
            "You have only 1 attempt for this examination.",
            "You may navigate between questions freely and mark questions for review.",
            "Once submitted, the attempt cannot be edited."
        ]
    },

    # =========================================================
    # UNIT 4: Data Structures: Lists, Tuples, Sets & Dicts
    # =========================================================
    "quiz-4-1": {
        "exam_id": "quiz-4-1",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 4.1 Quiz: Lists & List Methods",
        "description": "Quiz on list indexing, slicing, mutability, nested lists, and comprehensions.",
        "unit_id": "unit-4",
        "module_id": "mod-4-1",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-4-1": 5},
        "instructions": [
            "This is a 5-question module quiz on Lists & List Methods.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "quiz-4-2": {
        "exam_id": "quiz-4-2",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 4.2 Quiz: Tuples: Immutability & Packing",
        "description": "Quiz on immutable tuples, single-element syntax, slicing, and unpacking.",
        "unit_id": "unit-4",
        "module_id": "mod-4-2",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-4-2": 5},
        "instructions": [
            "This is a 5-question module quiz on Tuples & Unpacking.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "quiz-4-3": {
        "exam_id": "quiz-4-3",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 4.3 Quiz: Sets: Methods, Operations & Comparisons",
        "description": "Quiz on unique sets, union, intersection, difference, and hashability.",
        "unit_id": "unit-4",
        "module_id": "mod-4-3",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-4-3": 5},
        "instructions": [
            "This is a 5-question module quiz on Sets & Set Operations.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "quiz-4-4": {
        "exam_id": "quiz-4-4",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 4.4 Quiz: Dictionaries & Dictionary Views",
        "description": "Quiz on key-value mapping, .get(), .items(), .pop(), and dictionary mutability.",
        "unit_id": "unit-4",
        "module_id": "mod-4-4",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-4-4": 5},
        "instructions": [
            "This is a 5-question module quiz on Dictionaries.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "unit-4-exam": {
        "exam_id": "unit-4-exam",
        "course_id": "python-cs101",
        "exam_type": "UNIT_ASSESSMENT",
        "title": "Unit 4 Exam: Data Structures (Lists, Tuples, Sets & Dicts)",
        "description": "Comprehensive assessment covering all core Python collections and operations.",
        "unit_id": "unit-4",
        "module_id": None,
        "required_units": ["unit-3"],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 75,
        "duration_minutes": 35,
        "attempts_allowed": 5,
        "total_questions": 24,
        "max_marks": 60,
        "question_blueprint": {"mod-4-1": 5, "mod-4-2": 5, "mod-4-3": 5, "mod-4-4": 5},
        "coding_blueprint": {"unit-4": 4},
        "instructions": [
            "This is a comprehensive Unit 4 Assessment (20 MCQs + 4 Python Coding Problems).",
            "You have 35 minutes to complete 24 questions across Modules 4.1–4.4.",
            "You need 75% or higher to pass.",
            "You have 5 attempts maximum."
        ]
    },

    # =========================================================
    # UNIT 5: Functions, Scopes & Namespaces
    # =========================================================
    "quiz-5-1": {
        "exam_id": "quiz-5-1",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 5.1 Quiz: Function Definitions & Returns",
        "description": "Quiz on defining functions with def, parameters, return values, and docstrings.",
        "unit_id": "unit-5",
        "module_id": "mod-5-1",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-5-1": 5},
        "instructions": [
            "This is a 5-question module quiz on Function Definitions & Returns.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "quiz-5-2": {
        "exam_id": "quiz-5-2",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 5.2 Quiz: Advanced Arguments (*args & **kwargs)",
        "description": "Quiz on positional, keyword, default arguments, *args, and **kwargs.",
        "unit_id": "unit-5",
        "module_id": "mod-5-2",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-5-2": 5},
        "instructions": [
            "This is a 5-question module quiz on Function Arguments.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "quiz-5-3": {
        "exam_id": "quiz-5-3",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 5.3 Quiz: Call Stack, Recursion & Mutability",
        "description": "Quiz on LIFO call stack, recursion base cases, and mutable vs immutable arguments.",
        "unit_id": "unit-5",
        "module_id": "mod-5-3",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-5-3": 5},
        "instructions": [
            "This is a 5-question module quiz on Call Stack & Recursion.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "quiz-5-4": {
        "exam_id": "quiz-5-4",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 5.4 Quiz: Scopes & Namespaces",
        "description": "Quiz on LEGB lookup order, Built-in/Global/Local namespaces, and global/nonlocal.",
        "unit_id": "unit-5",
        "module_id": "mod-5-4",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-5-4": 5},
        "instructions": [
            "This is a 5-question module quiz on Scopes & Namespaces.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "unit-5-exam": {
        "exam_id": "unit-5-exam",
        "course_id": "python-cs101",
        "exam_type": "UNIT_ASSESSMENT",
        "title": "Unit 5 Exam: Functions, Scopes & Namespaces",
        "description": "Comprehensive assessment covering functions, arguments, recursion, and LEGB scope.",
        "unit_id": "unit-5",
        "module_id": None,
        "required_units": ["unit-4"],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 75,
        "duration_minutes": 35,
        "attempts_allowed": 5,
        "total_questions": 24,
        "max_marks": 60,
        "question_blueprint": {"mod-5-1": 5, "mod-5-2": 5, "mod-5-3": 5, "mod-5-4": 5},
        "coding_blueprint": {"unit-5": 4},
        "instructions": [
            "This is a comprehensive Unit 5 Assessment (20 MCQs + 4 Python Coding Problems).",
            "You have 35 minutes to complete 24 questions across Modules 5.1–5.4.",
            "You need 75% or higher to pass.",
            "You have 5 attempts maximum."
        ]
    },

    # =========================================================
    # UNIT 6: Standard Library, OOP, Exceptions & Dates
    # =========================================================
    "quiz-6-1": {
        "exam_id": "quiz-6-1",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 6.1 Quiz: Built-in Functions & Standard Library",
        "description": "Quiz on map(), filter(), reduce(), random, and core Python built-ins.",
        "unit_id": "unit-6",
        "module_id": "mod-6-1",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-6-1": 5},
        "instructions": [
            "This is a 5-question module quiz on Built-in Functions & Standard Library.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "quiz-6-2": {
        "exam_id": "quiz-6-2",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 6.2 Quiz: OOP: Classes, Attributes & Methods",
        "description": "Quiz on __init__, self, instance vs class attributes, @classmethod, and @staticmethod.",
        "unit_id": "unit-6",
        "module_id": "mod-6-2",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-6-2": 5},
        "instructions": [
            "This is a 5-question module quiz on Classes & Methods.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "quiz-6-3": {
        "exam_id": "quiz-6-3",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 6.3 Quiz: Inheritance, Encapsulation & Composition",
        "description": "Quiz on IS-A inheritance, super(), method overriding, and HAS-A composition.",
        "unit_id": "unit-6",
        "module_id": "mod-6-3",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-6-3": 5},
        "instructions": [
            "This is a 5-question module quiz on OOP Inheritance & Composition.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "quiz-6-4": {
        "exam_id": "quiz-6-4",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 6.4 Quiz: Errors & Exception Handling",
        "description": "Quiz on syntax errors vs exceptions, raise, and try/except/else/finally blocks.",
        "unit_id": "unit-6",
        "module_id": "mod-6-4",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-6-4": 5},
        "instructions": [
            "This is a 5-question module quiz on Exception Handling.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "quiz-6-5": {
        "exam_id": "quiz-6-5",
        "course_id": "python-cs101",
        "exam_type": "MODULE_QUIZ",
        "title": "Module 6.5 Quiz: Working with Dates & Times",
        "description": "Quiz on datetime, date, time, timedelta, strftime(), and strptime().",
        "unit_id": "unit-6",
        "module_id": "mod-6-5",
        "required_units": [],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 70,
        "duration_minutes": 10,
        "attempts_allowed": 0,
        "total_questions": 5,
        "max_marks": 10,
        "question_blueprint": {"mod-6-5": 5},
        "instructions": [
            "This is a 5-question module quiz on Dates & Times.",
            "You have 10 minutes to complete the quiz.",
            "A score of 70% or higher is required to pass."
        ]
    },
    "unit-6-exam": {
        "exam_id": "unit-6-exam",
        "course_id": "python-cs101",
        "exam_type": "UNIT_ASSESSMENT",
        "title": "Unit 6 Exam: Standard Library, OOP, Exceptions & Dates",
        "description": "Comprehensive assessment covering built-ins, OOP, exception handling, and datetime.",
        "unit_id": "unit-6",
        "module_id": None,
        "required_units": ["unit-5"],
        "required_assessments": [],
        "minimum_mastery": 0,
        "passing_score": 75,
        "duration_minutes": 40,
        "attempts_allowed": 5,
        "total_questions": 29,
        "max_marks": 70,
        "question_blueprint": {"mod-6-1": 5, "mod-6-2": 5, "mod-6-3": 5, "mod-6-4": 5, "mod-6-5": 5},
        "coding_blueprint": {"unit-6": 4},
        "instructions": [
            "This is a comprehensive Unit 6 Assessment (25 MCQs + 4 Python Coding Problems).",
            "You have 40 minutes to complete 29 questions across Modules 6.1–6.5.",
            "You need 75% or higher to pass.",
            "You have 5 attempts maximum."
        ]
    },

    # =========================================================
    # PRE-FINAL ASSESSMENT (All 6 Units)
    # =========================================================
    "prefinal-cs101": {
        "exam_id": "prefinal-cs101",
        "course_id": "python-cs101",
        "exam_type": "PRE_FINAL_EXAM",
        "title": "Pre-Final Assessment: Python Programming (CS101)",
        "description": "Preparatory assessment before the Final Examination. Covers all 6 units.",
        "unit_id": None,
        "module_id": None,
        "required_units": ["unit-1", "unit-2", "unit-3", "unit-4", "unit-5", "unit-6"],
        "required_assessments": ["midterm-cs101"],
        "minimum_mastery": 0,
        "passing_score": 65,
        "duration_minutes": 35,
        "attempts_allowed": 2,
        "total_questions": 23,
        "max_marks": 61,
        "question_blueprint": {
            "mod-1-2": 2, "mod-1-3": 1,
            "mod-2-1": 2, "mod-2-2": 1,
            "mod-3-2": 2, "mod-3-4": 1,
            "mod-4-1": 2, "mod-4-4": 1,
            "mod-5-1": 2, "mod-5-4": 1,
            "mod-6-2": 2, "mod-6-4": 1
        },
        "coding_blueprint": {"unit-1": 1, "unit-2": 1, "unit-3": 1, "unit-4": 1, "unit-6": 1},
        "instructions": [
            "This is the Pre-Final Assessment for CS101 Python Programming (18 MCQs + 5 Coding Problems).",
            "You have 35 minutes to complete 23 questions spanning all 6 units.",
            "A score of 65% or higher is required to pass.",
            "You have 2 attempts for this assessment.",
            "Passing this assessment unlocks the Final Examination."
        ]
    },

    # =========================================================
    # FINAL EXAMINATION (All 6 Units, All 23 Modules)
    # =========================================================
    "final-cs101": {
        "exam_id": "final-cs101",
        "course_id": "python-cs101",
        "exam_type": "FINAL_EXAMINATION",
        "title": "Final Examination: Python Programming (CS101)",
        "description": "Comprehensive final examination covering the entire 6-unit CS101 Python Programming course.",
        "unit_id": None,
        "module_id": None,
        "required_units": ["unit-1", "unit-2", "unit-3", "unit-4", "unit-5", "unit-6"],
        "required_assessments": ["midterm-cs101", "prefinal-cs101"],
        "minimum_mastery": 0,
        "passing_score": 50,
        "duration_minutes": 60,
        "attempts_allowed": 1,
        "total_questions": 31,
        "max_marks": 80,
        "question_blueprint": {
            "mod-1-1": 1, "mod-1-2": 1, "mod-1-3": 1,
            "mod-2-1": 1, "mod-2-2": 1, "mod-2-3": 1,
            "mod-3-1": 1, "mod-3-2": 1, "mod-3-3": 1, "mod-3-4": 1,
            "mod-4-1": 1, "mod-4-2": 1, "mod-4-3": 1, "mod-4-4": 1,
            "mod-5-1": 1, "mod-5-2": 1, "mod-5-3": 1, "mod-5-4": 1,
            "mod-6-1": 2, "mod-6-2": 2, "mod-6-3": 1, "mod-6-4": 1, "mod-6-5": 1
        },
        "coding_blueprint": {"unit-1": 1, "unit-2": 1, "unit-3": 1, "unit-4": 1, "unit-5": 1, "unit-6": 1},
        "instructions": [
            "This is the FINAL EXAMINATION for CS101 Python Programming (25 MCQs + 6 Coding Problems).",
            "You have 60 minutes to complete 31 questions covering ALL 6 units.",
            "A score of 50% or higher is required to pass.",
            "You have only 1 attempt for this examination.",
            "You may navigate between questions freely and mark questions for review.",
            "Submit before the timer expires. Passing this examination completes the course."
        ]
    },
}

# Ordered list for Exam Portal & Learning Path display
EXAM_ORDER = [
    "quiz-1-1", "quiz-1-2", "quiz-1-3", "unit-1-exam",
    "quiz-2-1", "quiz-2-2", "quiz-2-3", "unit-2-exam",
    "quiz-3-1", "quiz-3-2", "quiz-3-3", "quiz-3-4", "unit-3-exam",
    "midterm-cs101",
    "quiz-4-1", "quiz-4-2", "quiz-4-3", "quiz-4-4", "unit-4-exam",
    "quiz-5-1", "quiz-5-2", "quiz-5-3", "quiz-5-4", "unit-5-exam",
    "quiz-6-1", "quiz-6-2", "quiz-6-3", "quiz-6-4", "quiz-6-5", "unit-6-exam",
    "prefinal-cs101",
    "final-cs101",
]
