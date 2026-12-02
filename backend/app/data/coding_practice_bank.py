# =============================================================
# EduMind AI — Coding Practice Question Bank (103 Problems)
# =============================================================
# Covers all 23 CS101 modules/topics with 3 coding problems each.
# Topic/module metadata is kept internal and stripped from API responses
# so students practice purely from the problem statement.
# =============================================================

CODING_PRACTICE_BANK = [
    # --- mod-1-1: Introduction, Environment & Standard I/O ---
    {
        "id": "prac-1-1-1", "module_id": "mod-1-1", "difficulty": "EASY",
        "question_text": "Write a function `greet_user(name)` that takes a string `name` and returns `'Hello, <name>! Welcome to Python.'`.\n\nExample:\n  greet_user('Alex') -> 'Hello, Alex! Welcome to Python.'",
        "starter_code": "def greet_user(name):\n    pass\n",
        "sample_tests": [{"call": "greet_user('Alex')", "expected": "Hello, Alex! Welcome to Python."}],
        "test_cases": [
            {"call": "greet_user('Alex')", "expected": "Hello, Alex! Welcome to Python."},
            {"call": "greet_user('Priya')", "expected": "Hello, Priya! Welcome to Python."},
        ],
        "explanation": "Use an f-string: return f'Hello, {name}! Welcome to Python.'."
    },
    {
        "id": "prac-1-1-2", "module_id": "mod-1-1", "difficulty": "EASY",
        "question_text": "Write a function `parse_and_add(a_str, b_str)` that takes two numeric strings `a_str` and `b_str`, converts both to integers, and returns their sum.\n\nExample:\n  parse_and_add('12', '8') -> 20",
        "starter_code": "def parse_and_add(a_str, b_str):\n    pass\n",
        "sample_tests": [{"call": "parse_and_add('12', '8')", "expected": 20}],
        "test_cases": [
            {"call": "parse_and_add('12', '8')", "expected": 20},
            {"call": "parse_and_add('-5', '15')", "expected": 10},
            {"call": "parse_and_add('0', '0')", "expected": 0},
        ],
        "explanation": "Convert both strings using int(): return int(a_str) + int(b_str)."
    },
    {
        "id": "prac-1-1-3", "module_id": "mod-1-1", "difficulty": "EASY",
        "question_text": "Write a function `format_profile(name, age)` that returns a string `'Name: <name> | Age: <age>'`.\n\nExample:\n  format_profile('Sam', 21) -> 'Name: Sam | Age: 21'",
        "starter_code": "def format_profile(name, age):\n    pass\n",
        "sample_tests": [{"call": "format_profile('Sam', 21)", "expected": "Name: Sam | Age: 21"}],
        "test_cases": [
            {"call": "format_profile('Sam', 21)", "expected": "Name: Sam | Age: 21"},
            {"call": "format_profile('Maya', 19)", "expected": "Name: Maya | Age: 19"},
        ],
        "explanation": "Return f'Name: {name} | Age: {age}'."
    },

    # --- mod-1-2: Core Primitive Data Types ---
    {
        "id": "prac-1-2-1", "module_id": "mod-1-2", "difficulty": "EASY",
        "question_text": "Write a function `type_name(value)` that returns the Python type name of `value` as a string (e.g. `'int'`, `'str'`, `'float'`, `'bool'`).\n\nExample:\n  type_name(42) -> 'int'\n  type_name('hi') -> 'str'",
        "starter_code": "def type_name(value):\n    pass\n",
        "sample_tests": [{"call": "type_name(42)", "expected": "int"}, {"call": "type_name('hi')", "expected": "str"}],
        "test_cases": [
            {"call": "type_name(42)", "expected": "int"},
            {"call": "type_name('hi')", "expected": "str"},
            {"call": "type_name(3.14)", "expected": "float"},
            {"call": "type_name(True)", "expected": "bool"},
        ],
        "explanation": "Use type(value).__name__."
    },
    {
        "id": "prac-1-2-2", "module_id": "mod-1-2", "difficulty": "EASY",
        "question_text": "Write a function `to_boolean(val)` that converts any Python value `val` to its truthy/falsy boolean (`True` or `False`).\n\nExample:\n  to_boolean('') -> False\n  to_boolean(1) -> True",
        "starter_code": "def to_boolean(val):\n    pass\n",
        "sample_tests": [{"call": "to_boolean('')", "expected": False}, {"call": "to_boolean(1)", "expected": True}],
        "test_cases": [
            {"call": "to_boolean('')", "expected": False},
            {"call": "to_boolean(1)", "expected": True},
            {"call": "to_boolean(0)", "expected": False},
            {"call": "to_boolean('False')", "expected": True},
        ],
        "explanation": "Use bool(val). Note that non-empty strings like 'False' are truthy!"
    },
    {
        "id": "prac-1-2-3", "module_id": "mod-1-2", "difficulty": "EASY",
        "question_text": "Write a function `calculate_total(price_str, quantity)` that converts `price_str` to a float, multiplies by `quantity`, and returns the result rounded to 2 decimal places.\n\nExample:\n  calculate_total('12.50', 3) -> 37.5",
        "starter_code": "def calculate_total(price_str, quantity):\n    pass\n",
        "sample_tests": [{"call": "calculate_total('12.50', 3)", "expected": 37.5}],
        "test_cases": [
            {"call": "calculate_total('12.50', 3)", "expected": 37.5},
            {"call": "calculate_total('4.99', 2)", "expected": 9.98},
            {"call": "calculate_total('0.00', 5)", "expected": 0.0},
        ],
        "explanation": "Return round(float(price_str) * quantity, 2)."
    },

    # --- mod-1-3: Calculations & Operators ---
    {
        "id": "prac-1-3-1", "module_id": "mod-1-3", "difficulty": "EASY",
        "question_text": "Write a function `split_minutes(total_minutes)` that returns a tuple `(hours, remaining_minutes)`.\n\nExample:\n  split_minutes(135) -> (2, 15)",
        "starter_code": "def split_minutes(total_minutes):\n    pass\n",
        "sample_tests": [{"call": "split_minutes(135)", "expected": (2, 15)}],
        "test_cases": [
            {"call": "split_minutes(135)", "expected": (2, 15)},
            {"call": "split_minutes(45)", "expected": (0, 45)},
            {"call": "split_minutes(120)", "expected": (2, 0)},
        ],
        "explanation": "Return (total_minutes // 60, total_minutes % 60)."
    },
    {
        "id": "prac-1-3-2", "module_id": "mod-1-3", "difficulty": "EASY",
        "question_text": "Write a function `celsius_to_fahrenheit(c)` that returns `(c * 9 / 5) + 32` rounded to 1 decimal place.\n\nExample:\n  celsius_to_fahrenheit(37) -> 98.6",
        "starter_code": "def celsius_to_fahrenheit(c):\n    pass\n",
        "sample_tests": [{"call": "celsius_to_fahrenheit(37)", "expected": 98.6}],
        "test_cases": [
            {"call": "celsius_to_fahrenheit(0)", "expected": 32.0},
            {"call": "celsius_to_fahrenheit(37)", "expected": 98.6},
            {"call": "celsius_to_fahrenheit(-40)", "expected": -40.0},
        ],
        "explanation": "Return round((c * 9 / 5) + 32, 1)."
    },
    {
        "id": "prac-1-3-3", "module_id": "mod-1-3", "difficulty": "EASY",
        "question_text": "Write a function `compound_interest(principal, rate, years)` that returns `principal * ((1 + rate) ** years)` rounded to 2 decimal places.\n\nExample:\n  compound_interest(1000, 0.05, 2) -> 1102.5",
        "starter_code": "def compound_interest(principal, rate, years):\n    pass\n",
        "sample_tests": [{"call": "compound_interest(1000, 0.05, 2)", "expected": 1102.5}],
        "test_cases": [
            {"call": "compound_interest(1000, 0.05, 2)", "expected": 1102.5},
            {"call": "compound_interest(500, 0.1, 3)", "expected": 665.5},
        ],
        "explanation": "Return round(principal * ((1 + rate) ** years), 2)."
    },

    # --- mod-2-1: String Indexing, Slicing & Operations ---
    {
        "id": "prac-2-1-1", "module_id": "mod-2-1", "difficulty": "EASY",
        "question_text": "Write a function `reverse_string(s)` that returns the reversed version of string `s`.\n\nExample:\n  reverse_string('Python') -> 'nohtyP'",
        "starter_code": "def reverse_string(s):\n    pass\n",
        "sample_tests": [{"call": "reverse_string('Python')", "expected": "nohtyP"}],
        "test_cases": [
            {"call": "reverse_string('Python')", "expected": "nohtyP"},
            {"call": "reverse_string('')", "expected": ""},
            {"call": "reverse_string('abc')", "expected": "cba"},
        ],
        "explanation": "Use slicing with step -1: return s[::-1]."
    },
    {
        "id": "prac-2-1-2", "module_id": "mod-2-1", "difficulty": "EASY",
        "question_text": "Write a function `first_and_last(s)` that returns a 2-character string made of the first and last character of `s`. If `s` is empty, return `''`.\n\nExample:\n  first_and_last('Python') -> 'Pn'",
        "starter_code": "def first_and_last(s):\n    pass\n",
        "sample_tests": [{"call": "first_and_last('Python')", "expected": "Pn"}],
        "test_cases": [
            {"call": "first_and_last('Python')", "expected": "Pn"},
            {"call": "first_and_last('a')", "expected": "aa"},
            {"call": "first_and_last('')", "expected": ""},
        ],
        "explanation": "If not s: return ''; otherwise return s[0] + s[-1]."
    },
    {
        "id": "prac-2-1-3", "module_id": "mod-2-1", "difficulty": "MEDIUM",
        "question_text": "Write a function `is_palindrome(text)` that returns `True` if `text` (ignoring case and outer spaces) reads the same forwards and backwards.\n\nExample:\n  is_palindrome('Madam') -> True",
        "starter_code": "def is_palindrome(text):\n    pass\n",
        "sample_tests": [{"call": "is_palindrome('Madam')", "expected": True}],
        "test_cases": [
            {"call": "is_palindrome('Madam')", "expected": True},
            {"call": "is_palindrome('Python')", "expected": False},
            {"call": "is_palindrome(' RaceCar ')", "expected": True},
        ],
        "explanation": "cleaned = text.strip().lower(); return cleaned == cleaned[::-1]."
    },

    # --- mod-2-2: Built-in String Methods ---
    {
        "id": "prac-2-2-1", "module_id": "mod-2-2", "difficulty": "EASY",
        "question_text": "Write a function `count_vowels(text)` that returns the number of vowels (`a, e, i, o, u`, case-insensitive) in `text`.\n\nExample:\n  count_vowels('EduMind') -> 3",
        "starter_code": "def count_vowels(text):\n    pass\n",
        "sample_tests": [{"call": "count_vowels('EduMind')", "expected": 3}],
        "test_cases": [
            {"call": "count_vowels('EduMind')", "expected": 3},
            {"call": "count_vowels('sky')", "expected": 0},
            {"call": "count_vowels('AEIOU')", "expected": 5},
        ],
        "explanation": "Return sum(1 for ch in text.lower() if ch in 'aeiou')."
    },
    {
        "id": "prac-2-2-2", "module_id": "mod-2-2", "difficulty": "MEDIUM",
        "question_text": "Write a function `slugify(title)` that lowercases `title`, trims outer whitespace, and joins words with `'-'`.\n\nExample:\n  slugify('  Python   Basics ') -> 'python-basics'",
        "starter_code": "def slugify(title):\n    pass\n",
        "sample_tests": [{"call": "slugify('  Python   Basics ')", "expected": "python-basics"}],
        "test_cases": [
            {"call": "slugify('  Python   Basics ')", "expected": "python-basics"},
            {"call": "slugify('Hello World')", "expected": "hello-world"},
        ],
        "explanation": "Return '-'.join(title.lower().split())."
    },
    {
        "id": "prac-2-2-3", "module_id": "mod-2-2", "difficulty": "EASY",
        "question_text": "Write a function `replace_spaces(text)` that replaces every space `' '` in `text` with `'_'`.\n\nExample:\n  replace_spaces('a b c') -> 'a_b_c'",
        "starter_code": "def replace_spaces(text):\n    pass\n",
        "sample_tests": [{"call": "replace_spaces('a b c')", "expected": "a_b_c"}],
        "test_cases": [
            {"call": "replace_spaces('a b c')", "expected": "a_b_c"},
            {"call": "replace_spaces('hello')", "expected": "hello"},
        ],
        "explanation": "Return text.replace(' ', '_')."
    },

    # --- mod-2-3: String Formatting & Escape Sequences ---
    {
        "id": "prac-2-3-1", "module_id": "mod-2-3", "difficulty": "EASY",
        "question_text": "Write a function `format_badge(name, role)` that strips whitespace, makes `name` Title Case and `role` UPPERCASE, and returns `'<Name> [<ROLE>]'`.\n\nExample:\n  format_badge(' alex ', 'student') -> 'Alex [STUDENT]'",
        "starter_code": "def format_badge(name, role):\n    pass\n",
        "sample_tests": [{"call": "format_badge(' alex ', 'student')", "expected": "Alex [STUDENT]"}],
        "test_cases": [
            {"call": "format_badge(' alex ', 'student')", "expected": "Alex [STUDENT]"},
            {"call": "format_badge('priya', 'ta')", "expected": "Priya [TA]"},
        ],
        "explanation": "Return f\"{name.strip().title()} [{role.strip().upper()}]\"."
    },
    {
        "id": "prac-2-3-2", "module_id": "mod-2-3", "difficulty": "EASY",
        "question_text": "Write a function `format_currency(amount)` that formats a number `amount` with a `$` prefix and exactly 2 decimal places.\n\nExample:\n  format_currency(12.5) -> '$12.50'",
        "starter_code": "def format_currency(amount):\n    pass\n",
        "sample_tests": [{"call": "format_currency(12.5)", "expected": "$12.50"}],
        "test_cases": [
            {"call": "format_currency(12.5)", "expected": "$12.50"},
            {"call": "format_currency(100)", "expected": "$100.00"},
        ],
        "explanation": "Return f'${amount:.2f}'."
    },
    {
        "id": "prac-2-3-3", "module_id": "mod-2-3", "difficulty": "EASY",
        "question_text": "Write a function `two_line_message(line1, line2)` that joins `line1` and `line2` with a newline character `\\n`.\n\nExample:\n  two_line_message('Hello', 'World') -> 'Hello\\nWorld'",
        "starter_code": "def two_line_message(line1, line2):\n    pass\n",
        "sample_tests": [{"call": "two_line_message('Hello', 'World')", "expected": "Hello\nWorld"}],
        "test_cases": [
            {"call": "two_line_message('Hello', 'World')", "expected": "Hello\nWorld"},
            {"call": "two_line_message('A', 'B')", "expected": "A\nB"},
        ],
        "explanation": "Return f'{line1}\\n{line2}'."
    },

    # --- mod-3-1: Relational & Logical Operators ---
    {
        "id": "prac-3-1-1", "module_id": "mod-3-1", "difficulty": "EASY",
        "question_text": "Write a function `in_range(x, low, high)` that returns `True` if `x` is between `low` and `high` (inclusive), else `False`.\n\nExample:\n  in_range(5, 1, 10) -> True",
        "starter_code": "def in_range(x, low, high):\n    pass\n",
        "sample_tests": [{"call": "in_range(5, 1, 10)", "expected": True}],
        "test_cases": [
            {"call": "in_range(5, 1, 10)", "expected": True},
            {"call": "in_range(1, 1, 10)", "expected": True},
            {"call": "in_range(11, 1, 10)", "expected": False},
        ],
        "explanation": "Use chained comparison: return low <= x <= high."
    },
    {
        "id": "prac-3-1-2", "module_id": "mod-3-1", "difficulty": "EASY",
        "question_text": "Write a function `is_leap_year(year)` that returns `True` if `year` is divisible by 4 and not 100, or divisible by 400.\n\nExample:\n  is_leap_year(2024) -> True",
        "starter_code": "def is_leap_year(year):\n    pass\n",
        "sample_tests": [{"call": "is_leap_year(2024)", "expected": True}],
        "test_cases": [
            {"call": "is_leap_year(2024)", "expected": True},
            {"call": "is_leap_year(1900)", "expected": False},
            {"call": "is_leap_year(2000)", "expected": True},
        ],
        "explanation": "Return (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)."
    },
    {
        "id": "prac-3-1-3", "module_id": "mod-3-1", "difficulty": "EASY",
        "question_text": "Write a function `can_vote(age, is_citizen)` that returns `True` only if `age >= 18` and `is_citizen` is `True`.\n\nExample:\n  can_vote(20, True) -> True",
        "starter_code": "def can_vote(age, is_citizen):\n    pass\n",
        "sample_tests": [{"call": "can_vote(20, True)", "expected": True}],
        "test_cases": [
            {"call": "can_vote(20, True)", "expected": True},
            {"call": "can_vote(17, True)", "expected": False},
            {"call": "can_vote(25, False)", "expected": False},
        ],
        "explanation": "Return age >= 18 and bool(is_citizen)."
    },

    # --- mod-3-2: Conditional Statements & Indentation ---
    {
        "id": "prac-3-2-1", "module_id": "mod-3-2", "difficulty": "EASY",
        "question_text": "Write a function `classify_grade(score)` returning `'A'` (>=90), `'B'` (>=80), `'C'` (>=70), `'D'` (>=60), or `'F'` (<60).\n\nExample:\n  classify_grade(85) -> 'B'",
        "starter_code": "def classify_grade(score):\n    pass\n",
        "sample_tests": [{"call": "classify_grade(85)", "expected": "B"}],
        "test_cases": [
            {"call": "classify_grade(95)", "expected": "A"},
            {"call": "classify_grade(85)", "expected": "B"},
            {"call": "classify_grade(72)", "expected": "C"},
            {"call": "classify_grade(61)", "expected": "D"},
            {"call": "classify_grade(40)", "expected": "F"},
        ],
        "explanation": "Use an if/elif/else chain from highest threshold to lowest."
    },
    {
        "id": "prac-3-2-2", "module_id": "mod-3-2", "difficulty": "EASY",
        "question_text": "Write a function `sign_label(n)` that returns `'positive'` if `n > 0`, `'negative'` if `n < 0`, and `'zero'` if `n == 0`.\n\nExample:\n  sign_label(-3) -> 'negative'",
        "starter_code": "def sign_label(n):\n    pass\n",
        "sample_tests": [{"call": "sign_label(-3)", "expected": "negative"}],
        "test_cases": [
            {"call": "sign_label(5)", "expected": "positive"},
            {"call": "sign_label(-3)", "expected": "negative"},
            {"call": "sign_label(0)", "expected": "zero"},
        ],
        "explanation": "Check n > 0, elif n < 0, else 'zero'."
    },
    {
        "id": "prac-3-2-3", "module_id": "mod-3-2", "difficulty": "EASY",
        "question_text": "Write a function `max_of_three(a, b, c)` using conditional statements (without calling `max()`) to return the largest of `a`, `b`, and `c`.\n\nExample:\n  max_of_three(4, 9, 2) -> 9",
        "starter_code": "def max_of_three(a, b, c):\n    pass\n",
        "sample_tests": [{"call": "max_of_three(4, 9, 2)", "expected": 9}],
        "test_cases": [
            {"call": "max_of_three(4, 9, 2)", "expected": 9},
            {"call": "max_of_three(10, 5, 5)", "expected": 10},
            {"call": "max_of_three(-1, -5, -2)", "expected": -1},
        ],
        "explanation": "Compare a, b, and c using if/elif/else."
    },

    # --- mod-3-3: While Loops, For Loops & Range ---
    {
        "id": "prac-3-3-1", "module_id": "mod-3-3", "difficulty": "EASY",
        "question_text": "Write a function `sum_even_up_to(n)` that returns the sum of all even integers from 1 to `n` (inclusive).\n\nExample:\n  sum_even_up_to(6) -> 12",
        "starter_code": "def sum_even_up_to(n):\n    pass\n",
        "sample_tests": [{"call": "sum_even_up_to(6)", "expected": 12}],
        "test_cases": [
            {"call": "sum_even_up_to(6)", "expected": 12},
            {"call": "sum_even_up_to(5)", "expected": 6},
            {"call": "sum_even_up_to(1)", "expected": 0},
        ],
        "explanation": "Return sum(range(2, n + 1, 2)) if n >= 2 else 0."
    },
    {
        "id": "prac-3-3-2", "module_id": "mod-3-3", "difficulty": "EASY",
        "question_text": "Write a function `countdown(n)` that returns a list of integers from `n` down to `1`. If `n < 1`, return `[]`.\n\nExample:\n  countdown(4) -> [4, 3, 2, 1]",
        "starter_code": "def countdown(n):\n    pass\n",
        "sample_tests": [{"call": "countdown(4)", "expected": [4, 3, 2, 1]}],
        "test_cases": [
            {"call": "countdown(4)", "expected": [4, 3, 2, 1]},
            {"call": "countdown(0)", "expected": []},
        ],
        "explanation": "Return list(range(n, 0, -1)) if n >= 1 else []."
    },
    {
        "id": "prac-3-3-3", "module_id": "mod-3-3", "difficulty": "MEDIUM",
        "question_text": "Write a function `sum_digits(n)` that uses a while loop to return the sum of the digits of non-negative integer `n`.\n\nExample:\n  sum_digits(472) -> 13",
        "starter_code": "def sum_digits(n):\n    pass\n",
        "sample_tests": [{"call": "sum_digits(472)", "expected": 13}],
        "test_cases": [
            {"call": "sum_digits(472)", "expected": 13},
            {"call": "sum_digits(0)", "expected": 0},
            {"call": "sum_digits(99)", "expected": 18},
        ],
        "explanation": "Repeatedly add n % 10 to total and set n //= 10 while n > 0."
    },

    # --- mod-3-4: Nested Loops & Loop Control Statements ---
    {
        "id": "prac-3-4-1", "module_id": "mod-3-4", "difficulty": "MEDIUM",
        "question_text": "Write a function `first_divisible(nums, divisor)` that returns the first element in `nums` divisible by `divisor`, or `None` if none is found.\n\nExample:\n  first_divisible([3, 7, 10, 15], 5) -> 10",
        "starter_code": "def first_divisible(nums, divisor):\n    pass\n",
        "sample_tests": [{"call": "first_divisible([3, 7, 10, 15], 5)", "expected": 10}],
        "test_cases": [
            {"call": "first_divisible([3, 7, 10, 15], 5)", "expected": 10},
            {"call": "first_divisible([1, 2, 3], 5)", "expected": None},
        ],
        "explanation": "Loop over nums; if n % divisor == 0: return n. Return None after the loop."
    },
    {
        "id": "prac-3-4-2", "module_id": "mod-3-4", "difficulty": "MEDIUM",
        "question_text": "Write a function `sum_skip_negatives(nums)` that sums all non-negative numbers in `nums`, skipping any negative numbers using `continue`.\n\nExample:\n  sum_skip_negatives([4, -2, 6, -1]) -> 10",
        "starter_code": "def sum_skip_negatives(nums):\n    pass\n",
        "sample_tests": [{"call": "sum_skip_negatives([4, -2, 6, -1])", "expected": 10}],
        "test_cases": [
            {"call": "sum_skip_negatives([4, -2, 6, -1])", "expected": 10},
            {"call": "sum_skip_negatives([-1, -2])", "expected": 0},
        ],
        "explanation": "If x < 0: continue; otherwise total += x."
    },
    {
        "id": "prac-3-4-3", "module_id": "mod-3-4", "difficulty": "MEDIUM",
        "question_text": "Write a function `multiplication_grid(n)` that returns an `n x n` 2D list where entry `[i][j]` equals `(i + 1) * (j + 1)`.\n\nExample:\n  multiplication_grid(2) -> [[1, 2], [2, 4]]",
        "starter_code": "def multiplication_grid(n):\n    pass\n",
        "sample_tests": [{"call": "multiplication_grid(2)", "expected": [[1, 2], [2, 4]]}],
        "test_cases": [
            {"call": "multiplication_grid(2)", "expected": [[1, 2], [2, 4]]},
            {"call": "multiplication_grid(3)", "expected": [[1, 2, 3], [2, 4, 6], [3, 6, 9]]},
        ],
        "explanation": "Use nested loops or [[(i+1)*(j+1) for j in range(n)] for i in range(n)]."
    },

    # --- mod-4-1: Lists & List Methods ---
    {
        "id": "prac-4-1-1", "module_id": "mod-4-1", "difficulty": "MEDIUM",
        "question_text": "Write a function `unique_sorted(nums)` that removes duplicates from `nums` and returns a sorted list.\n\nExample:\n  unique_sorted([4, 2, 4, 1]) -> [1, 2, 4]",
        "starter_code": "def unique_sorted(nums):\n    pass\n",
        "sample_tests": [{"call": "unique_sorted([4, 2, 4, 1])", "expected": [1, 2, 4]}],
        "test_cases": [
            {"call": "unique_sorted([4, 2, 4, 1])", "expected": [1, 2, 4]},
            {"call": "unique_sorted([])", "expected": []},
        ],
        "explanation": "Return sorted(set(nums))."
    },
    {
        "id": "prac-4-1-2", "module_id": "mod-4-1", "difficulty": "EASY",
        "question_text": "Write a function `second_largest(nums)` that returns the second largest distinct integer in `nums`. Assume `nums` has at least 2 distinct values.\n\nExample:\n  second_largest([10, 5, 20, 20]) -> 10",
        "starter_code": "def second_largest(nums):\n    pass\n",
        "sample_tests": [{"call": "second_largest([10, 5, 20, 20])", "expected": 10}],
        "test_cases": [
            {"call": "second_largest([10, 5, 20, 20])", "expected": 10},
            {"call": "second_largest([1, 2, 3])", "expected": 2},
        ],
        "explanation": "Return sorted(set(nums))[-2]."
    },
    {
        "id": "prac-4-1-3", "module_id": "mod-4-1", "difficulty": "MEDIUM",
        "question_text": "Write a function `flatten_once(nested)` that flattens a 2D list one level deep into a 1D list.\n\nExample:\n  flatten_once([[1, 2], [3], [4, 5]]) -> [1, 2, 3, 4, 5]",
        "starter_code": "def flatten_once(nested):\n    pass\n",
        "sample_tests": [{"call": "flatten_once([[1, 2], [3], [4, 5]])", "expected": [1, 2, 3, 4, 5]}],
        "test_cases": [
            {"call": "flatten_once([[1, 2], [3], [4, 5]])", "expected": [1, 2, 3, 4, 5]},
            {"call": "flatten_once([[]])", "expected": []},
        ],
        "explanation": "Return [item for sublist in nested for item in sublist]."
    },

    # --- mod-4-2: Tuples: Immutability & Packing ---
    {
        "id": "prac-4-2-1", "module_id": "mod-4-2", "difficulty": "EASY",
        "question_text": "Write a function `min_max_pair(nums)` that returns `(min(nums), max(nums))`.\n\nExample:\n  min_max_pair([5, 1, 9]) -> (1, 9)",
        "starter_code": "def min_max_pair(nums):\n    pass\n",
        "sample_tests": [{"call": "min_max_pair([5, 1, 9])", "expected": (1, 9)}],
        "test_cases": [
            {"call": "min_max_pair([5, 1, 9])", "expected": (1, 9)},
            {"call": "min_max_pair([7])", "expected": (7, 7)},
        ],
        "explanation": "Return (min(nums), max(nums))."
    },
    {
        "id": "prac-4-2-2", "module_id": "mod-4-2", "difficulty": "EASY",
        "question_text": "Write a function `swap_pair(pair)` that takes a 2-tuple `(a, b)` and returns `(b, a)`.\n\nExample:\n  swap_pair((10, 20)) -> (20, 10)",
        "starter_code": "def swap_pair(pair):\n    pass\n",
        "sample_tests": [{"call": "swap_pair((10, 20))", "expected": (20, 10)}],
        "test_cases": [
            {"call": "swap_pair((10, 20))", "expected": (20, 10)},
            {"call": "swap_pair(('x', 'y'))", "expected": ("y", "x")},
        ],
        "explanation": "Unpack a, b = pair and return (b, a)."
    },
    {
        "id": "prac-4-2-3", "module_id": "mod-4-2", "difficulty": "MEDIUM",
        "question_text": "Write a function `single_tuple(val)` that returns a single-element tuple containing `val`.\n\nExample:\n  single_tuple(5) -> (5,)",
        "starter_code": "def single_tuple(val):\n    pass\n",
        "sample_tests": [{"call": "single_tuple(5)", "expected": (5,)}],
        "test_cases": [
            {"call": "single_tuple(5)", "expected": (5,)},
            {"call": "single_tuple('ok')", "expected": ("ok",)},
        ],
        "explanation": "Return (val,) with a trailing comma."
    },

    # --- mod-4-3: Sets: Methods, Operations & Comparisons ---
    {
        "id": "prac-4-3-1", "module_id": "mod-4-3", "difficulty": "MEDIUM",
        "question_text": "Write a function `common_elements(list_a, list_b)` that returns a sorted list of unique elements present in both lists.\n\nExample:\n  common_elements([1, 2, 3], [2, 3, 4]) -> [2, 3]",
        "starter_code": "def common_elements(list_a, list_b):\n    pass\n",
        "sample_tests": [{"call": "common_elements([1, 2, 3], [2, 3, 4])", "expected": [2, 3]}],
        "test_cases": [
            {"call": "common_elements([1, 2, 3], [2, 3, 4])", "expected": [2, 3]},
            {"call": "common_elements([1], [2])", "expected": []},
        ],
        "explanation": "Return sorted(set(list_a) & set(list_b))."
    },
    {
        "id": "prac-4-3-2", "module_id": "mod-4-3", "difficulty": "EASY",
        "question_text": "Write a function `unique_count(items)` that returns the count of unique elements in `items`.\n\nExample:\n  unique_count([1, 2, 2, 3, 3, 3]) -> 3",
        "starter_code": "def unique_count(items):\n    pass\n",
        "sample_tests": [{"call": "unique_count([1, 2, 2, 3, 3, 3])", "expected": 3}],
        "test_cases": [
            {"call": "unique_count([1, 2, 2, 3, 3, 3])", "expected": 3},
            {"call": "unique_count([])", "expected": 0},
        ],
        "explanation": "Return len(set(items))."
    },
    {
        "id": "prac-4-3-3", "module_id": "mod-4-3", "difficulty": "MEDIUM",
        "question_text": "Write a function `only_in_first(list_a, list_b)` that returns a sorted list of unique elements in `list_a` that are NOT in `list_b`.\n\nExample:\n  only_in_first([1, 2, 3], [2, 4]) -> [1, 3]",
        "starter_code": "def only_in_first(list_a, list_b):\n    pass\n",
        "sample_tests": [{"call": "only_in_first([1, 2, 3], [2, 4])", "expected": [1, 3]}],
        "test_cases": [
            {"call": "only_in_first([1, 2, 3], [2, 4])", "expected": [1, 3]},
            {"call": "only_in_first([1, 2], [1, 2])", "expected": []},
        ],
        "explanation": "Return sorted(set(list_a) - set(list_b))."
    },

    # --- mod-4-4: Dictionaries & Dictionary Views ---
    {
        "id": "prac-4-4-1", "module_id": "mod-4-4", "difficulty": "MEDIUM",
        "question_text": "Write a function `word_frequency(words)` that returns a dict mapping each lowercased word to its count.\n\nExample:\n  word_frequency(['Py', 'py', 'AI']) -> {'py': 2, 'ai': 1}",
        "starter_code": "def word_frequency(words):\n    pass\n",
        "sample_tests": [{"call": "word_frequency(['Py', 'py', 'AI'])", "expected": {"py": 2, "ai": 1}}],
        "test_cases": [
            {"call": "word_frequency(['Py', 'py', 'AI'])", "expected": {"py": 2, "ai": 1}},
            {"call": "word_frequency([])", "expected": {}},
        ],
        "explanation": "Count with counts[w.lower()] = counts.get(w.lower(), 0) + 1."
    },
    {
        "id": "prac-4-4-2", "module_id": "mod-4-4", "difficulty": "EASY",
        "question_text": "Write a function `safe_lookup(d, key, default=0)` that returns `d[key]` if present, otherwise `default`.\n\nExample:\n  safe_lookup({'a': 10}, 'b', -1) -> -1",
        "starter_code": "def safe_lookup(d, key, default=0):\n    pass\n",
        "sample_tests": [{"call": "safe_lookup({'a': 10}, 'b', -1)", "expected": -1}],
        "test_cases": [
            {"call": "safe_lookup({'a': 10}, 'b', -1)", "expected": -1},
            {"call": "safe_lookup({'a': 10}, 'a', -1)", "expected": 10},
        ],
        "explanation": "Return d.get(key, default)."
    },
    {
        "id": "prac-4-4-3", "module_id": "mod-4-4", "difficulty": "MEDIUM",
        "question_text": "Write a function `invert_dict(d)` that swaps keys and values in dictionary `d`.\n\nExample:\n  invert_dict({'a': 1, 'b': 2}) -> {1: 'a', 2: 'b'}",
        "starter_code": "def invert_dict(d):\n    pass\n",
        "sample_tests": [{"call": "invert_dict({'a': 1, 'b': 2})", "expected": {1: "a", 2: "b"}}],
        "test_cases": [
            {"call": "invert_dict({'a': 1, 'b': 2})", "expected": {1: "a", 2: "b"}},
            {"call": "invert_dict({})", "expected": {}},
        ],
        "explanation": "Return {v: k for k, v in d.items()}."
    },

    # --- mod-5-1: Function Definitions & Returns ---
    {
        "id": "prac-5-1-1", "module_id": "mod-5-1", "difficulty": "EASY",
        "question_text": "Write a function `rectangle_area(w, h)` that returns `w * h`.\n\nExample:\n  rectangle_area(4, 5) -> 20",
        "starter_code": "def rectangle_area(w, h):\n    pass\n",
        "sample_tests": [{"call": "rectangle_area(4, 5)", "expected": 20}],
        "test_cases": [
            {"call": "rectangle_area(4, 5)", "expected": 20},
            {"call": "rectangle_area(0, 10)", "expected": 0},
        ],
        "explanation": "Return w * h."
    },
    {
        "id": "prac-5-1-2", "module_id": "mod-5-1", "difficulty": "EASY",
        "question_text": "Write a function `is_even(n)` that returns `True` if `n` is even, else `False`.\n\nExample:\n  is_even(8) -> True",
        "starter_code": "def is_even(n):\n    pass\n",
        "sample_tests": [{"call": "is_even(8)", "expected": True}],
        "test_cases": [
            {"call": "is_even(8)", "expected": True},
            {"call": "is_even(7)", "expected": False},
        ],
        "explanation": "Return n % 2 == 0."
    },
    {
        "id": "prac-5-1-3", "module_id": "mod-5-1", "difficulty": "EASY",
        "question_text": "Write a function `apply_discount(price, percent)` that returns the discounted price rounded to 2 decimal places.\n\nExample:\n  apply_discount(100, 20) -> 80.0",
        "starter_code": "def apply_discount(price, percent):\n    pass\n",
        "sample_tests": [{"call": "apply_discount(100, 20)", "expected": 80.0}],
        "test_cases": [
            {"call": "apply_discount(100, 20)", "expected": 80.0},
            {"call": "apply_discount(50, 10)", "expected": 45.0},
        ],
        "explanation": "Return round(price * (1 - percent / 100), 2)."
    },

    # --- mod-5-2: Advanced Arguments (*args, **kwargs) ---
    {
        "id": "prac-5-2-1", "module_id": "mod-5-2", "difficulty": "MEDIUM",
        "question_text": "Write a function `average_score(*scores)` that returns the mean of `*scores` rounded to 2 decimals, or `0` if empty.\n\nExample:\n  average_score(80, 90, 100) -> 90.0",
        "starter_code": "def average_score(*scores):\n    pass\n",
        "sample_tests": [{"call": "average_score(80, 90, 100)", "expected": 90.0}],
        "test_cases": [
            {"call": "average_score(80, 90, 100)", "expected": 90.0},
            {"call": "average_score()", "expected": 0},
        ],
        "explanation": "Return round(sum(scores) / len(scores), 2) if scores else 0."
    },
    {
        "id": "prac-5-2-2", "module_id": "mod-5-2", "difficulty": "EASY",
        "question_text": "Write a function `power(base, exp=2)` that returns `base ** exp`.\n\nExample:\n  power(5) -> 25",
        "starter_code": "def power(base, exp=2):\n    pass\n",
        "sample_tests": [{"call": "power(5)", "expected": 25}],
        "test_cases": [
            {"call": "power(5)", "expected": 25},
            {"call": "power(2, 4)", "expected": 16},
        ],
        "explanation": "Return base ** exp."
    },
    {
        "id": "prac-5-2-3", "module_id": "mod-5-2", "difficulty": "MEDIUM",
        "question_text": "Write a function `build_config(**kwargs)` that returns a dictionary of all keyword arguments passed in, with `'debug'` defaulting to `False` if not provided.\n\nExample:\n  build_config(port=8000) -> {'port': 8000, 'debug': False}",
        "starter_code": "def build_config(**kwargs):\n    pass\n",
        "sample_tests": [{"call": "build_config(port=8000)", "expected": {"port": 8000, "debug": False}}],
        "test_cases": [
            {"call": "build_config(port=8000)", "expected": {"port": 8000, "debug": False}},
            {"call": "build_config(debug=True)", "expected": {"debug": True}},
        ],
        "explanation": "kwargs.setdefault('debug', False); return kwargs."
    },

    # --- mod-5-3: Call Stack, Recursion & Parameter Mutability ---
    {
        "id": "prac-5-3-1", "module_id": "mod-5-3", "difficulty": "MEDIUM",
        "question_text": "Write a recursive function `factorial(n)` that returns `n!` (with `factorial(0) == 1`).\n\nExample:\n  factorial(5) -> 120",
        "starter_code": "def factorial(n):\n    pass\n",
        "sample_tests": [{"call": "factorial(5)", "expected": 120}],
        "test_cases": [
            {"call": "factorial(5)", "expected": 120},
            {"call": "factorial(0)", "expected": 1},
        ],
        "explanation": "Return 1 if n <= 1 else n * factorial(n - 1)."
    },
    {
        "id": "prac-5-3-2", "module_id": "mod-5-3", "difficulty": "MEDIUM",
        "question_text": "Write a recursive function `fibonacci(n)` returning the `n`-th Fibonacci number (`fibonacci(0)=0, fibonacci(1)=1`).\n\nExample:\n  fibonacci(6) -> 8",
        "starter_code": "def fibonacci(n):\n    pass\n",
        "sample_tests": [{"call": "fibonacci(6)", "expected": 8}],
        "test_cases": [
            {"call": "fibonacci(0)", "expected": 0},
            {"call": "fibonacci(6)", "expected": 8},
        ],
        "explanation": "Base cases 0 and 1, else fibonacci(n-1) + fibonacci(n-2)."
    },
    {
        "id": "prac-5-3-3", "module_id": "mod-5-3", "difficulty": "MEDIUM",
        "question_text": "Write a function `append_safe(items, val)` that returns a NEW list containing all elements of `items` followed by `val`, WITHOUT mutating the original `items` list.\n\nExample:\n  append_safe([1, 2], 3) -> [1, 2, 3]",
        "starter_code": "def append_safe(items, val):\n    pass\n",
        "sample_tests": [{"call": "append_safe([1, 2], 3)", "expected": [1, 2, 3]}],
        "test_cases": [
            {"call": "append_safe([1, 2], 3)", "expected": [1, 2, 3]},
            {"call": "append_safe([], 9)", "expected": [9]},
        ],
        "explanation": "Return items + [val] (or items.copy() + [val]) so the input list is not mutated."
    },

    # --- mod-5-4: Scopes & Namespaces ---
    {
        "id": "prac-5-4-1", "module_id": "mod-5-4", "difficulty": "MEDIUM",
        "question_text": "Write a function `make_multiplier(factor)` that returns an inner function `multiply(x)` which returns `x * factor`.\n\nExample:\n  make_multiplier(3)(5) -> 15",
        "starter_code": "def make_multiplier(factor):\n    pass\n",
        "sample_tests": [{"call": "make_multiplier(3)(5)", "expected": 15}],
        "test_cases": [
            {"call": "make_multiplier(3)(5)", "expected": 15},
            {"call": "make_multiplier(0)(9)", "expected": 0},
        ],
        "explanation": "Define def multiply(x): return x * factor inside make_multiplier and return multiply."
    },
    {
        "id": "prac-5-4-2", "module_id": "mod-5-4", "difficulty": "MEDIUM",
        "question_text": "Write a function `make_counter(start=0)` that returns a zero-argument function `next_val()` using `nonlocal` so each call increments and returns the counter.\n\nExample:\n  c = make_counter(10); (c(), c()) -> (11, 12)",
        "starter_code": "def make_counter(start=0):\n    pass\n",
        "sample_tests": [{"call": "(lambda c: (c(), c()))(make_counter(10))", "expected": (11, 12)}],
        "test_cases": [
            {"call": "(lambda c: (c(), c()))(make_counter(10))", "expected": (11, 12)},
            {"call": "(lambda c: (c(), c(), c()))(make_counter())", "expected": (1, 2, 3)},
        ],
        "explanation": "Use nonlocal count inside next_val() to increment count += 1 and return count."
    },
    {
        "id": "prac-5-4-3", "module_id": "mod-5-4", "difficulty": "EASY",
        "question_text": "Write a function `shadow_test(x)` that defines a local variable `y = 10` and returns `x + y` without relying on any global `y`.\n\nExample:\n  shadow_test(5) -> 15",
        "starter_code": "def shadow_test(x):\n    pass\n",
        "sample_tests": [{"call": "shadow_test(5)", "expected": 15}],
        "test_cases": [
            {"call": "shadow_test(5)", "expected": 15},
            {"call": "shadow_test(-2)", "expected": 8},
        ],
        "explanation": "Assign y = 10 locally and return x + y."
    },

    # --- mod-6-1: Built-in Functions & Standard Library ---
    {
        "id": "prac-6-1-1", "module_id": "mod-6-1", "difficulty": "MEDIUM",
        "question_text": "Write a function `square_positives(nums)` that keeps only numbers `> 0` and returns a list of their squares.\n\nExample:\n  square_positives([-2, 0, 3, 4]) -> [9, 16]",
        "starter_code": "def square_positives(nums):\n    pass\n",
        "sample_tests": [{"call": "square_positives([-2, 0, 3, 4])", "expected": [9, 16]}],
        "test_cases": [
            {"call": "square_positives([-2, 0, 3, 4])", "expected": [9, 16]},
            {"call": "square_positives([-1])", "expected": []},
        ],
        "explanation": "Use list(map(lambda x: x**2, filter(lambda x: x > 0, nums)))."
    },
    {
        "id": "prac-6-1-2", "module_id": "mod-6-1", "difficulty": "EASY",
        "question_text": "Write a function `product_all(nums)` using `functools.reduce` to return the product of all numbers in non-empty list `nums`.\n\nExample:\n  product_all([2, 3, 4]) -> 24",
        "starter_code": "from functools import reduce\n\ndef product_all(nums):\n    pass\n",
        "sample_tests": [{"call": "product_all([2, 3, 4])", "expected": 24}],
        "test_cases": [
            {"call": "product_all([2, 3, 4])", "expected": 24},
            {"call": "product_all([5])", "expected": 5},
        ],
        "explanation": "Return reduce(lambda a, b: a * b, nums)."
    },
    {
        "id": "prac-6-1-3", "module_id": "mod-6-1", "difficulty": "EASY",
        "question_text": "Write a function `indexed_items(items)` using `enumerate` that returns a list of `(index, value)` tuples.\n\nExample:\n  indexed_items(['a', 'b']) -> [(0, 'a'), (1, 'b')]",
        "starter_code": "def indexed_items(items):\n    pass\n",
        "sample_tests": [{"call": "indexed_items(['a', 'b'])", "expected": [(0, "a"), (1, "b")]}],
        "test_cases": [
            {"call": "indexed_items(['a', 'b'])", "expected": [(0, "a"), (1, "b")]},
            {"call": "indexed_items([])", "expected": []},
        ],
        "explanation": "Return list(enumerate(items))."
    },

    # --- mod-6-2: OOP: Classes, Attributes & Methods ---
    {
        "id": "prac-6-2-1", "module_id": "mod-6-2", "difficulty": "MEDIUM",
        "question_text": "Define a class `Rectangle` with `__init__(self, width, height)`, `area(self)`, and `perimeter(self)`.\n\nExample:\n  r = Rectangle(4, 5); (r.area(), r.perimeter()) -> (20, 18)",
        "starter_code": "class Rectangle:\n    def __init__(self, width, height):\n        pass\n    def area(self):\n        pass\n    def perimeter(self):\n        pass\n",
        "sample_tests": [{"call": "(Rectangle(4, 5).area(), Rectangle(4, 5).perimeter())", "expected": (20, 18)}],
        "test_cases": [
            {"call": "(Rectangle(4, 5).area(), Rectangle(4, 5).perimeter())", "expected": (20, 18)},
            {"call": "Rectangle(3, 3).area()", "expected": 9},
        ],
        "explanation": "Store self.width and self.height, then return width * height and 2 * (width + height)."
    },
    {
        "id": "prac-6-2-2", "module_id": "mod-6-2", "difficulty": "MEDIUM",
        "question_text": "Define a class `Counter` with `__init__(self, value=0)`, `increment(self)` (adds 1), and `get_value(self)` (returns current value).\n\nExample:\n  c = Counter(); c.increment(); c.get_value() -> 1",
        "starter_code": "class Counter:\n    def __init__(self, value=0):\n        pass\n    def increment(self):\n        pass\n    def get_value(self):\n        pass\n",
        "sample_tests": [{"call": "(lambda c: (c.increment(), c.get_value())[1])(Counter())", "expected": 1}],
        "test_cases": [
            {"call": "(lambda c: (c.increment(), c.get_value())[1])(Counter())", "expected": 1},
            {"call": "(lambda c: (c.increment(), c.increment(), c.get_value())[2])(Counter(5))", "expected": 7},
        ],
        "explanation": "Store self.value = value in __init__, increment self.value += 1, and return self.value."
    },
    {
        "id": "prac-6-2-3", "module_id": "mod-6-2", "difficulty": "MEDIUM",
        "question_text": "Define a class `MathHelper` with a `@staticmethod` named `is_positive(n)` that returns `n > 0`.\n\nExample:\n  MathHelper.is_positive(3) -> True",
        "starter_code": "class MathHelper:\n    @staticmethod\n    def is_positive(n):\n        pass\n",
        "sample_tests": [{"call": "MathHelper.is_positive(3)", "expected": True}],
        "test_cases": [
            {"call": "MathHelper.is_positive(3)", "expected": True},
            {"call": "MathHelper.is_positive(-1)", "expected": False},
        ],
        "explanation": "Return n > 0 inside @staticmethod def is_positive(n)."
    },

    # --- mod-6-3: OOP Principles: Inheritance & Composition ---
    {
        "id": "prac-6-3-1", "module_id": "mod-6-3", "difficulty": "MEDIUM",
        "question_text": "Define `Animal` with `speak(self)` returning `'...'`, and subclass `Dog(Animal)` overriding `speak(self)` to return `'Woof!'`.\n\nExample:\n  Dog().speak() -> 'Woof!'",
        "starter_code": "class Animal:\n    def speak(self):\n        pass\n\nclass Dog(Animal):\n    def speak(self):\n        pass\n",
        "sample_tests": [{"call": "(Animal().speak(), Dog().speak())", "expected": ("...", "Woof!")}],
        "test_cases": [
            {"call": "(Animal().speak(), Dog().speak())", "expected": ("...", "Woof!")},
            {"call": "isinstance(Dog(), Animal)", "expected": True},
        ],
        "explanation": "Animal.speak returns '...', Dog(Animal).speak returns 'Woof!'."
    },
    {
        "id": "prac-6-3-2", "module_id": "mod-6-3", "difficulty": "MEDIUM",
        "question_text": "Define `Person(name)` storing `self.name`, and subclass `Student(Person)` whose `__init__(self, name, grade)` calls `super().__init__(name)` and stores `self.grade`.\n\nExample:\n  s = Student('Alex', 'A'); (s.name, s.grade) -> ('Alex', 'A')",
        "starter_code": "class Person:\n    def __init__(self, name):\n        pass\n\nclass Student(Person):\n    def __init__(self, name, grade):\n        pass\n",
        "sample_tests": [{"call": "(lambda s: (s.name, s.grade))(Student('Alex', 'A'))", "expected": ("Alex", "A")}],
        "test_cases": [
            {"call": "(lambda s: (s.name, s.grade))(Student('Alex', 'A'))", "expected": ("Alex", "A")},
            {"call": "isinstance(Student('Alex', 'A'), Person)", "expected": True},
        ],
        "explanation": "Call super().__init__(name) inside Student.__init__ and set self.grade = grade."
    },
    {
        "id": "prac-6-3-3", "module_id": "mod-6-3", "difficulty": "MEDIUM",
        "question_text": "Define `Engine` with `horsepower` attribute, and `Car` accepting an `engine` object (`self.engine = engine`) with method `power(self)` returning `self.engine.horsepower`.\n\nExample:\n  Car(Engine(150)).power() -> 150",
        "starter_code": "class Engine:\n    def __init__(self, horsepower):\n        pass\n\nclass Car:\n    def __init__(self, engine):\n        pass\n    def power(self):\n        pass\n",
        "sample_tests": [{"call": "Car(Engine(150)).power()", "expected": 150}],
        "test_cases": [
            {"call": "Car(Engine(150)).power()", "expected": 150},
            {"call": "Car(Engine(220)).power()", "expected": 220},
        ],
        "explanation": "Engine stores self.horsepower = horsepower; Car stores self.engine = engine and returns self.engine.horsepower."
    },

    # --- mod-6-4: Errors & Exception Handling ---
    {
        "id": "prac-6-4-1", "module_id": "mod-6-4", "difficulty": "MEDIUM",
        "question_text": "Write a function `safe_divide(a, b)` that returns `round(a / b, 2)`, or `None` on `ZeroDivisionError` or `TypeError`.\n\nExample:\n  safe_divide(10, 0) -> None",
        "starter_code": "def safe_divide(a, b):\n    pass\n",
        "sample_tests": [{"call": "safe_divide(10, 0)", "expected": None}],
        "test_cases": [
            {"call": "safe_divide(10, 2)", "expected": 5.0},
            {"call": "safe_divide(10, 0)", "expected": None},
            {"call": "safe_divide('10', 2)", "expected": None},
        ],
        "explanation": "Wrap return round(a / b, 2) in try/except (ZeroDivisionError, TypeError): return None."
    },
    {
        "id": "prac-6-4-2", "module_id": "mod-6-4", "difficulty": "EASY",
        "question_text": "Write a function `safe_int(text, fallback=0)` that converts `text` to `int`, returning `fallback` if `ValueError` or `TypeError` is raised.\n\nExample:\n  safe_int('abc', -1) -> -1",
        "starter_code": "def safe_int(text, fallback=0):\n    pass\n",
        "sample_tests": [{"call": "safe_int('abc', -1)", "expected": -1}],
        "test_cases": [
            {"call": "safe_int('42')", "expected": 42},
            {"call": "safe_int('abc', -1)", "expected": -1},
            {"call": "safe_int(None, 0)", "expected": 0},
        ],
        "explanation": "Use try: return int(text) except (ValueError, TypeError): return fallback."
    },
    {
        "id": "prac-6-4-3", "module_id": "mod-6-4", "difficulty": "MEDIUM",
        "question_text": "Write a function `safe_get_item(lst, idx)` that returns `lst[idx]`, or `None` if `IndexError` occurs.\n\nExample:\n  safe_get_item([10, 20], 5) -> None",
        "starter_code": "def safe_get_item(lst, idx):\n    pass\n",
        "sample_tests": [{"call": "safe_get_item([10, 20], 5)", "expected": None}],
        "test_cases": [
            {"call": "safe_get_item([10, 20], 1)", "expected": 20},
            {"call": "safe_get_item([10, 20], 5)", "expected": None},
        ],
        "explanation": "Use try: return lst[idx] except IndexError: return None."
    },

    # --- mod-6-5: Working with Dates & Times ---
    {
        "id": "prac-6-5-1", "module_id": "mod-6-5", "difficulty": "EASY",
        "question_text": "Write a function `days_between(date_str1, date_str2)` where both strings are `'YYYY-MM-DD'`, returning the absolute number of days between them.\n\nExample:\n  days_between('2026-01-01', '2026-01-10') -> 9",
        "starter_code": "from datetime import datetime\n\ndef days_between(date_str1, date_str2):\n    pass\n",
        "sample_tests": [{"call": "days_between('2026-01-01', '2026-01-10')", "expected": 9}],
        "test_cases": [
            {"call": "days_between('2026-01-01', '2026-01-10')", "expected": 9},
            {"call": "days_between('2026-03-05', '2026-03-01')", "expected": 4},
        ],
        "explanation": "Parse both with datetime.strptime(..., '%Y-%m-%d').date() and return abs((d2 - d1).days)."
    },
    {
        "id": "prac-6-5-2", "module_id": "mod-6-5", "difficulty": "EASY",
        "question_text": "Write a function `add_days(date_str, n)` that parses `'YYYY-MM-DD'`, adds `n` days using `timedelta`, and returns the new date formatted as `'YYYY-MM-DD'`.\n\nExample:\n  add_days('2026-01-28', 5) -> '2026-02-02'",
        "starter_code": "from datetime import datetime, timedelta\n\ndef add_days(date_str, n):\n    pass\n",
        "sample_tests": [{"call": "add_days('2026-01-28', 5)", "expected": "2026-02-02"}],
        "test_cases": [
            {"call": "add_days('2026-01-28', 5)", "expected": "2026-02-02"},
            {"call": "add_days('2026-03-01', -1)", "expected": "2026-02-28"},
        ],
        "explanation": "d = datetime.strptime(date_str, '%Y-%m-%d') + timedelta(days=n); return d.strftime('%Y-%m-%d')."
    },
    {
        "id": "prac-6-5-3", "module_id": "mod-6-5", "difficulty": "EASY",
        "question_text": "Write a function `format_pretty_date(year, month, day)` that constructs a `datetime.date` and formats it as `'Month DD, YYYY'` (e.g. `'December 02, 2026'`).\n\nExample:\n  format_pretty_date(2026, 12, 2) -> 'December 02, 2026'",
        "starter_code": "from datetime import date\n\ndef format_pretty_date(year, month, day):\n    pass\n",
        "sample_tests": [{"call": "format_pretty_date(2026, 12, 2)", "expected": "December 02, 2026"}],
        "test_cases": [
            {"call": "format_pretty_date(2026, 12, 2)", "expected": "December 02, 2026"},
            {"call": "format_pretty_date(2026, 1, 15)", "expected": "January 15, 2026"},
        ],
        "explanation": "Return date(year, month, day).strftime('%B %d, %Y')."
    },

    # =========================================================
    # EXTRA PRACTICE PROBLEMS FOR UNITS 3–6 (2 MORE PER TOPIC)
    # =========================================================

    # --- mod-3-1 extra ---
    {
        "id": "prac-3-1-4", "module_id": "mod-3-1", "difficulty": "EASY",
        "question_text": "Write a function `either_divisible(n, a, b)` that returns `True` if `n` is divisible by `a` or `b`, else `False`.\n\nExample:\n  either_divisible(15, 3, 5) -> True\n  either_divisible(7, 3, 5) -> False",
        "starter_code": "def either_divisible(n, a, b):\n    pass\n",
        "sample_tests": [{"call": "either_divisible(15, 3, 5)", "expected": True}],
        "test_cases": [
            {"call": "either_divisible(15, 3, 5)", "expected": True},
            {"call": "either_divisible(7, 3, 5)", "expected": False},
            {"call": "either_divisible(10, 3, 5)", "expected": True},
        ],
        "explanation": "Return (n % a == 0) or (n % b == 0)."
    },
    {
        "id": "prac-3-1-5", "module_id": "mod-3-1", "difficulty": "MEDIUM",
        "question_text": "Write a function `is_valid_triangle(a, b, c)` that returns `True` if three positive side lengths `a, b, c` can form a triangle (sum of any two sides > third side).\n\nExample:\n  is_valid_triangle(3, 4, 5) -> True\n  is_valid_triangle(1, 2, 5) -> False",
        "starter_code": "def is_valid_triangle(a, b, c):\n    pass\n",
        "sample_tests": [{"call": "is_valid_triangle(3, 4, 5)", "expected": True}],
        "test_cases": [
            {"call": "is_valid_triangle(3, 4, 5)", "expected": True},
            {"call": "is_valid_triangle(1, 2, 5)", "expected": False},
            {"call": "is_valid_triangle(0, 4, 5)", "expected": False},
        ],
        "explanation": "Check a > 0 and b > 0 and c > 0 and (a + b > c) and (a + c > b) and (b + c > a)."
    },

    # --- mod-3-2 extra ---
    {
        "id": "prac-3-2-4", "module_id": "mod-3-2", "difficulty": "EASY",
        "question_text": "Write a function `ticket_price(age)` that returns `0` if `age < 5`, `10` if `5 <= age <= 17`, `15` if `18 <= age <= 64`, and `12` if `age >= 65`.\n\nExample:\n  ticket_price(12) -> 10\n  ticket_price(70) -> 12",
        "starter_code": "def ticket_price(age):\n    pass\n",
        "sample_tests": [{"call": "ticket_price(12)", "expected": 10}],
        "test_cases": [
            {"call": "ticket_price(3)", "expected": 0},
            {"call": "ticket_price(12)", "expected": 10},
            {"call": "ticket_price(30)", "expected": 15},
            {"call": "ticket_price(70)", "expected": 12},
        ],
        "explanation": "Use if/elif/else in ascending or descending age order."
    },
    {
        "id": "prac-3-2-5", "module_id": "mod-3-2", "difficulty": "MEDIUM",
        "question_text": "Write a function `fizzbuzz_word(n)` that returns `'FizzBuzz'` if `n` is divisible by both 3 and 5, `'Fizz'` if divisible by 3, `'Buzz'` if divisible by 5, otherwise `str(n)`.\n\nExample:\n  fizzbuzz_word(15) -> 'FizzBuzz'\n  fizzbuzz_word(7) -> '7'",
        "starter_code": "def fizzbuzz_word(n):\n    pass\n",
        "sample_tests": [{"call": "fizzbuzz_word(15)", "expected": "FizzBuzz"}],
        "test_cases": [
            {"call": "fizzbuzz_word(15)", "expected": "FizzBuzz"},
            {"call": "fizzbuzz_word(9)", "expected": "Fizz"},
            {"call": "fizzbuzz_word(10)", "expected": "Buzz"},
            {"call": "fizzbuzz_word(7)", "expected": "7"},
        ],
        "explanation": "Check n % 15 == 0 first before % 3 and % 5."
    },

    # --- mod-3-3 extra ---
    {
        "id": "prac-3-3-4", "module_id": "mod-3-3", "difficulty": "EASY",
        "question_text": "Write a function `multiples_of(k, limit)` that returns a list of positive multiples of `k` up to `limit` (inclusive).\n\nExample:\n  multiples_of(3, 10) -> [3, 6, 9]",
        "starter_code": "def multiples_of(k, limit):\n    pass\n",
        "sample_tests": [{"call": "multiples_of(3, 10)", "expected": [3, 6, 9]}],
        "test_cases": [
            {"call": "multiples_of(3, 10)", "expected": [3, 6, 9]},
            {"call": "multiples_of(5, 15)", "expected": [5, 10, 15]},
            {"call": "multiples_of(10, 5)", "expected": []},
        ],
        "explanation": "Return list(range(k, limit + 1, k))."
    },
    {
        "id": "prac-3-3-5", "module_id": "mod-3-3", "difficulty": "MEDIUM",
        "question_text": "Write a function `count_occurrences(items, target)` using a loop to count how many times `target` appears in `items`.\n\nExample:\n  count_occurrences([1, 2, 1, 3, 1], 1) -> 3",
        "starter_code": "def count_occurrences(items, target):\n    pass\n",
        "sample_tests": [{"call": "count_occurrences([1, 2, 1, 3, 1], 1)", "expected": 3}],
        "test_cases": [
            {"call": "count_occurrences([1, 2, 1, 3, 1], 1)", "expected": 3},
            {"call": "count_occurrences([], 5)", "expected": 0},
        ],
        "explanation": "Initialize count = 0, loop over items, and increment when item == target."
    },

    # --- mod-3-4 extra ---
    {
        "id": "prac-3-4-4", "module_id": "mod-3-4", "difficulty": "MEDIUM",
        "question_text": "Write a function `has_duplicate_pair(nums)` using nested loops that returns `True` if any value appears at least twice in `nums`, else `False`.\n\nExample:\n  has_duplicate_pair([1, 3, 2, 3]) -> True",
        "starter_code": "def has_duplicate_pair(nums):\n    pass\n",
        "sample_tests": [{"call": "has_duplicate_pair([1, 3, 2, 3])", "expected": True}],
        "test_cases": [
            {"call": "has_duplicate_pair([1, 3, 2, 3])", "expected": True},
            {"call": "has_duplicate_pair([1, 2, 3, 4])", "expected": False},
        ],
        "explanation": "Compare nums[i] == nums[j] for i < j and return True immediately if found."
    },
    {
        "id": "prac-3-4-5", "module_id": "mod-3-4", "difficulty": "MEDIUM",
        "question_text": "Write a function `sum_until_negative(nums)` that sums numbers in `nums` from left to right and stops immediately (`break`) if a negative number is encountered.\n\nExample:\n  sum_until_negative([3, 5, -1, 10]) -> 8",
        "starter_code": "def sum_until_negative(nums):\n    pass\n",
        "sample_tests": [{"call": "sum_until_negative([3, 5, -1, 10])", "expected": 8}],
        "test_cases": [
            {"call": "sum_until_negative([3, 5, -1, 10])", "expected": 8},
            {"call": "sum_until_negative([-2, 5])", "expected": 0},
            {"call": "sum_until_negative([1, 2, 3])", "expected": 6},
        ],
        "explanation": "Loop over x in nums; if x < 0: break; else total += x."
    },

    # --- mod-4-1 extra ---
    {
        "id": "prac-4-1-4", "module_id": "mod-4-1", "difficulty": "EASY",
        "question_text": "Write a function `rotate_left(nums)` that returns a new list with the first element moved to the end (return `[]` if empty).\n\nExample:\n  rotate_left([1, 2, 3, 4]) -> [2, 3, 4, 1]",
        "starter_code": "def rotate_left(nums):\n    pass\n",
        "sample_tests": [{"call": "rotate_left([1, 2, 3, 4])", "expected": [2, 3, 4, 1]}],
        "test_cases": [
            {"call": "rotate_left([1, 2, 3, 4])", "expected": [2, 3, 4, 1]},
            {"call": "rotate_left([])", "expected": []},
            {"call": "rotate_left([7])", "expected": [7]},
        ],
        "explanation": "If not nums: return []; return nums[1:] + [nums[0]]."
    },
    {
        "id": "prac-4-1-5", "module_id": "mod-4-1", "difficulty": "MEDIUM",
        "question_text": "Write a function `even_squares(nums)` that returns a list of squares of all even numbers in `nums`.\n\nExample:\n  even_squares([1, 2, 3, 4]) -> [4, 16]",
        "starter_code": "def even_squares(nums):\n    pass\n",
        "sample_tests": [{"call": "even_squares([1, 2, 3, 4])", "expected": [4, 16]}],
        "test_cases": [
            {"call": "even_squares([1, 2, 3, 4])", "expected": [4, 16]},
            {"call": "even_squares([1, 3, 5])", "expected": []},
        ],
        "explanation": "Return [x ** 2 for x in nums if x % 2 == 0]."
    },

    # --- mod-4-2 extra ---
    {
        "id": "prac-4-2-4", "module_id": "mod-4-2", "difficulty": "EASY",
        "question_text": "Write a function `sum_tuple(t)` that returns the sum of all numbers in tuple `t`.\n\nExample:\n  sum_tuple((3, 7, 10)) -> 20",
        "starter_code": "def sum_tuple(t):\n    pass\n",
        "sample_tests": [{"call": "sum_tuple((3, 7, 10))", "expected": 20}],
        "test_cases": [
            {"call": "sum_tuple((3, 7, 10))", "expected": 20},
            {"call": "sum_tuple(())", "expected": 0},
        ],
        "explanation": "Return sum(t)."
    },
    {
        "id": "prac-4-2-5", "module_id": "mod-4-2", "difficulty": "MEDIUM",
        "question_text": "Write a function `unpack_ends(items)` that unpacks a non-empty sequence into `(first, middle_list, last)` when length >= 2, e.g. `[1, 2, 3, 4] -> (1, [2, 3], 4)`.\n\nExample:\n  unpack_ends([10, 20, 30, 40]) -> (10, [20, 30], 40)",
        "starter_code": "def unpack_ends(items):\n    pass\n",
        "sample_tests": [{"call": "unpack_ends([10, 20, 30, 40])", "expected": (10, [20, 30], 40)}],
        "test_cases": [
            {"call": "unpack_ends([10, 20, 30, 40])", "expected": (10, [20, 30], 40)},
            {"call": "unpack_ends([1, 2])", "expected": (1, [], 2)},
        ],
        "explanation": "first, *middle, last = items; return (first, middle, last)."
    },

    # --- mod-4-3 extra ---
    {
        "id": "prac-4-3-4", "module_id": "mod-4-3", "difficulty": "EASY",
        "question_text": "Write a function `union_sorted(list_a, list_b)` that returns a sorted list of all unique elements present in either `list_a` or `list_b`.\n\nExample:\n  union_sorted([1, 2], [2, 3]) -> [1, 2, 3]",
        "starter_code": "def union_sorted(list_a, list_b):\n    pass\n",
        "sample_tests": [{"call": "union_sorted([1, 2], [2, 3])", "expected": [1, 2, 3]}],
        "test_cases": [
            {"call": "union_sorted([1, 2], [2, 3])", "expected": [1, 2, 3]},
            {"call": "union_sorted([], [5, 1])", "expected": [1, 5]},
        ],
        "explanation": "Return sorted(set(list_a) | set(list_b))."
    },
    {
        "id": "prac-4-3-5", "module_id": "mod-4-3", "difficulty": "MEDIUM",
        "question_text": "Write a function `is_subset_list(sub, main)` that returns `True` if every unique element in `sub` is also in `main`, else `False`.\n\nExample:\n  is_subset_list([1, 3], [1, 2, 3, 4]) -> True",
        "starter_code": "def is_subset_list(sub, main):\n    pass\n",
        "sample_tests": [{"call": "is_subset_list([1, 3], [1, 2, 3, 4])", "expected": True}],
        "test_cases": [
            {"call": "is_subset_list([1, 3], [1, 2, 3, 4])", "expected": True},
            {"call": "is_subset_list([1, 5], [1, 2, 3, 4])", "expected": False},
        ],
        "explanation": "Return set(sub).issubset(set(main))."
    },

    # --- mod-4-4 extra ---
    {
        "id": "prac-4-4-4", "module_id": "mod-4-4", "difficulty": "EASY",
        "question_text": "Write a function `merge_dicts(d1, d2)` that returns a new dictionary combining `d1` and `d2` (where `d2` overrides `d1` on duplicate keys) without mutating `d1`.\n\nExample:\n  merge_dicts({'a': 1, 'b': 2}, {'b': 9, 'c': 3}) -> {'a': 1, 'b': 9, 'c': 3}",
        "starter_code": "def merge_dicts(d1, d2):\n    pass\n",
        "sample_tests": [{"call": "merge_dicts({'a': 1, 'b': 2}, {'b': 9, 'c': 3})", "expected": {"a": 1, "b": 9, "c": 3}}],
        "test_cases": [
            {"call": "merge_dicts({'a': 1, 'b': 2}, {'b': 9, 'c': 3})", "expected": {"a": 1, "b": 9, "c": 3}},
            {"call": "merge_dicts({}, {'x': 5})", "expected": {"x": 5}},
        ],
        "explanation": "Return {**d1, **d2} or d1 | d2."
    },
    {
        "id": "prac-4-4-5", "module_id": "mod-4-4", "difficulty": "MEDIUM",
        "question_text": "Write a function `highest_scorer(scores)` that takes a non-empty dict `{name: score}` and returns the name of the student with the highest score.\n\nExample:\n  highest_scorer({'Alex': 88, 'Maya': 95, 'Sam': 91}) -> 'Maya'",
        "starter_code": "def highest_scorer(scores):\n    pass\n",
        "sample_tests": [{"call": "highest_scorer({'Alex': 88, 'Maya': 95, 'Sam': 91})", "expected": "Maya"}],
        "test_cases": [
            {"call": "highest_scorer({'Alex': 88, 'Maya': 95, 'Sam': 91})", "expected": "Maya"},
            {"call": "highest_scorer({'Leo': 70})", "expected": "Leo"},
        ],
        "explanation": "Return max(scores, key=scores.get)."
    },

    # --- mod-5-1 extra ---
    {
        "id": "prac-5-1-4", "module_id": "mod-5-1", "difficulty": "EASY",
        "question_text": "Write a function `clamp(value, low, high)` that returns `low` if `value < low`, `high` if `value > high`, otherwise `value`.\n\nExample:\n  clamp(15, 0, 10) -> 10\n  clamp(-3, 0, 10) -> 0",
        "starter_code": "def clamp(value, low, high):\n    pass\n",
        "sample_tests": [{"call": "clamp(15, 0, 10)", "expected": 10}],
        "test_cases": [
            {"call": "clamp(15, 0, 10)", "expected": 10},
            {"call": "clamp(-3, 0, 10)", "expected": 0},
            {"call": "clamp(5, 0, 10)", "expected": 5},
        ],
        "explanation": "Return max(low, min(high, value))."
    },
    {
        "id": "prac-5-1-5", "module_id": "mod-5-1", "difficulty": "EASY",
        "question_text": "Write a function `sum_and_product(a, b)` that returns a tuple `(a + b, a * b)`.\n\nExample:\n  sum_and_product(3, 4) -> (7, 12)",
        "starter_code": "def sum_and_product(a, b):\n    pass\n",
        "sample_tests": [{"call": "sum_and_product(3, 4)", "expected": (7, 12)}],
        "test_cases": [
            {"call": "sum_and_product(3, 4)", "expected": (7, 12)},
            {"call": "sum_and_product(0, 5)", "expected": (5, 0)},
        ],
        "explanation": "Return (a + b, a * b)."
    },

    # --- mod-5-2 extra ---
    {
        "id": "prac-5-2-4", "module_id": "mod-5-2", "difficulty": "MEDIUM",
        "question_text": "Write a function `join_words(*words, sep=' ')` that joins all positional `*words` using the keyword-only `sep` separator.\n\nExample:\n  join_words('a', 'b', 'c', sep='-') -> 'a-b-c'",
        "starter_code": "def join_words(*words, sep=' '):\n    pass\n",
        "sample_tests": [{"call": "join_words('a', 'b', 'c', sep='-')", "expected": "a-b-c"}],
        "test_cases": [
            {"call": "join_words('a', 'b', 'c', sep='-')", "expected": "a-b-c"},
            {"call": "join_words('hello', 'world')", "expected": "hello world"},
        ],
        "explanation": "Return sep.join(words)."
    },
    {
        "id": "prac-5-2-5", "module_id": "mod-5-2", "difficulty": "MEDIUM",
        "question_text": "Write a function `filter_above(threshold, *nums)` that returns a list of values from `*nums` strictly greater than `threshold`.\n\nExample:\n  filter_above(10, 5, 12, 8, 20) -> [12, 20]",
        "starter_code": "def filter_above(threshold, *nums):\n    pass\n",
        "sample_tests": [{"call": "filter_above(10, 5, 12, 8, 20)", "expected": [12, 20]}],
        "test_cases": [
            {"call": "filter_above(10, 5, 12, 8, 20)", "expected": [12, 20]},
            {"call": "filter_above(10)", "expected": []},
        ],
        "explanation": "Return [n for n in nums if n > threshold]."
    },

    # --- mod-5-3 extra ---
    {
        "id": "prac-5-3-4", "module_id": "mod-5-3", "difficulty": "MEDIUM",
        "question_text": "Write a recursive function `recursive_sum(nums)` that returns the sum of all numbers in list `nums` (base case: empty list returns `0`).\n\nExample:\n  recursive_sum([1, 2, 3, 4]) -> 10",
        "starter_code": "def recursive_sum(nums):\n    pass\n",
        "sample_tests": [{"call": "recursive_sum([1, 2, 3, 4])", "expected": 10}],
        "test_cases": [
            {"call": "recursive_sum([1, 2, 3, 4])", "expected": 10},
            {"call": "recursive_sum([])", "expected": 0},
        ],
        "explanation": "If not nums: return 0; return nums[0] + recursive_sum(nums[1:])."
    },
    {
        "id": "prac-5-3-5", "module_id": "mod-5-3", "difficulty": "MEDIUM",
        "question_text": "Write a recursive function `reverse_rec(s)` that returns the reversed string of `s` without using `[::-1]`.\n\nExample:\n  reverse_rec('abc') -> 'cba'",
        "starter_code": "def reverse_rec(s):\n    pass\n",
        "sample_tests": [{"call": "reverse_rec('abc')", "expected": "cba"}],
        "test_cases": [
            {"call": "reverse_rec('abc')", "expected": "cba"},
            {"call": "reverse_rec('')", "expected": ""},
        ],
        "explanation": "If len(s) <= 1: return s; return reverse_rec(s[1:]) + s[0]."
    },

    # --- mod-5-4 extra ---
    {
        "id": "prac-5-4-4", "module_id": "mod-5-4", "difficulty": "MEDIUM",
        "question_text": "Write a function `make_greeter(greeting)` that returns an inner function `greet(name)` returning `'<greeting>, <name>!'`.\n\nExample:\n  make_greeter('Hi')('Sam') -> 'Hi, Sam!'",
        "starter_code": "def make_greeter(greeting):\n    pass\n",
        "sample_tests": [{"call": "make_greeter('Hi')('Sam')", "expected": "Hi, Sam!"}],
        "test_cases": [
            {"call": "make_greeter('Hi')('Sam')", "expected": "Hi, Sam!"},
            {"call": "make_greeter('Welcome')('Alex')", "expected": "Welcome, Alex!"},
        ],
        "explanation": "Define def greet(name): return f'{greeting}, {name}!' and return greet."
    },
    {
        "id": "prac-5-4-5", "module_id": "mod-5-4", "difficulty": "MEDIUM",
        "question_text": "Write a function `make_accumulator(initial=0)` that returns a function `add(n)` using `nonlocal` to add `n` to the running total and return the updated total.\n\nExample:\n  acc = make_accumulator(5); (acc(3), acc(2)) -> (8, 10)",
        "starter_code": "def make_accumulator(initial=0):\n    pass\n",
        "sample_tests": [{"call": "(lambda a: (a(3), a(2)))(make_accumulator(5))", "expected": (8, 10)}],
        "test_cases": [
            {"call": "(lambda a: (a(3), a(2)))(make_accumulator(5))", "expected": (8, 10)},
            {"call": "(lambda a: (a(4), a(-1)))(make_accumulator())", "expected": (4, 3)},
        ],
        "explanation": "Use nonlocal total inside add(n): total += n; return total."
    },

    # --- mod-6-1 extra ---
    {
        "id": "prac-6-1-4", "module_id": "mod-6-1", "difficulty": "EASY",
        "question_text": "Write a function `pair_lists(keys, values)` using `zip` that returns a dictionary mapping each key to its corresponding value.\n\nExample:\n  pair_lists(['a', 'b'], [1, 2]) -> {'a': 1, 'b': 2}",
        "starter_code": "def pair_lists(keys, values):\n    pass\n",
        "sample_tests": [{"call": "pair_lists(['a', 'b'], [1, 2])", "expected": {"a": 1, "b": 2}}],
        "test_cases": [
            {"call": "pair_lists(['a', 'b'], [1, 2])", "expected": {"a": 1, "b": 2}},
            {"call": "pair_lists([], [])", "expected": {}},
        ],
        "explanation": "Return dict(zip(keys, values))."
    },
    {
        "id": "prac-6-1-5", "module_id": "mod-6-1", "difficulty": "EASY",
        "question_text": "Write a function `all_positive(nums)` using `all()` that returns `True` if every number in `nums` is `> 0`, else `False`.\n\nExample:\n  all_positive([1, 5, 9]) -> True\n  all_positive([1, 0, 9]) -> False",
        "starter_code": "def all_positive(nums):\n    pass\n",
        "sample_tests": [{"call": "all_positive([1, 5, 9])", "expected": True}],
        "test_cases": [
            {"call": "all_positive([1, 5, 9])", "expected": True},
            {"call": "all_positive([1, 0, 9])", "expected": False},
        ],
        "explanation": "Return all(x > 0 for x in nums)."
    },

    # --- mod-6-2 extra ---
    {
        "id": "prac-6-2-4", "module_id": "mod-6-2", "difficulty": "MEDIUM",
        "question_text": "Define a class `BankAccount` with `__init__(self, balance=0)`, `deposit(self, amount)` (adds to balance), and `withdraw(self, amount)` (subtracts if `amount <= balance` and returns `True`, else returns `False`).\n\nExample:\n  acc = BankAccount(100); acc.withdraw(40) -> True; acc.balance -> 60",
        "starter_code": "class BankAccount:\n    def __init__(self, balance=0):\n        pass\n    def deposit(self, amount):\n        pass\n    def withdraw(self, amount):\n        pass\n",
        "sample_tests": [{"call": "(lambda a: (a.deposit(50), a.withdraw(120), a.balance))(BankAccount(100))", "expected": (None, True, 30)}],
        "test_cases": [
            {"call": "(lambda a: (a.withdraw(40), a.balance))(BankAccount(100))", "expected": (True, 60)},
            {"call": "(lambda a: (a.withdraw(200), a.balance))(BankAccount(100))", "expected": (False, 100)},
        ],
        "explanation": "Store self.balance = balance; in withdraw check if amount <= self.balance."
    },
    {
        "id": "prac-6-2-5", "module_id": "mod-6-2", "difficulty": "EASY",
        "question_text": "Define a class `Circle` with class attribute `pi = 3.14`, `__init__(self, radius)`, and `area(self)` returning `round(self.pi * self.radius ** 2, 2)`.\n\nExample:\n  Circle(2).area() -> 12.56",
        "starter_code": "class Circle:\n    pi = 3.14\n    def __init__(self, radius):\n        pass\n    def area(self):\n        pass\n",
        "sample_tests": [{"call": "Circle(2).area()", "expected": 12.56}],
        "test_cases": [
            {"call": "Circle(2).area()", "expected": 12.56},
            {"call": "Circle(1).area()", "expected": 3.14},
        ],
        "explanation": "Store self.radius = radius and return round(self.pi * self.radius ** 2, 2)."
    },

    # --- mod-6-3 extra ---
    {
        "id": "prac-6-3-4", "module_id": "mod-6-3", "difficulty": "MEDIUM",
        "question_text": "Define `Shape` with `area(self)` returning `0`, and subclass `Square(Shape)` with `__init__(self, side)` overriding `area(self)` to return `side * side`.\n\nExample:\n  Square(5).area() -> 25",
        "starter_code": "class Shape:\n    def area(self):\n        pass\n\nclass Square(Shape):\n    def __init__(self, side):\n        pass\n    def area(self):\n        pass\n",
        "sample_tests": [{"call": "Square(5).area()", "expected": 25}],
        "test_cases": [
            {"call": "Square(5).area()", "expected": 25},
            {"call": "isinstance(Square(5), Shape)", "expected": True},
        ],
        "explanation": "Shape.area returns 0; Square stores self.side = side and returns self.side * self.side."
    },
    {
        "id": "prac-6-3-5", "module_id": "mod-6-3", "difficulty": "MEDIUM",
        "question_text": "Define `Wallet` with `__init__(self, amount)` storing private-style `__amount` and a getter `get_balance(self)` returning it.\n\nExample:\n  Wallet(50).get_balance() -> 50",
        "starter_code": "class Wallet:\n    def __init__(self, amount):\n        pass\n    def get_balance(self):\n        pass\n",
        "sample_tests": [{"call": "Wallet(50).get_balance()", "expected": 50}],
        "test_cases": [
            {"call": "Wallet(50).get_balance()", "expected": 50},
            {"call": "Wallet(0).get_balance()", "expected": 0},
        ],
        "explanation": "Set self.__amount = amount in __init__ and return self.__amount in get_balance."
    },

    # --- mod-6-4 extra ---
    {
        "id": "prac-6-4-4", "module_id": "mod-6-4", "difficulty": "MEDIUM",
        "question_text": "Write a function `safe_dict_get(d, key)` that returns `d[key]` inside a `try` block, catching `KeyError` and returning `'NOT_FOUND'`.\n\nExample:\n  safe_dict_get({'a': 1}, 'b') -> 'NOT_FOUND'",
        "starter_code": "def safe_dict_get(d, key):\n    pass\n",
        "sample_tests": [{"call": "safe_dict_get({'a': 1}, 'b')", "expected": "NOT_FOUND"}],
        "test_cases": [
            {"call": "safe_dict_get({'a': 1}, 'a')", "expected": 1},
            {"call": "safe_dict_get({'a': 1}, 'b')", "expected": "NOT_FOUND"},
        ],
        "explanation": "Use try: return d[key] except KeyError: return 'NOT_FOUND'."
    },
    {
        "id": "prac-6-4-5", "module_id": "mod-6-4", "difficulty": "MEDIUM",
        "question_text": "Write a function `require_positive(n)` that raises `ValueError('Must be positive')` if `n <= 0`, otherwise returns `n`.\n\nExample:\n  require_positive(5) -> 5",
        "starter_code": "def require_positive(n):\n    pass\n",
        "sample_tests": [{"call": "require_positive(5)", "expected": 5}],
        "test_cases": [
            {"call": "require_positive(5)", "expected": 5},
            {"call": "require_positive(1)", "expected": 1},
        ],
        "explanation": "If n <= 0: raise ValueError('Must be positive'); return n."
    },

    # --- mod-6-5 extra ---
    {
        "id": "prac-6-5-4", "module_id": "mod-6-5", "difficulty": "EASY",
        "question_text": "Write a function `is_weekend(date_str)` that parses `'YYYY-MM-DD'` and returns `True` if the day is Saturday (5) or Sunday (6), else `False`.\n\nExample:\n  is_weekend('2026-12-05') -> True",
        "starter_code": "from datetime import datetime\n\ndef is_weekend(date_str):\n    pass\n",
        "sample_tests": [{"call": "is_weekend('2026-12-05')", "expected": True}],
        "test_cases": [
            {"call": "is_weekend('2026-12-05')", "expected": True},
            {"call": "is_weekend('2026-12-02')", "expected": False},
        ],
        "explanation": "Return datetime.strptime(date_str, '%Y-%m-%d').weekday() >= 5."
    },
    {
        "id": "prac-6-5-5", "module_id": "mod-6-5", "difficulty": "EASY",
        "question_text": "Write a function `extract_year_month(date_str)` that parses `'YYYY-MM-DD'` and returns `(year, month)` as integers.\n\nExample:\n  extract_year_month('2026-12-02') -> (2026, 12)",
        "starter_code": "from datetime import datetime\n\ndef extract_year_month(date_str):\n    pass\n",
        "sample_tests": [{"call": "extract_year_month('2026-12-02')", "expected": (2026, 12)}],
        "test_cases": [
            {"call": "extract_year_month('2026-12-02')", "expected": (2026, 12)},
            {"call": "extract_year_month('2025-01-15')", "expected": (2025, 1)},
        ],
        "explanation": "dt = datetime.strptime(date_str, '%Y-%m-%d'); return (dt.year, dt.month)."
    },
]
