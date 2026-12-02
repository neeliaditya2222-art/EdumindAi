# =============================================================
# EduMind AI — Python Coding Questions Bank
# =============================================================
# Function-based Python coding problems across all 6 CS101 units.
# Used in Unit Exams, Mid-Term, Pre-Final, and Final Examinations.
# =============================================================

CODING_QUESTIONS = [
    # =========================================================
    # UNIT 1: Python Fundamentals & Core Data Types
    # =========================================================
    {
        "id": "code-1-1",
        "unit_id": "unit-1",
        "module_id": "mod-1-2",
        "topic": "Type Conversion & Arithmetic",
        "difficulty": "EASY",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `calculate_total(price_str, quantity)` that takes a string `price_str` "
            "(representing a decimal price, e.g. `'12.50'`) and an integer `quantity`, converts `price_str` "
            "to a float, and returns the total cost rounded to 2 decimal places.\n\n"
            "Example:\n"
            "  calculate_total('12.50', 3) -> 37.5\n"
            "  calculate_total('4.99', 2) -> 9.98"
        ),
        "starter_code": "def calculate_total(price_str, quantity):\n    # Convert price_str to float and return rounded total\n    pass\n",
        "sample_tests": [
            {"call": "calculate_total('12.50', 3)", "expected": 37.5},
            {"call": "calculate_total('4.99', 2)", "expected": 9.98},
        ],
        "test_cases": [
            {"call": "calculate_total('12.50', 3)", "expected": 37.5},
            {"call": "calculate_total('4.99', 2)", "expected": 9.98},
            {"call": "calculate_total('0.00', 5)", "expected": 0.0},
            {"call": "calculate_total('19.95', 4)", "expected": 79.8},
        ],
        "explanation": "Use float(price_str) * quantity and wrap with round(..., 2) to avoid floating-point precision artifacts."
    },
    {
        "id": "code-1-2",
        "unit_id": "unit-1",
        "module_id": "mod-1-3",
        "topic": "Floor Division & Modulo",
        "difficulty": "EASY",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `split_minutes(total_minutes)` that converts a non-negative integer `total_minutes` "
            "into a tuple `(hours, remaining_minutes)` using floor division (`//`) and modulo (`%`).\n\n"
            "Example:\n"
            "  split_minutes(135) -> (2, 15)\n"
            "  split_minutes(45) -> (0, 45)"
        ),
        "starter_code": "def split_minutes(total_minutes):\n    # Return (hours, remaining_minutes)\n    pass\n",
        "sample_tests": [
            {"call": "split_minutes(135)", "expected": (2, 15)},
            {"call": "split_minutes(45)", "expected": (0, 45)},
        ],
        "test_cases": [
            {"call": "split_minutes(135)", "expected": (2, 15)},
            {"call": "split_minutes(45)", "expected": (0, 45)},
            {"call": "split_minutes(120)", "expected": (2, 0)},
            {"call": "split_minutes(0)", "expected": (0, 0)},
        ],
        "explanation": "hours = total_minutes // 60 and remaining_minutes = total_minutes % 60; return (hours, remaining_minutes)."
    },

    # =========================================================
    # UNIT 2: Working with Strings & Formatting
    # =========================================================
    {
        "id": "code-2-1",
        "unit_id": "unit-2",
        "module_id": "mod-2-1",
        "topic": "String Indexing, Slicing & Reversing",
        "difficulty": "EASY",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `is_palindrome(text)` that returns `True` if `text` reads the same forwards "
            "and backwards (ignoring case and leading/trailing spaces), and `False` otherwise.\n\n"
            "Example:\n"
            "  is_palindrome('Madam') -> True\n"
            "  is_palindrome('Python') -> False"
        ),
        "starter_code": "def is_palindrome(text):\n    # Clean text and check if it equals its reverse\n    pass\n",
        "sample_tests": [
            {"call": "is_palindrome('Madam')", "expected": True},
            {"call": "is_palindrome('Python')", "expected": False},
        ],
        "test_cases": [
            {"call": "is_palindrome('Madam')", "expected": True},
            {"call": "is_palindrome('Python')", "expected": False},
            {"call": "is_palindrome('  RaceCar ')", "expected": True},
            {"call": "is_palindrome('a')", "expected": True},
        ],
        "explanation": "Normalize with cleaned = text.strip().lower(), then return cleaned == cleaned[::-1]."
    },
    {
        "id": "code-2-2",
        "unit_id": "unit-2",
        "module_id": "mod-2-3",
        "topic": "String Methods & Formatting",
        "difficulty": "MEDIUM",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `format_badge(name, role)` that strips whitespace from `name` and `role`, "
            "converts `name` to Title Case and `role` to UPPERCASE, and returns an f-string in the format:\n"
            "`'<Name> [<ROLE>]'`\n\n"
            "Example:\n"
            "  format_badge('  alex smith ', 'student') -> 'Alex Smith [STUDENT]'"
        ),
        "starter_code": "def format_badge(name, role):\n    # Return formatted badge string\n    pass\n",
        "sample_tests": [
            {"call": "format_badge('  alex smith ', 'student')", "expected": "Alex Smith [STUDENT]"},
            {"call": "format_badge('priya', 'ta')", "expected": "Priya [TA]"},
        ],
        "test_cases": [
            {"call": "format_badge('  alex smith ', 'student')", "expected": "Alex Smith [STUDENT]"},
            {"call": "format_badge('priya', 'ta')", "expected": "Priya [TA]"},
            {"call": "format_badge('JOHN DOE', 'instructor ')", "expected": "John Doe [INSTRUCTOR]"},
        ],
        "explanation": "Use f\"{name.strip().title()} [{role.strip().upper()}]\"."
    },

    # =========================================================
    # UNIT 3: Conditionals, Logic & Iteration
    # =========================================================
    {
        "id": "code-3-1",
        "unit_id": "unit-3",
        "module_id": "mod-3-2",
        "topic": "Conditionals & Grade Classification",
        "difficulty": "EASY",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `classify_grade(score)` that returns:\n"
            "- `'A'` for score >= 90\n"
            "- `'B'` for 80 <= score < 90\n"
            "- `'C'` for 70 <= score < 80\n"
            "- `'D'` for 60 <= score < 70\n"
            "- `'F'` for score < 60\n\n"
            "Example:\n"
            "  classify_grade(85) -> 'B'"
        ),
        "starter_code": "def classify_grade(score):\n    # Return letter grade using if/elif/else\n    pass\n",
        "sample_tests": [
            {"call": "classify_grade(92)", "expected": "A"},
            {"call": "classify_grade(75)", "expected": "C"},
        ],
        "test_cases": [
            {"call": "classify_grade(92)", "expected": "A"},
            {"call": "classify_grade(80)", "expected": "B"},
            {"call": "classify_grade(75)", "expected": "C"},
            {"call": "classify_grade(65)", "expected": "D"},
            {"call": "classify_grade(42)", "expected": "F"},
        ],
        "explanation": "Check thresholds in descending order using if/elif/else: >= 90, >= 80, >= 70, >= 60, else 'F'."
    },
    {
        "id": "code-3-2",
        "unit_id": "unit-3",
        "module_id": "mod-3-3",
        "topic": "Loops & Accumulation",
        "difficulty": "MEDIUM",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `sum_even_up_to(n)` that uses a loop to calculate and return the sum of all "
            "even integers from 1 up to `n` (inclusive). If `n < 2`, return `0`.\n\n"
            "Example:\n"
            "  sum_even_up_to(6) -> 12  (2 + 4 + 6)\n"
            "  sum_even_up_to(5) -> 6   (2 + 4)"
        ),
        "starter_code": "def sum_even_up_to(n):\n    # Sum even numbers from 1 to n\n    pass\n",
        "sample_tests": [
            {"call": "sum_even_up_to(6)", "expected": 12},
            {"call": "sum_even_up_to(5)", "expected": 6},
        ],
        "test_cases": [
            {"call": "sum_even_up_to(6)", "expected": 12},
            {"call": "sum_even_up_to(5)", "expected": 6},
            {"call": "sum_even_up_to(1)", "expected": 0},
            {"call": "sum_even_up_to(10)", "expected": 30},
        ],
        "explanation": "Iterate with range(2, n + 1, 2) and accumulate total, or filter with i % 2 == 0."
    },

    # =========================================================
    # UNIT 4: Data Structures: Lists, Tuples, Sets & Dicts
    # =========================================================
    {
        "id": "code-4-1",
        "unit_id": "unit-4",
        "module_id": "mod-4-1",
        "topic": "Lists & Unique Filtering",
        "difficulty": "MEDIUM",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `unique_sorted(nums)` that takes a list of integers `nums`, removes duplicates, "
            "and returns a new list sorted in ascending order.\n\n"
            "Example:\n"
            "  unique_sorted([4, 2, 4, 1, 2]) -> [1, 2, 4]"
        ),
        "starter_code": "def unique_sorted(nums):\n    # Return sorted list of unique numbers\n    pass\n",
        "sample_tests": [
            {"call": "unique_sorted([4, 2, 4, 1, 2])", "expected": [1, 2, 4]},
            {"call": "unique_sorted([])", "expected": []},
        ],
        "test_cases": [
            {"call": "unique_sorted([4, 2, 4, 1, 2])", "expected": [1, 2, 4]},
            {"call": "unique_sorted([])", "expected": []},
            {"call": "unique_sorted([5, 5, 5])", "expected": [5]},
            {"call": "unique_sorted([-1, 3, 0, -1])", "expected": [-1, 0, 3]},
        ],
        "explanation": "Convert to a set to remove duplicates and sort: return sorted(set(nums))."
    },
    {
        "id": "code-4-2",
        "unit_id": "unit-4",
        "module_id": "mod-4-4",
        "topic": "Dictionaries & Frequency Counting",
        "difficulty": "MEDIUM",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `word_frequency(words)` that takes a list of strings `words` and returns "
            "a dictionary mapping each word (lowercased) to how many times it appears.\n\n"
            "Example:\n"
            "  word_frequency(['Py', 'py', 'AI']) -> {'py': 2, 'ai': 1}"
        ),
        "starter_code": "def word_frequency(words):\n    # Count lowercase word occurrences\n    pass\n",
        "sample_tests": [
            {"call": "word_frequency(['Py', 'py', 'AI'])", "expected": {"py": 2, "ai": 1}},
            {"call": "word_frequency([])", "expected": {}},
        ],
        "test_cases": [
            {"call": "word_frequency(['Py', 'py', 'AI'])", "expected": {"py": 2, "ai": 1}},
            {"call": "word_frequency([])", "expected": {}},
            {"call": "word_frequency(['a', 'b', 'a', 'c', 'b'])", "expected": {"a": 2, "b": 2, "c": 1}},
        ],
        "explanation": "Loop over words, normalize w = w.lower(), and update counts[w] = counts.get(w, 0) + 1."
    },

    # =========================================================
    # UNIT 5: Functions, Scopes & Namespaces
    # =========================================================
    {
        "id": "code-5-1",
        "unit_id": "unit-5",
        "module_id": "mod-5-2",
        "topic": "Functions with *args",
        "difficulty": "MEDIUM",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `average_score(*scores)` that accepts any number of numeric positional arguments "
            "and returns their arithmetic mean rounded to 2 decimal places. If no scores are passed, return `0`.\n\n"
            "Example:\n"
            "  average_score(80, 90, 100) -> 90.0\n"
            "  average_score() -> 0"
        ),
        "starter_code": "def average_score(*scores):\n    # Compute average of *scores\n    pass\n",
        "sample_tests": [
            {"call": "average_score(80, 90, 100)", "expected": 90.0},
            {"call": "average_score()", "expected": 0},
        ],
        "test_cases": [
            {"call": "average_score(80, 90, 100)", "expected": 90.0},
            {"call": "average_score()", "expected": 0},
            {"call": "average_score(10, 20, 35)", "expected": 21.67},
            {"call": "average_score(100)", "expected": 100.0},
        ],
        "explanation": "Check if not scores: return 0; otherwise return round(sum(scores) / len(scores), 2)."
    },
    {
        "id": "code-5-2",
        "unit_id": "unit-5",
        "module_id": "mod-5-3",
        "topic": "Recursion",
        "difficulty": "MEDIUM",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a recursive function `factorial(n)` that returns `n!` for a non-negative integer `n` "
            "(where `0! == 1`).\n\n"
            "Example:\n"
            "  factorial(5) -> 120\n"
            "  factorial(0) -> 1"
        ),
        "starter_code": "def factorial(n):\n    # Implement factorial recursively\n    pass\n",
        "sample_tests": [
            {"call": "factorial(5)", "expected": 120},
            {"call": "factorial(0)", "expected": 1},
        ],
        "test_cases": [
            {"call": "factorial(5)", "expected": 120},
            {"call": "factorial(0)", "expected": 1},
            {"call": "factorial(1)", "expected": 1},
            {"call": "factorial(6)", "expected": 720},
        ],
        "explanation": "Base case: if n <= 1: return 1. Recursive step: return n * factorial(n - 1)."
    },

    # =========================================================
    # UNIT 6: Standard Library, OOP, Exceptions & Dates
    # =========================================================
    {
        "id": "code-6-1",
        "unit_id": "unit-6",
        "module_id": "mod-6-2",
        "topic": "OOP: Classes & Methods",
        "difficulty": "MEDIUM",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Define a class `Rectangle` with an `__init__(self, width, height)` method that stores "
            "`self.width` and `self.height`, plus two methods:\n"
            "- `area(self)` returning `width * height`\n"
            "- `perimeter(self)` returning `2 * (width + height)`\n\n"
            "Example:\n"
            "  r = Rectangle(4, 5)\n"
            "  r.area() -> 20, r.perimeter() -> 18"
        ),
        "starter_code": "class Rectangle:\n    def __init__(self, width, height):\n        pass\n\n    def area(self):\n        pass\n\n    def perimeter(self):\n        pass\n",
        "sample_tests": [
            {"call": "(Rectangle(4, 5).area(), Rectangle(4, 5).perimeter())", "expected": (20, 18)},
            {"call": "Rectangle(3, 3).area()", "expected": 9},
        ],
        "test_cases": [
            {"call": "(Rectangle(4, 5).area(), Rectangle(4, 5).perimeter())", "expected": (20, 18)},
            {"call": "Rectangle(3, 3).area()", "expected": 9},
            {"call": "Rectangle(10, 2).perimeter()", "expected": 24},
        ],
        "explanation": "Assign self.width = width and self.height = height in __init__, then return width * height and 2 * (width + height)."
    },
    {
        "id": "code-6-2",
        "unit_id": "unit-6",
        "module_id": "mod-6-4",
        "topic": "Exception Handling",
        "difficulty": "MEDIUM",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `safe_divide(a, b)` that returns `a / b` rounded to 2 decimal places. "
            "If `b` is zero (`ZeroDivisionError`), or if invalid types are passed (`TypeError`), "
            "return `None` instead of crashing.\n\n"
            "Example:\n"
            "  safe_divide(10, 2) -> 5.0\n"
            "  safe_divide(10, 0) -> None"
        ),
        "starter_code": "def safe_divide(a, b):\n    # Use try / except to handle division errors\n    pass\n",
        "sample_tests": [
            {"call": "safe_divide(10, 2)", "expected": 5.0},
            {"call": "safe_divide(10, 0)", "expected": None},
        ],
        "test_cases": [
            {"call": "safe_divide(10, 2)", "expected": 5.0},
            {"call": "safe_divide(10, 0)", "expected": None},
            {"call": "safe_divide('10', 2)", "expected": None},
            {"call": "safe_divide(7, 3)", "expected": 2.33},
        ],
        "explanation": "Wrap return round(a / b, 2) in try: and catch except (ZeroDivisionError, TypeError): return None."
    },

    # =========================================================
    # ADDITIONAL CODING QUESTIONS (2 MORE PER UNIT)
    # =========================================================
    # Unit 1 Extra
    {
        "id": "code-1-3",
        "unit_id": "unit-1",
        "module_id": "mod-1-2",
        "topic": "Boolean & Type Checking",
        "difficulty": "EASY",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `is_positive_even(n)` that takes an integer `n` and returns `True` "
            "if `n` is both strictly positive (`n > 0`) and even (`n % 2 == 0`), otherwise `False`.\n\n"
            "Example:\n"
            "  is_positive_even(8) -> True\n"
            "  is_positive_even(-4) -> False"
        ),
        "starter_code": "def is_positive_even(n):\n    # Return True if n > 0 and n is even\n    pass\n",
        "sample_tests": [
            {"call": "is_positive_even(8)", "expected": True},
            {"call": "is_positive_even(-4)", "expected": False},
        ],
        "test_cases": [
            {"call": "is_positive_even(8)", "expected": True},
            {"call": "is_positive_even(-4)", "expected": False},
            {"call": "is_positive_even(0)", "expected": False},
            {"call": "is_positive_even(7)", "expected": False},
        ],
        "explanation": "Return n > 0 and n % 2 == 0."
    },
    {
        "id": "code-1-4",
        "unit_id": "unit-1",
        "module_id": "mod-1-3",
        "topic": "Arithmetic & Temperature Conversion",
        "difficulty": "EASY",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `celsius_to_fahrenheit(c)` that converts Celsius `c` to Fahrenheit "
            "using the formula `(c * 9 / 5) + 32` and returns the result rounded to 1 decimal place.\n\n"
            "Example:\n"
            "  celsius_to_fahrenheit(0) -> 32.0\n"
            "  celsius_to_fahrenheit(37) -> 98.6"
        ),
        "starter_code": "def celsius_to_fahrenheit(c):\n    # Convert Celsius to Fahrenheit rounded to 1 decimal\n    pass\n",
        "sample_tests": [
            {"call": "celsius_to_fahrenheit(0)", "expected": 32.0},
            {"call": "celsius_to_fahrenheit(37)", "expected": 98.6},
        ],
        "test_cases": [
            {"call": "celsius_to_fahrenheit(0)", "expected": 32.0},
            {"call": "celsius_to_fahrenheit(37)", "expected": 98.6},
            {"call": "celsius_to_fahrenheit(100)", "expected": 212.0},
            {"call": "celsius_to_fahrenheit(-40)", "expected": -40.0},
        ],
        "explanation": "Return round((c * 9 / 5) + 32, 1)."
    },

    # Unit 2 Extra
    {
        "id": "code-2-3",
        "unit_id": "unit-2",
        "module_id": "mod-2-2",
        "topic": "String Search & Counting",
        "difficulty": "EASY",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `count_vowels(text)` that returns the total number of vowels "
            "(`a, e, i, o, u`, case-insensitive) in the string `text`.\n\n"
            "Example:\n"
            "  count_vowels('EduMind AI') -> 5\n"
            "  count_vowels('sky') -> 0"
        ),
        "starter_code": "def count_vowels(text):\n    # Count vowels (a, e, i, o, u) case-insensitively\n    pass\n",
        "sample_tests": [
            {"call": "count_vowels('EduMind AI')", "expected": 5},
            {"call": "count_vowels('sky')", "expected": 0},
        ],
        "test_cases": [
            {"call": "count_vowels('EduMind AI')", "expected": 5},
            {"call": "count_vowels('sky')", "expected": 0},
            {"call": "count_vowels('AEIOU')", "expected": 5},
            {"call": "count_vowels('Python')", "expected": 1},
        ],
        "explanation": "Return sum(1 for ch in text.lower() if ch in 'aeiou')."
    },
    {
        "id": "code-2-4",
        "unit_id": "unit-2",
        "module_id": "mod-2-2",
        "topic": "String Splitting & Joining",
        "difficulty": "MEDIUM",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `slugify(title)` that strips leading/trailing spaces, converts `title` "
            "to lowercase, and replaces spaces between words with hyphens (`'-'`). Multiple spaces "
            "between words should collapse into a single hyphen.\n\n"
            "Example:\n"
            "  slugify('  Python   Basics 101 ') -> 'python-basics-101'"
        ),
        "starter_code": "def slugify(title):\n    # Split words and join with '-'\n    pass\n",
        "sample_tests": [
            {"call": "slugify('  Python   Basics 101 ')", "expected": "python-basics-101"},
            {"call": "slugify('Hello World')", "expected": "hello-world"},
        ],
        "test_cases": [
            {"call": "slugify('  Python   Basics 101 ')", "expected": "python-basics-101"},
            {"call": "slugify('Hello World')", "expected": "hello-world"},
            {"call": "slugify('CS101')", "expected": "cs101"},
        ],
        "explanation": "Use '-'.join(title.lower().split()) which handles stripping and multiple spaces."
    },

    # Unit 3 Extra
    {
        "id": "code-3-3",
        "unit_id": "unit-3",
        "module_id": "mod-3-1",
        "topic": "Relational & Logical Operators",
        "difficulty": "EASY",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `is_leap_year(year)` that returns `True` if `year` is a leap year "
            "(divisible by 4 and not by 100, OR divisible by 400), and `False` otherwise.\n\n"
            "Example:\n"
            "  is_leap_year(2024) -> True\n"
            "  is_leap_year(1900) -> False"
        ),
        "starter_code": "def is_leap_year(year):\n    # Return True if leap year, else False\n    pass\n",
        "sample_tests": [
            {"call": "is_leap_year(2024)", "expected": True},
            {"call": "is_leap_year(1900)", "expected": False},
        ],
        "test_cases": [
            {"call": "is_leap_year(2024)", "expected": True},
            {"call": "is_leap_year(1900)", "expected": False},
            {"call": "is_leap_year(2000)", "expected": True},
            {"call": "is_leap_year(2023)", "expected": False},
        ],
        "explanation": "Return (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)."
    },
    {
        "id": "code-3-4",
        "unit_id": "unit-3",
        "module_id": "mod-3-4",
        "topic": "Loop Control (break / continue)",
        "difficulty": "MEDIUM",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `first_divisible(nums, divisor)` that loops through `nums` and returns "
            "the first number divisible by `divisor`. If no number is divisible, return `None`.\n\n"
            "Example:\n"
            "  first_divisible([3, 7, 10, 15], 5) -> 10\n"
            "  first_divisible([1, 2, 3], 5) -> None"
        ),
        "starter_code": "def first_divisible(nums, divisor):\n    # Find first item in nums divisible by divisor\n    pass\n",
        "sample_tests": [
            {"call": "first_divisible([3, 7, 10, 15], 5)", "expected": 10},
            {"call": "first_divisible([1, 2, 3], 5)", "expected": None},
        ],
        "test_cases": [
            {"call": "first_divisible([3, 7, 10, 15], 5)", "expected": 10},
            {"call": "first_divisible([1, 2, 3], 5)", "expected": None},
            {"call": "first_divisible([], 2)", "expected": None},
            {"call": "first_divisible([9, 12, 18], 3)", "expected": 9},
        ],
        "explanation": "Iterate over n in nums; if n % divisor == 0: return n. After the loop, return None."
    },

    # Unit 4 Extra
    {
        "id": "code-4-3",
        "unit_id": "unit-4",
        "module_id": "mod-4-2",
        "topic": "Tuples & Unpacking",
        "difficulty": "EASY",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `min_max_pair(nums)` that takes a non-empty list of numbers `nums` "
            "and returns a tuple `(minimum, maximum)`.\n\n"
            "Example:\n"
            "  min_max_pair([5, 1, 9, 3]) -> (1, 9)"
        ),
        "starter_code": "def min_max_pair(nums):\n    # Return (min, max) tuple\n    pass\n",
        "sample_tests": [
            {"call": "min_max_pair([5, 1, 9, 3])", "expected": (1, 9)},
            {"call": "min_max_pair([7])", "expected": (7, 7)},
        ],
        "test_cases": [
            {"call": "min_max_pair([5, 1, 9, 3])", "expected": (1, 9)},
            {"call": "min_max_pair([7])", "expected": (7, 7)},
            {"call": "min_max_pair([-10, 0, 10])", "expected": (-10, 10)},
        ],
        "explanation": "Return (min(nums), max(nums))."
    },
    {
        "id": "code-4-4",
        "unit_id": "unit-4",
        "module_id": "mod-4-3",
        "topic": "Sets & Intersection",
        "difficulty": "MEDIUM",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `common_elements(list_a, list_b)` that returns a sorted list of unique "
            "elements that appear in BOTH `list_a` and `list_b`.\n\n"
            "Example:\n"
            "  common_elements([1, 2, 2, 3], [2, 3, 4]) -> [2, 3]"
        ),
        "starter_code": "def common_elements(list_a, list_b):\n    # Use set intersection and sort the result\n    pass\n",
        "sample_tests": [
            {"call": "common_elements([1, 2, 2, 3], [2, 3, 4])", "expected": [2, 3]},
            {"call": "common_elements([1, 2], [3, 4])", "expected": []},
        ],
        "test_cases": [
            {"call": "common_elements([1, 2, 2, 3], [2, 3, 4])", "expected": [2, 3]},
            {"call": "common_elements([1, 2], [3, 4])", "expected": []},
            {"call": "common_elements(['a', 'b'], ['b', 'a', 'c'])", "expected": ["a", "b"]},
        ],
        "explanation": "Return sorted(set(list_a) & set(list_b))."
    },

    # Unit 5 Extra
    {
        "id": "code-5-3",
        "unit_id": "unit-5",
        "module_id": "mod-5-1",
        "topic": "Functions & Default Arguments",
        "difficulty": "EASY",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `power(base, exp=2)` that returns `base` raised to `exp`, "
            "defaulting `exp` to `2` when not provided.\n\n"
            "Example:\n"
            "  power(5) -> 25\n"
            "  power(2, 4) -> 16"
        ),
        "starter_code": "def power(base, exp=2):\n    # Return base raised to exp\n    pass\n",
        "sample_tests": [
            {"call": "power(5)", "expected": 25},
            {"call": "power(2, 4)", "expected": 16},
        ],
        "test_cases": [
            {"call": "power(5)", "expected": 25},
            {"call": "power(2, 4)", "expected": 16},
            {"call": "power(3, 0)", "expected": 1},
            {"call": "power(10)", "expected": 100},
        ],
        "explanation": "Return base ** exp."
    },
    {
        "id": "code-5-4",
        "unit_id": "unit-5",
        "module_id": "mod-5-3",
        "topic": "Recursion & Strings",
        "difficulty": "MEDIUM",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `fibonacci(n)` that returns the `n`-th Fibonacci number (0-indexed), "
            "where `fibonacci(0) == 0`, `fibonacci(1) == 1`, and `fibonacci(n) == fibonacci(n-1) + fibonacci(n-2)`.\n\n"
            "Example:\n"
            "  fibonacci(6) -> 8"
        ),
        "starter_code": "def fibonacci(n):\n    # Return the n-th Fibonacci number\n    pass\n",
        "sample_tests": [
            {"call": "fibonacci(0)", "expected": 0},
            {"call": "fibonacci(6)", "expected": 8},
        ],
        "test_cases": [
            {"call": "fibonacci(0)", "expected": 0},
            {"call": "fibonacci(1)", "expected": 1},
            {"call": "fibonacci(6)", "expected": 8},
            {"call": "fibonacci(7)", "expected": 13},
        ],
        "explanation": "Base cases: if n <= 0: return 0; if n == 1: return 1. Otherwise return fibonacci(n - 1) + fibonacci(n - 2)."
    },

    # Unit 6 Extra
    {
        "id": "code-6-3",
        "unit_id": "unit-6",
        "module_id": "mod-6-1",
        "topic": "Built-in Functions (map & filter)",
        "difficulty": "MEDIUM",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Write a function `square_positives(nums)` that filters `nums` to keep only strictly positive "
            "numbers (`> 0`) and returns a list of their squares.\n\n"
            "Example:\n"
            "  square_positives([-2, 0, 3, 4]) -> [9, 16]"
        ),
        "starter_code": "def square_positives(nums):\n    # Return list of squares of positive numbers\n    pass\n",
        "sample_tests": [
            {"call": "square_positives([-2, 0, 3, 4])", "expected": [9, 16]},
            {"call": "square_positives([-1, -5])", "expected": []},
        ],
        "test_cases": [
            {"call": "square_positives([-2, 0, 3, 4])", "expected": [9, 16]},
            {"call": "square_positives([-1, -5])", "expected": []},
            {"call": "square_positives([1, 2, 5])", "expected": [1, 4, 25]},
        ],
        "explanation": "Use list(map(lambda x: x ** 2, filter(lambda x: x > 0, nums))) or [x ** 2 for x in nums if x > 0]."
    },
    {
        "id": "code-6-4",
        "unit_id": "unit-6",
        "module_id": "mod-6-3",
        "topic": "OOP: Inheritance & Method Overriding",
        "difficulty": "MEDIUM",
        "question_type": "CODING",
        "marks": 5,
        "question_text": (
            "Define a base class `Animal` with a method `speak(self)` returning `'...'`, and a subclass "
            "`Dog(Animal)` that overrides `speak(self)` to return `'Woof!'`.\n\n"
            "Example:\n"
            "  Animal().speak() -> '...'\n"
            "  Dog().speak() -> 'Woof!'"
        ),
        "starter_code": "class Animal:\n    def speak(self):\n        pass\n\nclass Dog(Animal):\n    def speak(self):\n        pass\n",
        "sample_tests": [
            {"call": "(Animal().speak(), Dog().speak())", "expected": ("...", "Woof!")},
            {"call": "isinstance(Dog(), Animal)", "expected": True},
        ],
        "test_cases": [
            {"call": "(Animal().speak(), Dog().speak())", "expected": ("...", "Woof!")},
            {"call": "isinstance(Dog(), Animal)", "expected": True},
        ],
        "explanation": "Animal.speak returns '...' and Dog inherits from Animal and overrides speak to return 'Woof!'."
    },
]
