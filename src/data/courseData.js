// Academic Course Data Definition for EduMind AI Frontend
// Automatically aligned with the 44-Page Python Complete Syllabus

export const COURSE_CS101_FE = {
  "id": "python-cs101",
  "code": "CS101",
  "title": "Python Programming Fundamentals",
  "subtitle": "Comprehensive Academic Foundations & Applied Problem Solving",
  "description": "An exhaustive, rigorous university-level introduction to Python programming, data structures, object-oriented systems, and software engineering principles aligned with the complete syllabus.",
  "instructor": "Dr. Sarah Chen & EduMind AI Academic Team",
  "totalUnits": 6,
  "totalModules": 23,
  "totalLessons": 23,
  "estimatedHours": 60,
  "units": [
    {
      "id": "unit-1",
      "unitNumber": 1,
      "title": "Python Fundamentals & Core Data Types",
      "description": "Core building blocks from the syllabus: execution model, standard input/output, comments, primitive data types (str, int, float, bool), arithmetic calculations, compound assignment, and floating point approximation.",
      "estimatedHours": 8,
      "learningObjectives": [
        "Master Python line-by-line interpretation, comments (#), print() and input()",
        "Identify and work with core data types: String, Integer, Float, and Boolean",
        "Apply arithmetic (+, -, *, /, %, **, //) and compound assignment operators",
        "Understand IEEE-754 floating point approximations and roundoff errors"
      ],
      "modules": [
        {
          "id": "mod-1-1",
          "moduleNumber": 1,
          "title": "Introduction, Environment & Standard I/O",
          "lessons": [
            {
              "id": "les-1-1-1",
              "title": "Python Execution, Comments & I/O Basics",
              "objective": "Understand how Python interprets code line by line, use comments effectively, and interact via print() and input().",
              "explanation": "## Understanding Python: The Interpreter, Comments & Communication\n\n### 1. Intuitive Mental Model: How Python Thinks\nImagine giving instructions to a fast, reliable assistant. In traditional compiled languages (like C++ or Java), you must write the entire book of instructions and compile it all at once into machine code before running. If there is even one small typo on page 50, the program refuses to start.\n\nPython works differently \u2014 it is an **Interpreted Language**:\n- Python uses an **Interpreter** that reads your script like a chef reading a recipe: **one line at a time from top to bottom**.\n- It translates and executes each instruction on the spot.\n- **Why this matters:** If lines 1 to 3 are valid, Python executes them immediately. If line 4 contains a syntax error, lines 1 through 3 will already have executed! This makes Python conversational, interactive, and ideal for learning.\n\n---\n\n### 2. Leaving Notes for Developers: Comments (`#`)\nSoftware engineering is a team sport, and code is read far more often than it is written. Comments are your way of explaining the \"Why\" behind your logic.\n\n> **Core Syllabus Rule:** A comment starts with a hash symbol `#`. It can be written on its own dedicated line or inline at the end of a line of code.\n\n```python\n# This is a full-line comment explaining the logic below\nusername = \"Ajay\"  # This is an inline comment next to code\n```\n- **Behind the scenes:** When Python sees `#`, it ignores everything from that character to the end of the line. It has zero performance impact.\n\n---\n\n### 3. Displaying Output on Screen: `print()`\nThe `print()` function is Python's standard output voice. It displays text, numbers, and evaluated expressions directly in the console.\n\n#### Key Execution Behaviors:\n1. **Printing Text:** Strings must be wrapped in quotes (`'...'` or `\"...\"`).\n   ```python\n   print(\"Welcome to EduMind Python CS101!\")\n   ```\n2. **Printing Multiple Values:** Separate arguments with a comma `,`. Python automatically inserts a single space between them:\n   ```python\n   username = \"Ajay\"\n   print(\"Logged in user:\", username)  # Output: Logged in user: Ajay\n   ```\n3. **Inline Calculations:** Math expressions are evaluated before printing:\n   ```python\n   score1 = 45\n   score2 = 48\n   print(\"Total score is:\", score1 + score2)  # Output: Total score is: 93\n   ```\n\n---\n\n### 4. Interacting with Users: `input()`\nThe `input()` function pauses program execution and waits for the user to type something and press Enter.\n\n```python\nusername = input()  # User types: Ajay\nprint(username)     # Output: Ajay\n```\n\n#### \u26a0\ufe0f The Number #1 Beginner Trap with `input()`:\n> **Non-Negotiable Rule:** The `input()` function **ALWAYS returns a String (`str`)**, even if the user types digits like `42` or `100`!\n\nIf a user enters `10` and you try to add `5`:\n```python\nage = input()   # User types: 10 -> age holds the string \"10\"\n# age + 5       -> \ud83d\udca5 TypeError: can only concatenate str (not \"int\") to str!\n```\n\n#### The Solution: Explicit Typecasting (`int()` / `float()`)\nTo perform mathematical calculations on input, explicitly convert the string to a number:\n- `int(input())` \u2014 Converts input to an Integer (whole number).\n- `float(input())` \u2014 Converts input to a Float (decimal number).\n\n```python\nuser_input_years = \"4\"\nyears = int(user_input_years)               # Converted to integer 4\nprint(\"Graduation in months:\", years * 12)  # Output: 48\n```\n\n---\n\n### \ud83d\udca1 Key Takeaway Checklist\n1. Python executes sequentially **line by line** from top to bottom.\n2. Comments (`#`) are ignored by Python and exist purely for human comprehension.\n3. `print()` automatically inserts spaces between comma-separated values.\n4. `input()` **always** returns a string (`str`); wrap it with `int()` or `float()` to do calculations.",
              "exampleCode": "# Input and Output Basics\nprint(\"Welcome to EduMind Python CS101!\")\n\n# Variables & print demonstration\nusername = \"Ajay\"\nprint(\"Logged in user:\", username)\n\n# Calculations inside print\nscore_part1 = 45\nscore_part2 = 48\ntotal_score = score_part1 + score_part2\nprint(\"Total score is:\", total_score)",
              "guidedPractice": "Write code to assign your favorite movie and release year to variables, then print: 'Movie: [name] | Year: [year]'.",
              "independentPractice": "Create a program that converts an entered string '25' into an integer, multiplies it by 4, and prints the result.",
              "quickCheck": {
                "question": "What data type does the built-in input() function always return in Python?",
                "options": [
                  "Integer (int)",
                  "Float (float)",
                  "String (str)",
                  "Depends on the entered characters"
                ],
                "answer": "String (str)"
              },
              "questions": [
                {
                  "question": "What data type does the built-in input() function always return in Python?",
                  "options": [
                    "Integer (int)",
                    "Float (float)",
                    "String (str)",
                    "Depends on the entered characters"
                  ],
                  "answer": "String (str)",
                  "explanation": ""
                },
                {
                  "question": "What type of language is Python?",
                  "options": [
                    "Compiled",
                    "Interpreted",
                    "Assembly",
                    "Machine language"
                  ],
                  "answer": "Interpreted",
                  "explanation": "Python is an interpreted language \u2014 code is executed line by line by the Python interpreter."
                },
                {
                  "question": "Which function is used to display output in Python?",
                  "options": [
                    "echo()",
                    "print()",
                    "display()",
                    "write()"
                  ],
                  "answer": "print()",
                  "explanation": "The print() function outputs text or values to the console."
                },
                {
                  "question": "What is the correct file extension for Python files?",
                  "options": [
                    ".python",
                    ".pt",
                    ".py",
                    ".pn"
                  ],
                  "answer": ".py",
                  "explanation": "Python source files use the .py extension."
                },
                {
                  "question": "What does the following code print?\n\nx = 10\nprint(x + 5)",
                  "options": [
                    "x + 5",
                    "105",
                    "15",
                    "Error"
                  ],
                  "answer": "15",
                  "explanation": "x is 10, so x + 5 evaluates to 15."
                },
                {
                  "question": "Python code is executed from top to bottom, line by line.",
                  "options": [
                    "True",
                    "False"
                  ],
                  "answer": "True",
                  "explanation": "Python is interpreted sequentially from top to bottom."
                },
                {
                  "question": "Which of the following is NOT a valid Python comment?",
                  "options": [
                    "# This is a comment",
                    "// This is a comment",
                    "'''This is a comment'''",
                    "\"\"\"This is a comment\"\"\""
                  ],
                  "answer": "// This is a comment",
                  "explanation": "Python uses # for single-line comments and triple quotes for multi-line. // is used in C/Java."
                },
                {
                  "question": "What is the output?\n\nprint(type(42))",
                  "options": [
                    "int",
                    "<class 'int'>",
                    "42",
                    "type"
                  ],
                  "answer": "<class 'int'>",
                  "explanation": "The type() function returns the type object, which prints as <class 'int'>."
                },
                {
                  "question": "Which symbol is used for single-line comments in Python?",
                  "options": [
                    "//",
                    "#",
                    "/*",
                    "--"
                  ],
                  "answer": "#",
                  "explanation": "The hash symbol (#) is used for single-line comments in Python."
                },
                {
                  "question": "What will this code produce?\n\nprint('Hello' + ' ' + 'World')",
                  "options": [
                    "HelloWorld",
                    "Hello World",
                    "Hello + World",
                    "Error"
                  ],
                  "answer": "Hello World",
                  "explanation": "String concatenation with + joins strings together."
                },
                {
                  "question": "What happens if you try to run Python code with a syntax error?",
                  "options": [
                    "It runs with warnings",
                    "It skips the error line",
                    "It raises a SyntaxError",
                    "It auto-corrects"
                  ],
                  "answer": "It raises a SyntaxError",
                  "explanation": "Python raises a SyntaxError before execution if the code has invalid syntax."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-1-1",
            "title": "Module 1 Quiz: Python Introduction & I/O",
            "questions_count": 5
          }
        },
        {
          "id": "mod-1-2",
          "moduleNumber": 2,
          "title": "Core Primitive Data Types",
          "lessons": [
            {
              "id": "les-1-2-1",
              "title": "Primitive Data Types (str, int, float, bool)",
              "objective": "Identify, instantiate, and verify the four foundational primitive data types in Python.",
              "explanation": "### 1. Data Types in Python\nIn programming languages, every value or data item has an associated type known as its **data type**. The data type tells Python what operations can be performed on the value and how much memory to allocate.\n\nPython provides four foundational primitive data types:\n\n| Data Type | Description | PDF Examples | Additional Examples |\n|---|---|---|---|\n| **String (`str`)** | A stream of characters enclosed within quotes (single `'...'` or double `\"...\"`). | `\"Hello World!\"`, `\"1234\"` | `'Python 3'`, `\"admin@edumind.ai\"` |\n| **Integer (`int`)** | All numbers (positive, negative, and zero) without any fractional or decimal part. | `...-3, -2, -1, 0, 1, 2, 3...` | `100`, `-500`, `0` |\n| **Float (`float`)** | Any number containing a decimal point. | `24.3, 345.210, -321.86` | `0.0`, `19.99`, `-0.75` |\n| **Boolean (`bool`)** | Anything taking one of two possible truth values: `True` or `False`. | `True`, `False` | `is_active = True`, `5 > 10` (evaluates to `False`) |\n\n---\n\n### 2. Checking Types with `type()`\nThe built-in `type()` function reveals the exact class of any object in Python:\n```python\nprint(type(\"Hello\"))  # <class 'str'>\nprint(type(42))       # <class 'int'>\nprint(type(3.1415))   # <class 'float'>\nprint(type(True))     # <class 'bool'>\n```\n\n---\n\n### 3. Object Identity & `id()`\nIn Python, **everything is an object** (integers, strings, booleans, even functions). Every object has:\n1. A **Value** (e.g., `42`)\n2. A **Type** (e.g., `int`)\n3. A unique **Identity (`id`)**, which corresponds to its memory location:\n```python\nx = 100\nprint(\"Object memory ID:\", id(x))\n```\n\n---\n\n### 4. Dynamic Binding\nVariables in Python are reference tags bound to objects in memory. You can reassign a variable from one data type to another without error:\n```python\nval = 100        # val references an integer\nval = \"Now text\" # val dynamically rebinds to a string\n```",
              "exampleCode": "# Primitive Data Types Verification\ngreeting = \"Hello World!\"\ncount = 1234\ntemperature = 24.3\nis_valid = True\n\nprint(greeting, \"->\", type(greeting))\nprint(count, \"->\", type(count))\nprint(temperature, \"->\", type(temperature))\nprint(is_valid, \"->\", type(is_valid))\n\n# Checking object IDs\nprint(\"Memory ID of greeting:\", id(greeting))",
              "guidedPractice": "Create four variables representing a product name, quantity in stock, unit price, and is_available flag. Print their types.",
              "independentPractice": "Assign x = '500' and y = 500. Verify with type() and print whether type(x) == type(y).",
              "quickCheck": {
                "question": "Which of the following values represents a Boolean data type in Python?",
                "options": [
                  "\"True\"",
                  "true",
                  "True",
                  "1"
                ],
                "answer": "True"
              },
              "questions": [
                {
                  "question": "Which of the following values represents a Boolean data type in Python?",
                  "options": [
                    "\"True\"",
                    "true",
                    "True",
                    "1"
                  ],
                  "answer": "True",
                  "explanation": ""
                },
                {
                  "question": "What is the type of x after: x = 5.0?",
                  "options": [
                    "int",
                    "float",
                    "str",
                    "bool"
                  ],
                  "answer": "float",
                  "explanation": "5.0 has a decimal point, making it a float."
                },
                {
                  "question": "Which of the following creates a boolean variable?",
                  "options": [
                    "x = 'True'",
                    "x = 1",
                    "x = True",
                    "x = true"
                  ],
                  "answer": "x = True",
                  "explanation": "Python booleans are True and False (capitalized). 'True' is a string, true is undefined."
                },
                {
                  "question": "What is the output?\n\nx = '10'\ny = 5\nprint(x + str(y))",
                  "options": [
                    "15",
                    "105",
                    "'105'",
                    "Error"
                  ],
                  "answer": "105",
                  "explanation": "x is string '10', str(y) is string '5'. String concatenation gives '105'."
                },
                {
                  "question": "What does int('42') return?",
                  "options": [
                    "'42'",
                    "42",
                    "42.0",
                    "Error"
                  ],
                  "answer": "42",
                  "explanation": "int() converts a string of digits to an integer."
                },
                {
                  "question": "What is the output?\n\na = 10\nb = a\na = 20\nprint(b)",
                  "options": [
                    "10",
                    "20",
                    "Error",
                    "None"
                  ],
                  "answer": "10",
                  "explanation": "b was assigned the value 10. Changing a to 20 does not affect b (integers are immutable)."
                },
                {
                  "question": "In Python, variable names are case-sensitive.",
                  "options": [
                    "True",
                    "False"
                  ],
                  "answer": "True",
                  "explanation": "myVar and myvar are different variables in Python."
                },
                {
                  "question": "Which is NOT a valid variable name in Python?",
                  "options": [
                    "_score",
                    "my_var",
                    "2nd_place",
                    "firstName"
                  ],
                  "answer": "2nd_place",
                  "explanation": "Variable names cannot start with a digit in Python."
                },
                {
                  "question": "What is the output?\n\nprint(type(True))",
                  "options": [
                    "<class 'bool'>",
                    "<class 'int'>",
                    "True",
                    "bool"
                  ],
                  "answer": "<class 'bool'>",
                  "explanation": "True is a boolean, so type() returns <class 'bool'>."
                },
                {
                  "question": "What type does input() return by default?",
                  "options": [
                    "int",
                    "float",
                    "str",
                    "bool"
                  ],
                  "answer": "str",
                  "explanation": "The input() function always returns a string, regardless of what the user types."
                },
                {
                  "question": "What is the result of float('3') + int(2.9)?",
                  "options": [
                    "5.0",
                    "5.9",
                    "5",
                    "Error"
                  ],
                  "answer": "5.0",
                  "explanation": "float('3') = 3.0, int(2.9) = 2 (truncates). 3.0 + 2 = 5.0."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-1-2",
            "title": "Module 2 Quiz: Primitive Types",
            "questions_count": 5
          }
        },
        {
          "id": "mod-1-3",
          "moduleNumber": 3,
          "title": "Calculations & Operators",
          "lessons": [
            {
              "id": "les-1-3-1",
              "title": "Arithmetic Calculations & Compound Assignment",
              "objective": "Master Python arithmetic operations, floor division, exponentiation, compound assignment, and floating point approximations.",
              "explanation": "### 1. Calculations in Python (Arithmetic Operators)\nPython supports all standard mathematical operations with intuitive operators:\n\n| Operator | Operation | Syllabus Rule & Behavior | Example | Output |\n|---|---|---|---|---|\n| `+` | **Addition** | Sums numbers; concatenates strings | `2 + 5` / `1 + 1.5` | `7` / `2.5` |\n| `-` | **Subtraction** | Finds difference between values | `5 - 2` | `3` |\n| `*` | **Multiplication** | Multiplies numbers; repeats strings | `2 * 5` / `5 * 0.5` | `10` / `2.5` |\n| `/` | **Division** | Always produces a **float**, even for whole numbers! | `80 / 5` | `16.0` |\n| `%` | **Modulus** | Returns the **remainder** of division | `7 % 2` | `1` |\n| `**` | **Exponent** | Raises number $a$ to power $b$ ($a^b$) | `7 ** 2` | `49` |\n| `//` | **Floor Division** | Returns integral part of quotient (discards remainder) | `13 // 5` | `2` |\n\n---\n\n### 2. Compound Assignment Operators\nCompound assignment operators combine an arithmetic operation with assignment to modify a variable in-place:\n```python\na = 10\na += 1   # Equivalent to: a = a + 1 -> 11\na -= 2   # Equivalent to: a = a - 2 -> 9\na *= 3   # Equivalent to: a = a * 3 -> 27\na /= 2   # Equivalent to: a = a / 2 -> 13.5 (becomes float)\na %= 2   # Equivalent to: a = a % 2 -> 1.5\n```\n\n---\n\n### 3. Floating Point Approximation & Precision Errors\nIn computers, decimal numbers (floating point values) are stored in binary base-2 representation (IEEE 754 standard). Many decimal fractions (like $0.1$ or $0.2$) cannot be represented exactly in binary, leading to subtle approximation errors.\n\n- **Approximation Behavior**:\n  ```python\n  print(0.1 + 0.2)  # Output: 0.30000000000000004\n  ```\n- **Unexpected Equality Check**:\n  ```python\n  print((0.1 + 0.2) == 0.3)  # Output: False!\n  ```\n- **Best Practice Solution**: When comparing floats, use `round()` or `math.isclose()`:\n  ```python\n  print(round(0.1 + 0.2, 2) == round(0.3, 2))  # True\n  ```",
              "exampleCode": "# Arithmetic Calculations\nprint(\"Addition (2 + 5):\", 2 + 5)\nprint(\"Float Addition (1 + 1.5):\", 1 + 1.5)\nprint(\"Division (80 / 5):\", 80 / 5)\nprint(\"Modulus remainder (7 % 2):\", 7 % 2)\nprint(\"Exponent (7 ** 2):\", 7 ** 2)\nprint(\"Floor division (13 // 5):\", 13 // 5)\n\n# Compound assignment demo\na = 10\na += 1\nprint(\"After a += 1:\", a)\na -= 2\nprint(\"After a -= 2:\", a)\n\n# Floating point precision demonstration\nprint(\"0.1 + 0.2 =\", 0.1 + 0.2)\nprint(\"(0.1 + 0.2) == 0.3 is:\", (0.1 + 0.2) == 0.3)",
              "guidedPractice": "Write an expression using // and % to convert 130 minutes into hours and remaining minutes.",
              "independentPractice": "Calculate the compound interest formula result: principal * ((1 + rate) ** time) for principal=1000, rate=0.05, time=3.",
              "quickCheck": {
                "question": "What is the exact result of 17 // 4 and 17 % 4 in Python?",
                "options": [
                  "4 and 1",
                  "4.25 and 1",
                  "4 and 0.25",
                  "3 and 5"
                ],
                "answer": "4 and 1"
              },
              "questions": [
                {
                  "question": "What is the exact result of 17 // 4 and 17 % 4 in Python?",
                  "options": [
                    "4 and 1",
                    "4.25 and 1",
                    "4 and 0.25",
                    "3 and 5"
                  ],
                  "answer": "4 and 1",
                  "explanation": ""
                },
                {
                  "question": "What is the result of 15 // 4 in Python?",
                  "options": [
                    "3.75",
                    "3",
                    "4",
                    "3.0"
                  ],
                  "answer": "3",
                  "explanation": "// is integer (floor) division, so 15 // 4 = 3."
                },
                {
                  "question": "What operator is used for exponentiation in Python?",
                  "options": [
                    "^",
                    "**",
                    "exp()",
                    "//"
                  ],
                  "answer": "**",
                  "explanation": "The ** operator raises a number to a power (e.g., 2**3 = 8)."
                },
                {
                  "question": "What is the output?\n\nprint(17 % 5)",
                  "options": [
                    "3",
                    "3.4",
                    "2",
                    "12"
                  ],
                  "answer": "2",
                  "explanation": "% is the modulo operator. 17 divided by 5 is 3 remainder 2."
                },
                {
                  "question": "What is the output?\n\nx = 10\nprint(x > 5 and x < 20)",
                  "options": [
                    "True",
                    "False",
                    "10",
                    "Error"
                  ],
                  "answer": "True",
                  "explanation": "Both conditions are true: 10 > 5 is True, 10 < 20 is True. True and True = True."
                },
                {
                  "question": "What is the output?\n\nprint(2 + 3 * 4 - 1)",
                  "options": [
                    "19",
                    "13",
                    "20",
                    "14"
                  ],
                  "answer": "13",
                  "explanation": "Operator precedence: 3*4=12, then 2+12-1=13."
                },
                {
                  "question": "The expression 'not True' evaluates to False.",
                  "options": [
                    "True",
                    "False"
                  ],
                  "answer": "True",
                  "explanation": "The not operator inverts the boolean value."
                },
                {
                  "question": "Which comparison operator checks for equality?",
                  "options": [
                    "=",
                    "==",
                    "!=",
                    "==="
                  ],
                  "answer": "==",
                  "explanation": "== checks equality. = is assignment. != checks inequality. === doesn't exist in Python."
                },
                {
                  "question": "What is the output?\n\nprint(10 / 3)",
                  "options": [
                    "3",
                    "3.33",
                    "3.3333333333333335",
                    "3.0"
                  ],
                  "answer": "3.3333333333333335",
                  "explanation": "/ always returns a float in Python 3. 10/3 = 3.3333333333333335."
                },
                {
                  "question": "What is the result of: True or False?",
                  "options": [
                    "True",
                    "False",
                    "None",
                    "Error"
                  ],
                  "answer": "True",
                  "explanation": "'or' returns True if at least one operand is True."
                },
                {
                  "question": "What is the output?\n\nx = 5\nx += 3\nx *= 2\nprint(x)",
                  "options": [
                    "16",
                    "11",
                    "13",
                    "10"
                  ],
                  "answer": "16",
                  "explanation": "x starts at 5. x += 3 makes x = 8. x *= 2 makes x = 16."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-1-3",
            "title": "Module 3 Quiz: Arithmetic & Operators",
            "questions_count": 5
          }
        }
      ]
    },
    {
      "id": "unit-2",
      "unitNumber": 2,
      "title": "Working with Strings & Formatting",
      "description": "Exhaustive string mastery from the syllabus: single/double quotes, escape characters, concatenation, repetition, len(), zero-based indexing, slicing (start/end/step, negative indices, string reversal), membership checks (in / not in), 11 core string methods, and string formatting (placeholders, numbered, named).",
      "estimatedHours": 9,
      "learningObjectives": [
        "Use single and double quotes, and handle escape sequences (\\n, \\t, \\\\, \\', \\\")",
        "Perform concatenation (+), repetition (*), and calculate length using len()",
        "Master forward indexing, negative indexing, slicing [:], and string reversal [::-1]",
        "Check membership with 'in' and 'not in' operators",
        "Apply string methods: isdigit, strip, replace, startswith, endswith, upper, lower, split, join",
        "Format strings using placeholders {}, numbered indices {0}, and keyword arguments {name}"
      ],
      "modules": [
        {
          "id": "mod-2-1",
          "moduleNumber": 1,
          "title": "String Indexing, Slicing & Operations",
          "lessons": [
            {
              "id": "les-2-1-1",
              "title": "String Indexing, Slicing & Reversing",
              "objective": "Access individual characters via index, slice substrings using start:end:step, reverse strings, and test membership.",
              "explanation": "### 1. String Basics: Quotes & Operations\nA string is a stream of characters enclosed within quotes. Python allows either single quotes (`'Cricket'`) or double quotes (`\"Cricket\"`).\n\n- **String Concatenation (`+`)**: Joining strings together.\n  ```python\n  a = \"Hello\" + \" \" + \"World\"\n  print(a)  # Hello World\n  ```\n- **String Repetition (`*`)**: Repeats strings any requested number of times.\n  ```python\n  a = \"$\" * 10\n  print(a)  # $$$$$$$$$$\n  ```\n- **Length of String (`len()`)**: Returns the exact character count (including spaces and punctuation).\n  ```python\n  username = \"Ravi\"\n  print(len(username))  # 4\n  ```\n\n---\n\n### 2. String Indexing (Zero-Based & Negative)\nIndividual characters in a string can be accessed using their position (index).\n- **Forward Indexing**: Starts from `0` at the very first character.\n  ```python\n  username = \"Ravi\"\n  print(username[0])  # 'R'\n  print(username[3])  # 'i'\n  ```\n- **Negative Indexing**: Starts from `-1` at the end of the string.\n  ```python\n  print(username[-1])  # 'i' (last character)\n  print(username[-4])  # 'R'\n  ```\n\n---\n\n### 3. String Slicing (`[start:end:step]`)\nObtaining a contiguous subpart of a string is called **string slicing**.\n- **Rule**: Starts from `start_index` and stops before `end_index` (**`end_index` is never included!**).\n  ```python\n  message = \"Hi Ravi\"\n  print(message[3:7])  # 'Ravi'\n  ```\n- **Slicing to End (`[start:]`)**: Omitting the end index slices all the way to the end.\n  ```python\n  print(message[3:])   # 'Ravi'\n  ```\n- **Slicing from Start (`[:end]`)**: Omitting the start index begins slicing from index `0`.\n  ```python\n  print(message[:2])   # 'Hi'\n  ```\n- **Negative Slicing**: Using negative indices to slice from the right.\n  ```python\n  b = \"Hello, World!\"\n  print(b[-5:-2])      # 'orl'\n  ```\n- **Reversing a String (`[::-1]`)**: Using extended slice operator with step `-1`.\n  ```python\n  txt = \"Hello World\"\n  print(txt[::-1])     # 'dlroW olleH'\n  ```\n\n---\n\n### 4. Membership Check in Strings (`in` / `not in`)\nDetermine whether a substring exists within a target string:\n```python\nlanguage = \"Python\"\nprint(\"P\" in language)      # True\nprint(\"P\" not in language)  # False\nprint(\"th\" in language)     # True\n```",
              "exampleCode": "# String Concatenation & Repetition\na = \"Hello\" + \" \" + \"World\"\nprint(\"Concatenated:\", a)\nprint(\"Repetition:\", \"$\" * 10)\n\n# Indexing & Length\nusername = \"Ravi\"\nprint(\"Length of Ravi:\", len(username))\nprint(\"First letter username[0]:\", username[0])\n\n# Slicing & Reversing\nmessage = \"Hi Ravi\"\nprint(\"message[3:7]:\", message[3:7])\nprint(\"message[3:]:\", message[3:])\nprint(\"message[:2]:\", message[:2])\n\nb = \"Hello, World!\"\nprint(\"b[-5:-2]:\", b[-5:-2])\n\ntxt = \"Hello World\"\nprint(\"Reversed txt[::-1]:\", txt[::-1])\n\n# Membership operators\nlanguage = \"Python\"\nprint(\"'P' in language:\", \"P\" in language)\nprint(\"'P' not in language:\", \"P\" not in language)",
              "guidedPractice": "Given text = 'DataStructures', slice 'Data', 'Structures', and print the word backwards.",
              "independentPractice": "Write code to check if a word is a palindrome (reads identically forwards and backwards) using slicing.",
              "quickCheck": {
                "question": "What is the output of 'Python'[1:4] in Python?",
                "options": [
                  "'Pyt'",
                  "'yth'",
                  "'ytho'",
                  "'Pyth'"
                ],
                "answer": "'yth'"
              },
              "questions": [
                {
                  "question": "What is the output of 'Python'[1:4] in Python?",
                  "options": [
                    "'Pyt'",
                    "'yth'",
                    "'ytho'",
                    "'Pyth'"
                  ],
                  "answer": "'yth'",
                  "explanation": ""
                },
                {
                  "question": "Which keyword is used for secondary condition checks in Python?",
                  "options": [
                    "elseif",
                    "else if",
                    "elif",
                    "case"
                  ],
                  "answer": "elif",
                  "explanation": "Python uses elif (short for else if) for additional conditions."
                },
                {
                  "question": "What must an if statement condition evaluate to?",
                  "options": [
                    "A number",
                    "A string",
                    "A boolean expression",
                    "An integer"
                  ],
                  "answer": "A boolean expression",
                  "explanation": "if statements evaluate the truthiness of their condition expression."
                },
                {
                  "question": "What is the output?\n\nscore = 85\nif score >= 90:\n    grade = 'A'\nelif score >= 80:\n    grade = 'B'\nelse:\n    grade = 'C'\nprint(grade)",
                  "options": [
                    "A",
                    "B",
                    "C",
                    "Error"
                  ],
                  "answer": "B",
                  "explanation": "85 is not >= 90 but is >= 80, so the elif branch executes."
                },
                {
                  "question": "What is the output?\n\nx = 0\nif x:\n    print('Yes')\nelse:\n    print('No')",
                  "options": [
                    "Yes",
                    "No",
                    "0",
                    "Error"
                  ],
                  "answer": "No",
                  "explanation": "0 is falsy in Python, so the else branch executes."
                },
                {
                  "question": "What is the output?\n\na = 5\nb = 10\nresult = 'High' if a + b > 12 else 'Low'\nprint(result)",
                  "options": [
                    "High",
                    "Low",
                    "True",
                    "Error"
                  ],
                  "answer": "High",
                  "explanation": "a + b = 15, which is > 12. The ternary expression returns 'High'."
                },
                {
                  "question": "An if statement can exist without an else block.",
                  "options": [
                    "True",
                    "False"
                  ],
                  "answer": "True",
                  "explanation": "The else block is optional in Python."
                },
                {
                  "question": "How many elif blocks can an if statement have?",
                  "options": [
                    "Only one",
                    "Exactly two",
                    "Unlimited",
                    "Maximum five"
                  ],
                  "answer": "Unlimited",
                  "explanation": "Python allows any number of elif blocks in an if statement."
                },
                {
                  "question": "What is the output?\n\nx = 15\nif x > 20:\n    print('A')\nelif x > 10:\n    print('B')\nelif x > 5:\n    print('C')\nelse:\n    print('D')",
                  "options": [
                    "A",
                    "B",
                    "C",
                    "D"
                  ],
                  "answer": "B",
                  "explanation": "x=15 is not > 20, but is > 10. The first matching elif executes."
                },
                {
                  "question": "What does Python use to define code blocks?",
                  "options": [
                    "Curly braces {}",
                    "Parentheses ()",
                    "Indentation",
                    "Keywords begin/end"
                  ],
                  "answer": "Indentation",
                  "explanation": "Python uses indentation (whitespace) to define code blocks."
                },
                {
                  "question": "What is the output?\n\nx = 10\ny = 20\nif x > 5 and y < 15:\n    print('Both')\nelif x > 5 or y > 15:\n    print('Either')\nelse:\n    print('Neither')",
                  "options": [
                    "Both",
                    "Either",
                    "Neither",
                    "Error"
                  ],
                  "answer": "Either",
                  "explanation": "First condition: 10>5 is True but 20<15 is False, so 'and' is False. Second: 10>5 is True, so 'or' is True."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-2-1",
            "title": "Module 1 Quiz: String Slicing & Indexing",
            "questions_count": 5
          }
        },
        {
          "id": "mod-2-2",
          "moduleNumber": 2,
          "title": "Built-in String Methods",
          "lessons": [
            {
              "id": "les-2-2-1",
              "title": "String Transformation & Search Methods",
              "objective": "Master all 11 core string methods from the syllabus: isdigit, strip, replace, startswith, endswith, upper, lower, split, and join.",
              "explanation": "### The 11 Core String Methods in Python\nStrings are immutable in Python; methods return **new transformed strings** rather than modifying the original in place.\n\n| Method | Syntax | Syllabus Definition & Usage | Example |\n|---|---|---|---|\n| `isdigit()` | `str.isdigit()` | Returns `True` if all characters in the string are digits. Otherwise `False`. | `\"123\".isdigit()` -> `True`<br>`\"12a\".isdigit()` -> `False` |\n| `strip()` | `str.strip()` | Removes all leading and trailing whitespace characters. | `\"  hello  \".strip()` -> `\"hello\"` |\n| `strip(separator)` | `str.strip(sep)` | Removes specified delimiter characters from start and end. | `\"###code###\".strip(\"#\")` -> `\"code\"` |\n| `replace()` | `str.replace(old, new)` | Returns a new string with all occurrences of `old` replaced by `new`. | `\"banana\".replace(\"a\", \"o\")` -> `\"bonono\"` |\n| `startswith()` | `str.startswith(val)` | Returns `True` if string begins with `val`. Otherwise `False`. | `\"Python\".startswith(\"Py\")` -> `True` |\n| `endswith()` | `str.endswith(val)` | Returns `True` if string terminates with `val`. Otherwise `False`. | `\"file.py\".endswith(\".py\")` -> `True` |\n| `upper()` | `str.upper()` | Converts every alphabetic character to uppercase. | `\"python\".upper()` -> `\"PYTHON\"` |\n| `lower()` | `str.lower()` | Converts every alphabetic character to lowercase. | `\"EDU\".lower()` -> `\"edu\"` |\n| `split()` | `str.split()` | Splits string into a list using whitespace as separator. | `\"a b c\".split()` -> `['a', 'b', 'c']` |\n| `split(sep, max)` | `str.split(sep, max)` | Splits string by custom separator with optional maxsplit limit. | `\"1,2,3,4\".split(\",\", 2)` -> `['1', '2', '3,4']` |\n| `join()` | `sep.join(iterable)` | Takes all items in an iterable of strings and joins them into one string. | `\"-\".join(['2026', '11', '09'])` -> `\"2026-11-09\"` |\n\n---\n\n### Detailed Code Walkthrough\n```python\n# 1. Cleaning input with strip() and isdigit()\nraw_age = \"  24  \"\nclean_age = raw_age.strip()\nif clean_age.isdigit():\n    print(\"Valid integer age:\", int(clean_age))\n\n# 2. Replacing and Joining\nsentence = \"Apple Banana Orange\"\nwords = sentence.split()          # ['Apple', 'Banana', 'Orange']\njoined = \", \".join(words)         # 'Apple, Banana, Orange'\nprint(\"Joined string:\", joined)\n```",
              "exampleCode": "# String Methods Demonstration\nraw_data = \"  45820  \"\nclean_data = raw_data.strip()\nprint(\"Clean data:\", clean_data)\nprint(\"Is all digits?:\", clean_data.isdigit())\n\n# replace() demonstration\noriginal = \"Hello Java World\"\nmodified = original.replace(\"Java\", \"Python\")\nprint(\"Replaced:\", modified)\n\n# startswith() & endswith()\nfilename = \"main_script.py\"\nprint(\"Starts with 'main'?:\", filename.startswith(\"main\"))\nprint(\"Ends with '.py'?:\", filename.endswith(\".py\"))\n\n# upper() and lower()\nprint(\"Uppercase:\", \"edumind\".upper())\nprint(\"Lowercase:\", \"EDUMIND\".lower())\n\n# split() and join()\nfruits_str = \"apple,banana,orange,grape\"\nfruit_list = fruits_str.split(\",\")\nprint(\"Split into list:\", fruit_list)\nrejoined = \" | \".join(fruit_list)\nprint(\"Joined with pipe:\", rejoined)",
              "guidedPractice": "Take the string '###Hello World###', strip the '#' symbols, replace 'World' with 'Python', and make it uppercase.",
              "independentPractice": "Write code that takes a comma-separated list of tags 'python, ai, machine learning', cleans extra whitespace from each, and prints them separated by dashes.",
              "quickCheck": {
                "question": "What does '10-20-30'.split('-') return in Python?",
                "options": [
                  "('10', '20', '30')",
                  "['10', '20', '30']",
                  "'102030'",
                  "[10, 20, 30]"
                ],
                "answer": "['10', '20', '30']"
              },
              "questions": [
                {
                  "question": "What does '10-20-30'.split('-') return in Python?",
                  "options": [
                    "('10', '20', '30')",
                    "['10', '20', '30']",
                    "'102030'",
                    "[10, 20, 30]"
                  ],
                  "answer": "['10', '20', '30']",
                  "explanation": ""
                },
                {
                  "question": "How many times does 'for i in range(2, 5):' iterate?",
                  "options": [
                    "2 times",
                    "3 times",
                    "4 times",
                    "5 times"
                  ],
                  "answer": "3 times",
                  "explanation": "range(2, 5) generates 2, 3, 4 \u2014 that's 3 iterations."
                },
                {
                  "question": "Which loop is best when you know the number of iterations?",
                  "options": [
                    "while loop",
                    "for loop",
                    "do-while loop",
                    "repeat loop"
                  ],
                  "answer": "for loop",
                  "explanation": "for loops are ideal when iterating a known number of times."
                },
                {
                  "question": "What is the output?\n\ntotal = 0\nfor i in range(1, 4):\n    total += i\nprint(total)",
                  "options": [
                    "3",
                    "6",
                    "10",
                    "4"
                  ],
                  "answer": "6",
                  "explanation": "range(1,4) gives 1,2,3. Sum = 1+2+3 = 6."
                },
                {
                  "question": "What is the output?\n\nx = 3\nwhile x > 0:\n    print(x, end=' ')\n    x -= 1",
                  "options": [
                    "3 2 1 0",
                    "3 2 1",
                    "1 2 3",
                    "3 2 1 0 -1"
                  ],
                  "answer": "3 2 1",
                  "explanation": "Loop runs while x > 0. Prints 3, 2, 1 then x becomes 0 and loop stops."
                },
                {
                  "question": "What is the output?\n\nfor i in range(5):\n    if i == 3:\n        break\n    print(i, end=' ')",
                  "options": [
                    "0 1 2 3",
                    "0 1 2",
                    "0 1 2 3 4",
                    "1 2 3"
                  ],
                  "answer": "0 1 2",
                  "explanation": "break exits the loop when i == 3, so only 0, 1, 2 are printed."
                },
                {
                  "question": "What keyword exits a loop immediately?",
                  "options": [
                    "exit",
                    "stop",
                    "break",
                    "return"
                  ],
                  "answer": "break",
                  "explanation": "The break statement exits the innermost loop immediately."
                },
                {
                  "question": "What does 'continue' do in a loop?",
                  "options": [
                    "Exits the loop",
                    "Skips to the next iteration",
                    "Restarts the loop",
                    "Pauses the loop"
                  ],
                  "answer": "Skips to the next iteration",
                  "explanation": "'continue' skips the remaining code in the current iteration and moves to the next one."
                },
                {
                  "question": "What is the output?\n\nfor i in range(1, 10, 3):\n    print(i, end=' ')",
                  "options": [
                    "1 2 3",
                    "1 4 7",
                    "1 3 6 9",
                    "3 6 9"
                  ],
                  "answer": "1 4 7",
                  "explanation": "range(1, 10, 3) generates 1, 4, 7 (start=1, stop=10, step=3)."
                },
                {
                  "question": "A while loop can run forever if the condition never becomes False.",
                  "options": [
                    "True",
                    "False"
                  ],
                  "answer": "True",
                  "explanation": "An infinite loop occurs when the while condition always remains True."
                },
                {
                  "question": "What is the output?\n\nresult = []\nfor i in range(3):\n    for j in range(2):\n        result.append(i + j)\nprint(result)",
                  "options": [
                    "[0, 1, 1, 2, 2, 3]",
                    "[0, 1, 2, 3, 4, 5]",
                    "[0, 0, 1, 1, 2, 2]",
                    "[1, 2, 3, 4, 5, 6]"
                  ],
                  "answer": "[0, 1, 1, 2, 2, 3]",
                  "explanation": "i=0: 0+0=0, 0+1=1. i=1: 1+0=1, 1+1=2. i=2: 2+0=2, 2+1=3."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-2-2",
            "title": "Module 2 Quiz: String Methods",
            "questions_count": 5
          }
        },
        {
          "id": "mod-2-3",
          "moduleNumber": 3,
          "title": "String Formatting & Escape Sequences",
          "lessons": [
            {
              "id": "les-2-3-1",
              "title": "String Formatting & Escape Characters",
              "objective": "Apply escape characters, format strings using placeholders {}, positional numbering {0}, keyword arguments, and f-strings.",
              "explanation": "### 1. Escape Characters in Python\nEscape characters are sequences of characters starting with a backslash `\\` that are interpreted differently by the computer. They allow inserting characters that are otherwise syntactically illegal or invisible in strings:\n\n| Escape Sequence | Name / Meaning | Example | Printed Output |\n|---|---|---|---|\n| `\\n` | **New Line** | `print(\"Hello\\nWorld\")` | Hello<br>World |\n| `\\t` | **Tab Space** | `print(\"Name:\\tAlex\")` | Name: &nbsp;&nbsp;&nbsp;&nbsp; Alex |\n| `\\\\` | **Backslash** | `print(\"C:\\\\Users\\\\Admin\")` | C:\\Users\\Admin |\n| `\\'` | **Single Quote** | `print('It\\'s Python')` | It's Python |\n| `\\\"` | **Double Quote** | `print(\"She said \\\"Hello!\\\"\")` | She said \"Hello!\" |\n\n---\n\n### 2. Why String Formatting?\nString formatting simplifies string concatenation.\n- **Benefits**:\n  1. Increases code readability.\n  2. Eliminates tedious type conversion (no need for `str(age)` or `+ \" \" +`).\n  3. Formats numbers to specific decimal precision.\n\n---\n\n### 3. Formatting Styles from the Syllabus\n\n#### A. Basic Placeholders `{}`\nEmpty braces `{}` serve as sequential fill-in blanks:\n```python\nname = \"Raju\"\nage = 10\nmsg = \"Hi {}. You are {} years old.\"\nprint(msg.format(name, age))\n# Output: Hi Raju. You are 10 years old.\n```\n\n#### B. Numbering Placeholders (`{0}`, `{1}`)\nNumbering placeholders fill values according to the zero-based positional index of arguments:\n```python\nname = \"Raju\"\nage = 10\nmsg = \"Hi {1}. You are {0} years old.\"\nprint(msg.format(name, age))\n# Output: Hi 10. You are Raju years old.\n```\n\n#### C. Naming Placeholders (Keyword Arguments)\nNaming placeholders match named keyword arguments passed into `.format()`:\n```python\nname = \"Raju\"\nage = 10\nmsg = \"Hi {name}. You are {age} years old.\"\nprint(msg.format(age=age, name=name))\n# Output: Hi Raju. You are 10 years old.\n```\n\n#### D. Modern Python f-Strings (Formatted String Literals)\nPrefix string with `f` and place variables directly inside `{}`:\n```python\nprint(f\"Hi {name}. You are {age} years old.\")\n```",
              "exampleCode": "# Escape Characters Demo\nprint(\"Hello\\nWorld\")\nprint(\"Item\\tPrice\")\nprint(\"Apple\\t$1.50\")\nprint(\"C:\\\\Python312\\\\Scripts\")\nprint(\"It\\'s a \\\"great\\\" language!\")\n\n# String Formatting with Placeholders\nname = \"Raju\"\nage = 10\n\n# 1. Sequential placeholders\nmsg1 = \"Hi {}. You are {} years old.\"\nprint(msg1.format(name, age))\n\n# 2. Numbered placeholders\nmsg2 = \"Hi {1}. You are {0} years old.\"\nprint(msg2.format(name, age))\n\n# 3. Naming placeholders\nmsg3 = \"Hi {name}. You are {age} years old.\"\nprint(msg3.format(age=age, name=name))\n\n# 4. Modern f-string\nprint(f\"Modern f-string: Hi {name}, in 5 years you will be {age + 5}.\")",
              "guidedPractice": "Format a receipt string displaying item, price, and tax rate using named placeholders.",
              "independentPractice": "Write a multi-line formatted string using \\n, \\t, and placeholders that displays a student report card.",
              "quickCheck": {
                "question": "What is the output of 'Hi {1}, you have {0} points'.format(100, 'Alex')?",
                "options": [
                  "Hi 100, you have Alex points",
                  "Hi Alex, you have 100 points",
                  "Hi {1}, you have {0} points",
                  "IndexError"
                ],
                "answer": "Hi Alex, you have 100 points"
              },
              "questions": [
                {
                  "question": "What is the output of 'Hi {1}, you have {0} points'.format(100, 'Alex')?",
                  "options": [
                    "Hi 100, you have Alex points",
                    "Hi Alex, you have 100 points",
                    "Hi {1}, you have {0} points",
                    "IndexError"
                  ],
                  "answer": "Hi Alex, you have 100 points",
                  "explanation": ""
                },
                {
                  "question": "In a nested loop with outer count 3 and inner count 4, how many total inner iterations?",
                  "options": [
                    "7",
                    "12",
                    "9",
                    "4"
                  ],
                  "answer": "12",
                  "explanation": "Total inner iterations = outer \u00d7 inner = 3 \u00d7 4 = 12."
                },
                {
                  "question": "What is the output?\n\nfor i in range(2):\n    for j in range(2):\n        print(i * j, end=' ')",
                  "options": [
                    "0 0 0 1",
                    "0 1 0 1",
                    "0 0 1 1",
                    "1 1 1 1"
                  ],
                  "answer": "0 0 0 1",
                  "explanation": "i=0,j=0: 0. i=0,j=1: 0. i=1,j=0: 0. i=1,j=1: 1."
                },
                {
                  "question": "What is the output?\n\ncount = 0\nfor i in range(3):\n    for j in range(i + 1):\n        count += 1\nprint(count)",
                  "options": [
                    "3",
                    "6",
                    "9",
                    "5"
                  ],
                  "answer": "6",
                  "explanation": "i=0: j runs 1 time. i=1: j runs 2 times. i=2: j runs 3 times. Total = 1+2+3 = 6."
                },
                {
                  "question": "Which statement about nested loops is correct?",
                  "options": [
                    "Inner loop runs once per program",
                    "Inner loop completes fully for each outer iteration",
                    "Outer loop waits for user input",
                    "Nested loops are not allowed"
                  ],
                  "answer": "Inner loop completes fully for each outer iteration",
                  "explanation": "For each iteration of the outer loop, the inner loop runs completely."
                },
                {
                  "question": "What is the output?\n\nmatrix = []\nfor i in range(2):\n    row = []\n    for j in range(3):\n        row.append(i + j)\n    matrix.append(row)\nprint(matrix)",
                  "options": [
                    "[[0, 1, 2], [1, 2, 3]]",
                    "[[0, 0], [1, 1], [2, 2]]",
                    "[[1, 2, 3], [2, 3, 4]]",
                    "[[0, 1], [1, 2], [2, 3]]"
                  ],
                  "answer": "[[0, 1, 2], [1, 2, 3]]",
                  "explanation": "i=0: [0+0, 0+1, 0+2] = [0,1,2]. i=1: [1+0, 1+1, 1+2] = [1,2,3]."
                },
                {
                  "question": "What is the time complexity of a nested loop where both iterate n times?",
                  "options": [
                    "O(n)",
                    "O(n\u00b2)",
                    "O(2n)",
                    "O(log n)"
                  ],
                  "answer": "O(n\u00b2)",
                  "explanation": "Two nested loops each running n times = n \u00d7 n = O(n\u00b2)."
                },
                {
                  "question": "A break statement inside an inner loop exits both loops.",
                  "options": [
                    "True",
                    "False"
                  ],
                  "answer": "False",
                  "explanation": "break only exits the innermost loop it's in."
                },
                {
                  "question": "What is the output?\n\nfor i in range(3):\n    for j in range(3):\n        if i == j:\n            print(i, end=' ')",
                  "options": [
                    "0 0 1 1 2 2",
                    "0 1 2",
                    "1 2 3",
                    "0 1 2 3 4"
                  ],
                  "answer": "0 1 2",
                  "explanation": "Only prints when i == j: (0,0)\u21920, (1,1)\u21921, (2,2)\u21922."
                },
                {
                  "question": "What pattern does this nested loop print?\nfor i in range(3):\n    print('*' * (i + 1))",
                  "options": [
                    "***\\n**\\n*",
                    "*\\n**\\n***",
                    "***\\n***\\n***",
                    "*\\n*\\n*"
                  ],
                  "answer": "*\\n**\\n***",
                  "explanation": "i=0: '*', i=1: '**', i=2: '***' \u2014 a right triangle pattern."
                },
                {
                  "question": "After this code, what is x?\n\nx = 0\nfor i in range(4):\n    for j in range(i):\n        x += 1",
                  "options": [
                    "4",
                    "6",
                    "10",
                    "3"
                  ],
                  "answer": "6",
                  "explanation": "i=0: 0 iterations. i=1: 1. i=2: 2. i=3: 3. Total = 0+1+2+3 = 6."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-2-3",
            "title": "Module 3 Quiz: Formatting & Escapes",
            "questions_count": 5
          }
        }
      ]
    },
    {
      "id": "unit-3",
      "unitNumber": 3,
      "title": "Conditionals, Logic & Iteration",
      "description": "Comprehensive decision-making and looping structures: relational operators, logical operators (and, or, not) with complete truth tables, if, if-else, elif, nested conditionals, indentation rules (4 spaces standard), while loops, for loops with range(n) and range(start, end), nested loops, and loop control statements (break, continue, pass).",
      "estimatedHours": 10,
      "learningObjectives": [
        "Evaluate relational comparisons (>, <, ==, <=, >=, !=) and logical operators (and, or, not)",
        "Construct truth tables for compound boolean expressions",
        "Apply proper 4-space indentation for conditional and loop blocks",
        "Implement branching with if, if-else, elif, and nested if/else statements",
        "Iterate sequences using while loops, for loops, and range(start, end)",
        "Control execution flow with break, continue, pass, and inner loop termination"
      ],
      "modules": [
        {
          "id": "mod-3-1",
          "moduleNumber": 1,
          "title": "Relational & Logical Operators",
          "lessons": [
            {
              "id": "les-3-1-1",
              "title": "Comparisons & Boolean Logic Truth Tables",
              "objective": "Evaluate comparisons and construct truth tables for 'and', 'or', and 'not' boolean operations.",
              "explanation": "### 1. Relational Operators (Comparisons)\nRelational operators compare two values and evaluate to a Boolean: `True` or `False`.\n\n| Operator | Name | Example Code | Evaluated Result |\n|---|---|---|---|\n| `>` | Is greater than | `print(2 > 1)` | `True` |\n| `<` | Is less than | `print(5 < 10)` | `True` |\n| `==` | Is equal to | `print(3 == 4)` | `False` |\n| `<=` | Is less than or equal to | `print(2 <= 1)` | `False` |\n| `>=` | Is greater than or equal to | `print(2 >= 1)` | `True` |\n| `!=` | Is not equal to | `print(2 != 1)` | `True` |\n\n---\n\n### 2. Logical Operators\nLogical operators combine Boolean expressions to test multiple conditions simultaneously:\n- `and`: Returns `True` only if **both** operands are True.\n- `or`: Returns `True` if **at least one** operand is True.\n- `not`: Inverts the Boolean state (turns True to False, False to True).\n\n---\n\n### 3. Complete Logical Operators Truth Tables\n\n#### A and B Truth Table\n| Operand A | Operand B | Result: `A and B` |\n|---|---|---|\n| `True` | `True` | **`True`** |\n| `True` | `False` | `False` |\n| `False` | `False` | `False` |\n| `False` | `True` | `False` |\n\n#### A or B Truth Table\n| Operand A | Operand B | Result: `A or B` |\n|---|---|---|\n| `True` | `True` | **`True`** |\n| `True` | `False` | **`True`** |\n| `False` | `True` | **`True`** |\n| `False` | `False` | `False` |\n\n#### Not A Truth Table\n| Operand A | Result: `not A` |\n|---|---|\n| `True` | `False` |\n| `False` | **`True`** |",
              "exampleCode": "# Relational Operators\nprint(\"2 > 1 is:\", 2 > 1)\nprint(\"5 < 10 is:\", 5 < 10)\nprint(\"3 == 4 is:\", 3 == 4)\nprint(\"2 <= 1 is:\", 2 <= 1)\nprint(\"2 >= 1 is:\", 2 >= 1)\nprint(\"2 != 1 is:\", 2 != 1)\n\n# Logical Operators\nprint(\"(5 < 10) and (1 < 2) ->\", (5 < 10) and (1 < 2))\nprint(\"(5 < 10) or (2 < 2)   ->\", (5 < 10) or (2 < 2))\nprint(\"not (2 < 3)           ->\", not (2 < 3))\n\n# Compound check\nscore = 88\nattendance = 92\neligible = (score >= 80) and (attendance >= 85)\nprint(\"Student eligible for honors:\", eligible)",
              "guidedPractice": "Write an expression checking if temperature is between 20 and 30 inclusive, OR humidity is under 40.",
              "independentPractice": "Implement a password rule check: length >= 8 and contains '@' and not ends with '.'",
              "quickCheck": {
                "question": "What does print((10 > 5) and not (3 == 3)) evaluate to in Python?",
                "options": [
                  "True",
                  "False",
                  "None",
                  "SyntaxError"
                ],
                "answer": "False"
              },
              "questions": [
                {
                  "question": "What does print((10 > 5) and not (3 == 3)) evaluate to in Python?",
                  "options": [
                    "True",
                    "False",
                    "None",
                    "SyntaxError"
                  ],
                  "answer": "False",
                  "explanation": ""
                },
                {
                  "question": "Which keyword is used to define a function in Python?",
                  "options": [
                    "function",
                    "func",
                    "def",
                    "define"
                  ],
                  "answer": "def",
                  "explanation": "The 'def' keyword is used to define functions in Python."
                },
                {
                  "question": "What keyword returns a value from a function?",
                  "options": [
                    "send",
                    "output",
                    "return",
                    "yield"
                  ],
                  "answer": "return",
                  "explanation": "The return statement sends a value back to the caller."
                },
                {
                  "question": "What is the output?\n\ndef add(a, b):\n    return a + b\n\nresult = add(3, 7)\nprint(result)",
                  "options": [
                    "3",
                    "7",
                    "10",
                    "None"
                  ],
                  "answer": "10",
                  "explanation": "The function returns a + b = 3 + 7 = 10."
                },
                {
                  "question": "What is the output?\n\ndef greet(name='World'):\n    return f'Hello, {name}!'\n\nprint(greet())",
                  "options": [
                    "Hello, !",
                    "Hello, World!",
                    "Hello, name!",
                    "Error"
                  ],
                  "answer": "Hello, World!",
                  "explanation": "When called without arguments, the default parameter 'World' is used."
                },
                {
                  "question": "What is the output?\n\ndef mystery(x, y=2):\n    return x ** y\n\nprint(mystery(3))\nprint(mystery(3, 3))",
                  "options": [
                    "9\\n27",
                    "6\\n9",
                    "9\\n9",
                    "Error"
                  ],
                  "answer": "9\\n27",
                  "explanation": "mystery(3) \u2192 3**2 = 9. mystery(3, 3) \u2192 3**3 = 27."
                },
                {
                  "question": "A function can return multiple values in Python.",
                  "options": [
                    "True",
                    "False"
                  ],
                  "answer": "True",
                  "explanation": "Python functions can return multiple values as a tuple."
                },
                {
                  "question": "What does a function return if there is no return statement?",
                  "options": [
                    "0",
                    "''",
                    "None",
                    "Error"
                  ],
                  "answer": "None",
                  "explanation": "Functions without a return statement implicitly return None."
                },
                {
                  "question": "What is the output?\n\ndef calc(a, b, op='add'):\n    if op == 'add':\n        return a + b\n    elif op == 'mul':\n        return a * b\n    return 0\n\nprint(calc(5, 3, 'mul'))",
                  "options": [
                    "8",
                    "15",
                    "0",
                    "Error"
                  ],
                  "answer": "15",
                  "explanation": "op='mul' matches the elif, so returns 5 * 3 = 15."
                },
                {
                  "question": "What is a positional argument?",
                  "options": [
                    "An argument with a default value",
                    "An argument matched by position in the call",
                    "An argument that must be named",
                    "An optional argument"
                  ],
                  "answer": "An argument matched by position in the call",
                  "explanation": "Positional arguments are matched to parameters by their order in the function call."
                },
                {
                  "question": "What is the output?\n\ndef factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))",
                  "options": [
                    "5",
                    "15",
                    "120",
                    "24"
                  ],
                  "answer": "120",
                  "explanation": "5! = 5\u00d74\u00d73\u00d72\u00d71 = 120. This is a recursive function."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-3-1",
            "title": "Module 1 Quiz: Relational & Logical Operators",
            "questions_count": 5
          }
        },
        {
          "id": "mod-3-2",
          "moduleNumber": 2,
          "title": "Conditional Statements & Indentation",
          "lessons": [
            {
              "id": "les-3-2-1",
              "title": "If, If-Else, Elif & Indentation Rules",
              "objective": "Structure branching decision logic using if, if-else, elif, nested conditions, and 4-space indentation.",
              "explanation": "### 1. Conditional Statements\nA conditional statement allows you to execute a specific block of code only when a condition evaluates to `True`.\n\n```python\nif True:\n    print(\"If Block\")\n    print(\"Inside If\")\n```\n\n---\n\n### 2. Indentation Rules\n1. **Definition**: The whitespace in front of lines inside a conditional block is called **indentation**.\n2. **Purpose**: Python does NOT use curly braces `{}` or `begin/end` keywords. Indentation is the syntax used by Python to identify code blocks.\n3. **Standard Practice**: The universal standard practice in Python (PEP 8) is to use **four spaces** per indentation level.\n\n---\n\n### 3. The If - Else Statement\nWhen an `if - else` statement is used, the `else` block executes whenever the condition is `False`.\n```python\na = -1\nif a > 0:\n    print(\"Positive\")\nelse:\n    print(\"Not Positive\")\n# Output: Not Positive\n```\n\n---\n\n### 4. The Elif Statement\nUse the `elif` (short for 'else if') statement to test multiple sequential conditions between `if` and `else`. The `elif` statement is optional.\n```python\nmarks = 85\nif marks >= 90:\n    grade = \"A+\"\nelif marks >= 80:\n    grade = \"A\"\nelif marks >= 70:\n    grade = \"B\"\nelse:\n    grade = \"C\"\n```\n\n---\n\n### 5. Nested Conditions\nA conditional block inside another `if/else` block is called a **nested conditional block**:\n```python\nage = 20\nhas_license = True\n\nif age >= 18:\n    if has_license:\n        print(\"Allowed to drive\")\n    else:\n        print(\"Must obtain driving license\")\nelse:\n    print(\"Underage\")\n```",
              "exampleCode": "# Basic If Statement\nif True:\n    print(\"If Block\")\n    print(\"Inside If\")\n\n# If-Else Statement\na = -1\nif a > 0:\n    print(\"Positive\")\nelse:\n    print(\"Not Positive\")\n\n# Elif Statement\nscore = 82\nif score >= 90:\n    print(\"Performance: Exceptional (A)\")\nelif score >= 80:\n    print(\"Performance: Mastery (B)\")\nelse:\n    print(\"Performance: Review Needed\")\n\n# Nested Conditions\nuser_age = 19\nhas_id = True\nif user_age >= 18:\n    if has_id:\n        print(\"Access Granted: Adult with ID\")\n    else:\n        print(\"Access Denied: Missing ID card\")\nelse:\n    print(\"Access Denied: Must be 18+\")",
              "guidedPractice": "Write an if-elif-else ladder that prints 'Freezing' if temp < 0, 'Moderate' if 0 <= temp <= 30, else 'Hot'.",
              "independentPractice": "Create a nested conditional system calculating shipping costs: free if order > $50, else $5 for standard or $15 for express.",
              "quickCheck": {
                "question": "What is the standard indentation practice in Python?",
                "options": [
                  "Two tabs",
                  "Four spaces",
                  "Curly brackets { }",
                  "Any spacing as long as it varies"
                ],
                "answer": "Four spaces"
              },
              "questions": [
                {
                  "question": "What is the standard indentation practice in Python?",
                  "options": [
                    "Two tabs",
                    "Four spaces",
                    "Curly brackets { }",
                    "Any spacing as long as it varies"
                  ],
                  "answer": "Four spaces",
                  "explanation": ""
                },
                {
                  "question": "Where is a variable declared inside a function accessible by default?",
                  "options": [
                    "Everywhere in the file",
                    "Only inside that function",
                    "In all imported files",
                    "In parent functions only"
                  ],
                  "answer": "Only inside that function",
                  "explanation": "Variables inside a function have local scope and cannot be accessed outside."
                },
                {
                  "question": "What is the output?\n\nx = 10\ndef change():\n    x = 20\nchange()\nprint(x)",
                  "options": [
                    "10",
                    "20",
                    "Error",
                    "None"
                  ],
                  "answer": "10",
                  "explanation": "The x inside change() is local. The global x remains 10."
                },
                {
                  "question": "What is the output?\n\nx = 10\ndef change():\n    global x\n    x = 20\nchange()\nprint(x)",
                  "options": [
                    "10",
                    "20",
                    "Error",
                    "None"
                  ],
                  "answer": "20",
                  "explanation": "The global keyword allows the function to modify the global variable x."
                },
                {
                  "question": "What does LEGB stand for in Python scope rules?",
                  "options": [
                    "Local, Enclosing, Global, Built-in",
                    "Local, External, General, Base",
                    "Level, Enclosing, Global, Basic",
                    "Local, Everywhere, Global, Beyond"
                  ],
                  "answer": "Local, Enclosing, Global, Built-in",
                  "explanation": "Python resolves names in LEGB order: Local, Enclosing, Global, Built-in."
                },
                {
                  "question": "What is the output?\n\ndef outer():\n    x = 'outer'\n    def inner():\n        print(x)\n    inner()\n\nouter()",
                  "options": [
                    "outer",
                    "inner",
                    "Error",
                    "None"
                  ],
                  "answer": "outer",
                  "explanation": "inner() accesses x from the enclosing scope (outer function)."
                },
                {
                  "question": "A function can access global variables without the global keyword.",
                  "options": [
                    "True",
                    "False"
                  ],
                  "answer": "True",
                  "explanation": "Functions can read global variables. The global keyword is only needed to modify them."
                },
                {
                  "question": "What is the output?\n\ndef get_pair():\n    return 3, 7\n\na, b = get_pair()\nprint(a + b)",
                  "options": [
                    "3",
                    "7",
                    "10",
                    "(3, 7)"
                  ],
                  "answer": "10",
                  "explanation": "The function returns a tuple (3, 7). Unpacking assigns a=3, b=7. Sum = 10."
                },
                {
                  "question": "What is the output?\n\ndef make_adder(n):\n    def adder(x):\n        return x + n\n    return adder\n\nadd5 = make_adder(5)\nprint(add5(10))",
                  "options": [
                    "5",
                    "10",
                    "15",
                    "Error"
                  ],
                  "answer": "15",
                  "explanation": "make_adder(5) returns a closure. add5(10) \u2192 10 + 5 = 15."
                },
                {
                  "question": "What is the primary operational difference between using 'elif' versus multiple independent 'if' statements?",
                  "options": [
                    "elif prevents execution of subsequent conditions once a true branch is reached",
                    "elif executes all branches simultaneously",
                    "elif causes a syntax error if preceded by if",
                    "There is no difference in execution"
                  ],
                  "answer": "elif prevents execution of subsequent conditions once a true branch is reached",
                  "explanation": "In an if-elif-else chain, as soon as one condition evaluates to True, Python executes its body and skips all remaining elif/else blocks."
                },
                {
                  "question": "What occurs if you mix tabs and spaces for indentation within the same code block in Python 3?",
                  "options": [
                    "A TabError is raised",
                    "Python converts tabs to 4 spaces automatically",
                    "The code executes with a warning",
                    "Only the last line is affected"
                  ],
                  "answer": "A TabError is raised",
                  "explanation": "Python 3 explicitly disallows mixing spaces and tabs for indentation in the same block, throwing a TabError."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-3-2",
            "title": "Module 2 Quiz: Conditionals & Indentation",
            "questions_count": 5
          }
        },
        {
          "id": "mod-3-3",
          "moduleNumber": 3,
          "title": "While Loops, For Loops & Range",
          "lessons": [
            {
              "id": "les-3-3-1",
              "title": "Loop Constructs & Sequence Iteration",
              "objective": "Automate repetitive tasks with while loops, for loops, and the range() generator.",
              "explanation": "### 1. Why Loops?\nLoops allow us to execute a block of code several times automatically without duplicating code statements.\n\n---\n\n### 2. While Loop\nThe `while` loop executes a block of code repeatedly as long as its condition remains `True`:\n```python\na = 1\nwhile a < 3:\n    a = a + 1\n    print(a)\n# Output:\n# 2\n# 3\n```\n- **Loop Termination**: You must ensure the loop variable changes toward the exit condition; otherwise, an infinite loop occurs.\n\n---\n\n### 3. For Loop\nThe `for` statement iterates sequentially over each item in any sequence (such as a string, list, tuple, or range):\n```python\nfor each_item in sequence:\n    block of code\n```\n\n---\n\n### 4. The Range Function (`range()`)\nThe built-in `range()` function generates an immutable sequence of integers:\n\n#### A. Single Argument: `range(n)`\nGenerates integers starting from `0` and stops before `n` (`n` is **not included**):\n```python\nfor number in range(3):\n    print(number)\n# Output:\n# 0\n# 1\n# 2\n```\n\n#### B. Start and End: `range(start, end)`\nGenerates numbers starting from `start` and stops before `end` (`end` is **not included**):\n```python\nfor number in range(5, 8):\n    print(number)\n# Output:\n# 5\n# 6\n# 7\n```\n\n#### C. Start, End, and Step: `range(start, end, step)`\nIncrements by `step` on each iteration:\n```python\nfor number in range(0, 10, 2):\n    print(number)  # 0, 2, 4, 6, 8\n```",
              "exampleCode": "# While Loop demonstration\nprint(\"--- While Loop ---\")\na = 1\nwhile a < 3:\n    a = a + 1\n    print(\"a is:\", a)\n\n# For loop with range(n)\nprint(\"\\n--- range(3) ---\")\nfor number in range(3):\n    print(\"number:\", number)\n\n# For loop with range(start, end)\nprint(\"\\n--- range(5, 8) ---\")\nfor number in range(5, 8):\n    print(\"number:\", number)\n\n# For loop iterating through a string\nprint(\"\\n--- String Iteration ---\")\nfor char in \"Python\":\n    print(\"Char:\", char)",
              "guidedPractice": "Write a while loop that prints multiples of 5 up to 25.",
              "independentPractice": "Using a for loop and range, compute the sum of all odd integers between 1 and 20.",
              "quickCheck": {
                "question": "What sequence of numbers does for x in range(2, 6) generate?",
                "options": [
                  "2, 3, 4, 5, 6",
                  "2, 3, 4, 5",
                  "1, 2, 3, 4, 5",
                  "2, 4, 6"
                ],
                "answer": "2, 3, 4, 5"
              },
              "questions": [
                {
                  "question": "What sequence of numbers does for x in range(2, 6) generate?",
                  "options": [
                    "2, 3, 4, 5, 6",
                    "2, 3, 4, 5",
                    "1, 2, 3, 4, 5",
                    "2, 4, 6"
                  ],
                  "answer": "2, 3, 4, 5",
                  "explanation": ""
                },
                {
                  "question": "What does range(5) generate in Python?",
                  "options": [
                    "0, 1, 2, 3, 4, 5",
                    "0, 1, 2, 3, 4",
                    "1, 2, 3, 4, 5",
                    "1, 2, 3, 4"
                  ],
                  "answer": "0, 1, 2, 3, 4",
                  "explanation": "range(n) starts from 0 and stops before n (n is excluded)."
                },
                {
                  "question": "How many times does while a < 3 execute if initially a = 1 and a increases by 1 each iteration?",
                  "options": [
                    "1 time",
                    "2 times",
                    "3 times",
                    "Infinite times"
                  ],
                  "answer": "2 times",
                  "explanation": "Executes for a=1 and a=2, then terminates when a reaches 3."
                },
                {
                  "question": "What does range(5, 8) generate?",
                  "options": [
                    "5, 6, 7, 8",
                    "5, 6, 7",
                    "6, 7, 8",
                    "5, 8"
                  ],
                  "answer": "5, 6, 7",
                  "explanation": "range(start, end) starts at start and stops before end."
                },
                {
                  "question": "What is the primary construct used to iterate over items of a sequence in Python?",
                  "options": [
                    "while loop",
                    "for loop",
                    "switch statement",
                    "do-while loop"
                  ],
                  "answer": "for loop",
                  "explanation": "The for statement iterates sequentially over each item of a sequence."
                },
                {
                  "question": "What will for i in range(10, 0, -2) output?",
                  "options": [
                    "10, 8, 6, 4, 2",
                    "10, 8, 6, 4, 2, 0",
                    "Empty sequence",
                    "Error"
                  ],
                  "answer": "10, 8, 6, 4, 2",
                  "explanation": "With a negative step, range decrements down to but not including 0."
                },
                {
                  "question": "What values does range(2, 10, 3) generate?",
                  "options": [
                    "[2, 5, 8]",
                    "[2, 5, 8, 11]",
                    "[3, 6, 9]",
                    "[2, 4, 6, 8]"
                  ],
                  "answer": "[2, 5, 8]",
                  "explanation": "range(start, stop, step) starts at 2, increments by 3, and stops strictly before reaching 10: 2, 5, 8."
                },
                {
                  "question": "When does the 'else' block attached to a while loop execute?",
                  "options": [
                    "When the condition becomes False without hitting a break",
                    "Only when an exception occurs",
                    "Every time the loop body runs",
                    "Never in Python"
                  ],
                  "answer": "When the condition becomes False without hitting a break",
                  "explanation": "A loop's else suite executes when the loop completes normally (condition becomes False), but is skipped if terminated by a break."
                },
                {
                  "question": "What will be printed by: for ch in 'cat': print(ch, end='-') ?",
                  "options": [
                    "c-a-t-",
                    "cat-",
                    "c-a-t",
                    "-c-a-t"
                  ],
                  "answer": "c-a-t-",
                  "explanation": "The loop iterates through each character ('c', 'a', 't') and appends '-' after each."
                },
                {
                  "question": "What happens if a while loop condition never becomes False and contains no break statement?",
                  "options": [
                    "An infinite loop occurs",
                    "Python stops it after 1000 iterations",
                    "It throws a LoopOverflowError",
                    "It automatically terminates after 10 seconds"
                  ],
                  "answer": "An infinite loop occurs",
                  "explanation": "Without a terminating condition or break statement, the loop will run indefinitely until interrupted."
                },
                {
                  "question": "What is the return type of range(5) in Python 3?",
                  "options": [
                    "A range object (lazy iterable sequence)",
                    "A list of integers",
                    "A generator function",
                    "A tuple"
                  ],
                  "answer": "A range object (lazy iterable sequence)",
                  "explanation": "In Python 3, range() produces an immutable sequence type that generates numbers on demand without allocating memory for all elements."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-3-3",
            "title": "Module 3 Quiz: Loops & Range",
            "questions_count": 5
          }
        },
        {
          "id": "mod-3-4",
          "moduleNumber": 4,
          "title": "Nested Loops & Loop Control Statements",
          "lessons": [
            {
              "id": "les-3-4-1",
              "title": "Nested Loops & Loop Control (break, continue, pass)",
              "objective": "Construct nested loops and control iteration flow using break, continue, pass, and inner loop breaks.",
              "explanation": "### 1. Nested Loops\nAn inner loop within the repeating block of an outer loop is called a **nested loop**.\n- **Execution Rule**: The inner loop executes completely from beginning to end for **each single iteration** of the outer loop.\n- If the outer loop runs 3 times and the inner loop runs 4 times, the inner body executes $3 \\times 4 = 12$ times total.\n\n#### Common Syntaxes:\n- **`for` in `for`**:\n  ```python\n  for item_a in sequence_A:\n      for item_b in sequence_B:\n          # block executed\n  ```\n- **`while` in `for`**:\n  ```python\n  for item in sequence:\n      while condition:\n          # block executed\n  ```\n- **`for` in `while`**:\n  ```python\n  while condition:\n      for item in sequence:\n          # block executed\n  ```\n\n---\n\n### 2. Loop Control Statements\nPython provides three essential control statements to alter normal loop flow:\n\n| Statement | Purpose & Usage | Example |\n|---|---|---|\n| `break` | Exits the loop **early and immediately**, transferring control to the statement after the loop. | `if x == 5: break` |\n| `continue` | Skips the remaining statements in the **current iteration** and jumps immediately to the next iteration. | `if x % 2 == 0: continue` |\n| `pass` | Serves as a syntactic placeholder. When executed, **nothing happens**. Used when syntax requires a statement but no action is needed. | `for x in [1, 2]: pass` |\n\n---\n\n### 3. Break in Nested Loops\n- **Crucial Rule**: When `break` is executed inside an inner loop, it **only stops the execution of that inner loop**.\n- The outer loop continues running its remaining iterations unaffected!\n```python\nfor i in range(3):\n    print(\"Outer:\", i)\n    for j in range(5):\n        if j == 2:\n            break  # Stops inner loop only!\n        print(\"  Inner:\", j)\n```",
              "exampleCode": "# Nested Loops Demo\nprint(\"--- Grid Coordinates (2x3) ---\")\nfor row in range(2):\n    for col in range(3):\n        print(f\"Cell ({row}, {col})\", end=\" | \")\n    print()\n\n# Break statement demo\nprint(\"\\n--- Break at 3 ---\")\nfor n in range(1, 6):\n    if n == 3:\n        print(\"Breaking loop at 3!\")\n        break\n    print(\"n =\", n)\n\n# Continue statement demo\nprint(\"\\n--- Continue (Skip Even Numbers) ---\")\nfor n in range(1, 6):\n    if n % 2 == 0:\n        continue\n    print(\"Odd number:\", n)\n\n# Pass statement demo\nfor item in [\"placeholder\"]:\n    pass  # Does nothing, valid syntax\n\n# Break in Nested Loop\nprint(\"\\n--- Break in Inner Loop ---\")\nfor outer in range(2):\n    print(\"Outer start:\", outer)\n    for inner in range(4):\n        if inner == 2:\n            break  # Only terminates inner loop\n        print(\"   Inner:\", inner)",
              "guidedPractice": "Write nested loops to generate a 3x3 multiplication table.",
              "independentPractice": "Iterate through numbers 1 to 20; if number is divisible by 4, skip with continue; if number is 17, terminate with break.",
              "quickCheck": {
                "question": "What happens when a 'break' statement executes inside an inner nested loop?",
                "options": [
                  "Both the inner and outer loops terminate",
                  "Only the inner loop terminates; the outer loop continues",
                  "The computer skips to the next iteration of the inner loop",
                  "Raises a RuntimeError"
                ],
                "answer": "Only the inner loop terminates; the outer loop continues"
              },
              "questions": [
                {
                  "question": "What happens when a 'break' statement executes inside an inner nested loop?",
                  "options": [
                    "Both the inner and outer loops terminate",
                    "Only the inner loop terminates; the outer loop continues",
                    "The computer skips to the next iteration of the inner loop",
                    "Raises a RuntimeError"
                  ],
                  "answer": "Only the inner loop terminates; the outer loop continues",
                  "explanation": ""
                },
                {
                  "question": "Which statement makes a program exit a loop early?",
                  "options": [
                    "continue",
                    "break",
                    "pass",
                    "return"
                  ],
                  "answer": "break",
                  "explanation": "The break statement terminates the enclosing loop immediately."
                },
                {
                  "question": "What does the continue statement do inside a loop?",
                  "options": [
                    "Exits the program",
                    "Skips remaining statements in the current iteration",
                    "Restarts the loop from line 1",
                    "Does nothing"
                  ],
                  "answer": "Skips remaining statements in the current iteration",
                  "explanation": "continue skips the current iteration and advances to the next iteration."
                },
                {
                  "question": "What is the role of the pass statement in Python?",
                  "options": [
                    "Terminates execution",
                    "Syntactic placeholder that does nothing when executed",
                    "Skips loop iterations",
                    "Defines a function"
                  ],
                  "answer": "Syntactic placeholder that does nothing when executed",
                  "explanation": "pass is a null operation used where syntax requires a statement."
                },
                {
                  "question": "What happens when break executes in an inner nested loop?",
                  "options": [
                    "Both loops terminate",
                    "Only the inner loop terminates; outer loop continues",
                    "Outer loop terminates; inner loop continues",
                    "SyntaxError"
                  ],
                  "answer": "Only the inner loop terminates; outer loop continues",
                  "explanation": "break in an inner loop only stops execution of the inner loop."
                },
                {
                  "question": "If outer loop runs 3 times and inner loop runs 4 times, how many times does the inner loop body run total?",
                  "options": [
                    "7 times",
                    "12 times",
                    "4 times",
                    "3 times"
                  ],
                  "answer": "12 times",
                  "explanation": "The inner loop runs completely for each iteration of the outer loop: 3 * 4 = 12."
                },
                {
                  "question": "What does the 'break' statement do inside an inner nested loop?",
                  "options": [
                    "Exits only the immediately enclosing inner loop",
                    "Terminates all nested loops and functions",
                    "Skips to the next iteration of the inner loop",
                    "Restarts the outer loop"
                  ],
                  "answer": "Exits only the immediately enclosing inner loop",
                  "explanation": "break terminates only the innermost loop in which it resides; outer loops continue normal execution."
                },
                {
                  "question": "What is the role of the 'pass' statement in Python?",
                  "options": [
                    "A null operation that serves as a syntactic placeholder",
                    "Stops loop execution immediately",
                    "Skips the remaining loop iterations",
                    "Passes control to another thread"
                  ],
                  "answer": "A null operation that serves as a syntactic placeholder",
                  "explanation": "pass does nothing when executed; it is used when a statement is required syntactically but no code needs to be executed."
                },
                {
                  "question": "What does 'continue' do inside a loop body?",
                  "options": [
                    "Skips the rest of the current iteration and moves to the next",
                    "Exits the loop completely",
                    "Restarts the script",
                    "Pauses execution for 1 second"
                  ],
                  "answer": "Skips the rest of the current iteration and moves to the next",
                  "explanation": "continue rejects all remaining statements in the current loop iteration and moves control back to the loop condition/next item."
                },
                {
                  "question": "How many total iterations are executed by: for i in range(3): for j in range(4): pass ?",
                  "options": [
                    "12",
                    "7",
                    "9",
                    "4"
                  ],
                  "answer": "12",
                  "explanation": "The outer loop runs 3 times; for each outer iteration, the inner loop runs 4 times. 3 \u00d7 4 = 12 total iterations."
                },
                {
                  "question": "Can an else block be used on a for loop that contains a continue statement?",
                  "options": [
                    "Yes, the else block will still execute normally",
                    "No, continue disables the else clause",
                    "Only if there are no nested loops",
                    "It causes a SyntaxError"
                  ],
                  "answer": "Yes, the else block will still execute normally",
                  "explanation": "continue does not abort the loop, so the loop completes all iterations and executes the else clause."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-3-4",
            "title": "Module 4 Quiz: Nested Loops & Control",
            "questions_count": 5
          }
        }
      ]
    },
    {
      "id": "unit-4",
      "unitNumber": 4,
      "title": "Data Structures: Lists, Tuples, Sets & Dicts",
      "description": "Comprehensive study of Python collections: Lists (mutable, indexing, concatenation, slicing, negative step size, extended step, nested lists, and all 10 list methods: append, extend, insert, pop, remove, clear, index, count, sort, copy), Tuples (immutable, slicing, packing, unpacking), Sets (unique, immutable items constraint, methods: add, update, discard, remove, clear; operations: union |, intersection &, difference -, symmetric difference ^; comparisons: issubset, issuperset, isdisjoint), and Dictionaries (key-value, immutable keys, [], get(), in, modify, del, views: keys, values, items, methods: copy, update, clear).",
      "estimatedHours": 12,
      "learningObjectives": [
        "Manipulate mutable lists with slicing, negative step sizes, nested list access, and all 10 list methods",
        "Understand tuple immutability, slice tuples, pack variables, and unpack sequences into variables",
        "Perform set algebra: union (|), intersection (&), difference (-), and symmetric difference (^)",
        "Validate set relationships using issubset(), issuperset(), and isdisjoint()",
        "Manage key-value mappings in dictionaries, safe retrieval with get(), and inspect dictionary views"
      ],
      "modules": [
        {
          "id": "mod-4-1",
          "moduleNumber": 1,
          "title": "Lists & List Methods",
          "lessons": [
            {
              "id": "les-4-1-1",
              "title": "List Slicing, Nested Lists & Methods",
              "objective": "Index, slice with negative step size, navigate nested lists, and utilize all 10 built-in list methods.",
              "explanation": "### 1. Working with Lists\nA **List** is the most versatile Python data structure. It holds an **ordered, mutable sequence of items** of any type:\n```python\nlist_a = [5, \"Six\", 2, 8.2]\nprint(list_a[1])  # 'Six'\n```\n\n- **Iterating**: `for item in list_a: print(item)`\n- **Concatenation (`+`)**: `[1, 2] + [\"a\", \"b\"]` -> `[1, 2, 'a', 'b']`\n- **Slicing**: `list_a[:2]` -> `[5, 'Six']`\n\n---\n\n### 2. Advanced Slicing Techniques\n- **Extended Slicing (`[start:end:step]`)**: Extract alternate items:\n  ```python\n  list_a = [\"R\", \"B\", \"G\", \"O\", \"W\"]\n  print(list_a[0:5:3])  # ['R', 'O']\n  ```\n- **Reversing a List**: Use `-1` for step:\n  ```python\n  list_a = [5, 4, 3, 2, 1]\n  print(list_a[::-1])   # [1, 2, 3, 4, 5]\n  ```\n- **Slicing with Negative Index**:\n  ```python\n  print(list_a[-3:-1])  # [3, 2]\n  ```\n- **Negative Step Size**: The start index must be greater than the end index:\n  ```python\n  print(list_a[4:2:-1]) # [1, 2]\n  ```\n- **Membership**: `\"Six\" in list_a` (`True`), `99 not in list_a` (`True`).\n\n---\n\n### 3. Nested Lists\nA list as an item of another list:\n```python\nlist_a = [5, \"Six\", [8, 6], 8.2]\nprint(list_a[2])      # [8, 6]\nprint(list_a[2][0])   # 8\n```\n\n---\n\n### 4. The 10 Essential List Methods from the Syllabus\n| Method | Syntax | Usage & Definition |\n|---|---|---|\n| `append()` | `list.append(value)` | Adds a single element to the end of the list. |\n| `extend()` | `list_a.extend(list_b)` | Adds all elements of a sequence to the end of the list. |\n| `insert()` | `list.insert(index, val)` | Element is inserted into the list at the specified index. |\n| `pop()` | `list.pop()` | Removes and returns the last element. |\n| `remove()` | `list.remove(value)` | Removes the first matching element from the list. |\n| `clear()` | `list.clear()` | Removes all items from the list, leaving it empty `[]`. |\n| `index()` | `list.index(value)` | Returns the index of the first occurrence of value. |\n| `count()` | `list.count(value)` | Returns the total count of elements matching value. |\n| `sort()` | `list.sort()` | Sorts the list items in ascending order in-place. |\n| `copy()` | `list.copy()` | Returns a shallow new copy; does not modify original. |",
              "exampleCode": "# List Basics & Slicing\nlist_a = [5, \"Six\", 2, 8.2]\nprint(\"Accessing list_a[1]:\", list_a[1])\n\n# Extended Slicing & Reversal\ncolors = [\"R\", \"B\", \"G\", \"O\", \"W\"]\nprint(\"colors[0:5:3]:\", colors[0:5:3])\nnums = [5, 4, 3, 2, 1]\nprint(\"Reversed nums[::-1]:\", nums[::-1])\nprint(\"Negative slice nums[-3:-1]:\", nums[-3:-1])\nprint(\"Negative step nums[4:2:-1]:\", nums[4:2:-1])\n\n# Nested Lists\nnested = [5, \"Six\", [8, 6], 8.2]\nprint(\"Nested list:\", nested[2])\nprint(\"Nested item [2][0]:\", nested[2][0])\n\n# Methods demonstration\nitems = [10, 20, 30]\nitems.append(40)\nprint(\"After append(40):\", items)\nitems.extend([50, 60])\nprint(\"After extend([50, 60]):\", items)\nitems.insert(1, 15)\nprint(\"After insert(1, 15):\", items)\npopped = items.pop()\nprint(\"Popped item:\", popped)\nitems.remove(20)\nprint(\"After remove(20):\", items)\nprint(\"Count of 15:\", items.count(15))\nitems.sort()\nprint(\"Sorted items:\", items)",
              "guidedPractice": "Create a list of 5 student scores, append a score, remove the lowest, and sort in ascending order.",
              "independentPractice": "Create a 3x3 matrix as nested lists and write code to compute the sum of the main diagonal elements.",
              "quickCheck": {
                "question": "What is the difference between list.append([1, 2]) and list.extend([1, 2])?",
                "options": [
                  "append adds [1, 2] as a single nested list element; extend adds 1 and 2 as individual elements",
                  "append adds elements to start; extend adds elements to end",
                  "extend modifies original; append returns a new copy",
                  "They are completely identical"
                ],
                "answer": "append adds [1, 2] as a single nested list element; extend adds 1 and 2 as individual elements"
              },
              "questions": [
                {
                  "question": "What is the difference between list.append([1, 2]) and list.extend([1, 2])?",
                  "options": [
                    "append adds [1, 2] as a single nested list element; extend adds 1 and 2 as individual elements",
                    "append adds elements to start; extend adds elements to end",
                    "extend modifies original; append returns a new copy",
                    "They are completely identical"
                  ],
                  "answer": "append adds [1, 2] as a single nested list element; extend adds 1 and 2 as individual elements",
                  "explanation": ""
                },
                {
                  "question": "What is the index of the first element in a Python list?",
                  "options": [
                    "1",
                    "-1",
                    "0",
                    "None"
                  ],
                  "answer": "0",
                  "explanation": "Python lists are zero-indexed. The first element is at index 0."
                },
                {
                  "question": "Which method adds an element to the end of a list?",
                  "options": [
                    "add()",
                    "insert()",
                    "append()",
                    "push()"
                  ],
                  "answer": "append()",
                  "explanation": "The append() method adds an element to the end of a list."
                },
                {
                  "question": "What is the output?\n\nnums = [10, 20, 30, 40, 50]\nprint(nums[1:4])",
                  "options": [
                    "[10, 20, 30]",
                    "[20, 30, 40]",
                    "[20, 30, 40, 50]",
                    "[10, 20, 30, 40]"
                  ],
                  "answer": "[20, 30, 40]",
                  "explanation": "Slicing [1:4] returns elements at indices 1, 2, 3."
                },
                {
                  "question": "What is the output?\n\nfruits = ['apple', 'banana', 'cherry']\nfruits[1] = 'blueberry'\nprint(fruits)",
                  "options": [
                    "['apple', 'blueberry', 'cherry']",
                    "['blueberry', 'banana', 'cherry']",
                    "Error",
                    "['apple', 'banana', 'blueberry']"
                  ],
                  "answer": "['apple', 'blueberry', 'cherry']",
                  "explanation": "Lists are mutable. fruits[1] = 'blueberry' replaces 'banana'."
                },
                {
                  "question": "What is the output?\n\nnums = [1, 2, 3, 4, 5]\nresult = [x ** 2 for x in nums if x % 2 != 0]\nprint(result)",
                  "options": [
                    "[1, 9, 25]",
                    "[4, 16]",
                    "[1, 4, 9, 16, 25]",
                    "[2, 4]"
                  ],
                  "answer": "[1, 9, 25]",
                  "explanation": "List comprehension squares odd numbers: 1\u00b2=1, 3\u00b2=9, 5\u00b2=25."
                },
                {
                  "question": "Lists in Python are mutable (can be changed after creation).",
                  "options": [
                    "True",
                    "False"
                  ],
                  "answer": "True",
                  "explanation": "Lists are mutable \u2014 you can add, remove, or modify elements."
                },
                {
                  "question": "What does len([1, [2, 3], 4]) return?",
                  "options": [
                    "4",
                    "3",
                    "5",
                    "Error"
                  ],
                  "answer": "3",
                  "explanation": "The list has 3 elements: 1, [2, 3], and 4. The nested list counts as one element."
                },
                {
                  "question": "What is the output?\n\na = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)",
                  "options": [
                    "[1, 2, 3]",
                    "[1, 2, 3, 4]",
                    "Error",
                    "[4]"
                  ],
                  "answer": "[1, 2, 3, 4]",
                  "explanation": "b = a creates a reference, not a copy. Both point to the same list."
                },
                {
                  "question": "What is the output?\n\nnums = [5, 2, 8, 1, 9]\nnums.sort()\nprint(nums[0])",
                  "options": [
                    "5",
                    "1",
                    "9",
                    "2"
                  ],
                  "answer": "1",
                  "explanation": "sort() sorts the list in-place. The first element is now 1."
                },
                {
                  "question": "What is the output?\n\nnums = [1, 2, 3, 4, 5]\nprint(nums[::-1])",
                  "options": [
                    "[1, 2, 3, 4, 5]",
                    "[5, 4, 3, 2, 1]",
                    "[5]",
                    "Error"
                  ],
                  "answer": "[5, 4, 3, 2, 1]",
                  "explanation": "[::-1] reverses the list using step slicing."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-4-1",
            "title": "Module 1 Quiz: Lists & Methods",
            "questions_count": 5
          }
        },
        {
          "id": "mod-4-2",
          "moduleNumber": 2,
          "title": "Tuples: Immutability & Packing",
          "lessons": [
            {
              "id": "les-4-2-1",
              "title": "Immutable Tuples, Slicing & Value Unpacking",
              "objective": "Understand tuple immutability, perform slicing with steps, pack values without parentheses, and unpack sequences into variables.",
              "explanation": "### 1. What is a Tuple?\nA **Tuple** holds an ordered sequence of items.\n- **Critical Difference**: A Tuple is an **immutable object**, whereas a list is mutable. Once created, elements of a tuple cannot be changed, added, or removed.\n```python\ntuple_a = (5, \"Six\", 2, 8.2)\nprint(tuple_a[1])  # 'Six'\n# tuple_a[1] = \"Seven\"  -> Raises TypeError!\n```\n\n---\n\n### 2. Tuple Slicing\nThe slice operator allows you to specify start, stop, and step to create a new tuple from an existing one:\n```python\nt = ('a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j')\nprint(t[0:2])        # ('a', 'b')\nprint(t[-1:-3:-2])   # ('j',)\nprint(t[1:7:2])      # ('b', 'd', 'f')\n```\n\n---\n\n### 3. Membership Check (`in` / `not in`)\nCheck if a given element is part of a tuple:\n```python\ntuple_a = (1, 2, 3, 4)\nprint(5 in tuple_a)      # False\nprint(5 not in tuple_a)  # True\n```\n\n---\n\n### 4. Tuple Packing\nParentheses `()` are actually optional when creating tuples! In **tuple packing**, multiple values separated by commas will automatically be packed into a tuple:\n```python\na = 1, 2, 3\nprint(type(a))  # <class 'tuple'>\nprint(a)        # (1, 2, 3)\n```\n\n---\n\n### 5. Sequence Unpacking\nValues of any sequence can be directly assigned to individual variables.\n- **Rule**: The number of variables on the left **must match the length of the sequence** exactly:\n```python\ntuple_a = ('R', 'e', 'd')\n(s_1, s_2, s_3) = tuple_a\nprint(s_1, s_2, s_3)  # R e d\n```",
              "exampleCode": "# Tuple Definition & Access\ntuple_a = (5, \"Six\", 2, 8.2)\nprint(\"tuple_a[1]:\", tuple_a[1])\n\n# Tuple Slicing\nt = ('a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j')\nprint(\"t[0:2]:\", t[0:2])\nprint(\"t[-1:-3:-2]:\", t[-1:-3:-2])\nprint(\"t[1:7:2]:\", t[1:7:2])\n\n# Membership Operators\nnums = (1, 2, 3, 4)\nprint(\"5 in nums:\", 5 in nums)\nprint(\"5 not in nums:\", 5 not in nums)\n\n# Tuple Packing\npacked = 1, 2, 3\nprint(\"Packed object:\", packed, \"Type:\", type(packed))\n\n# Sequence Unpacking\ncolors = ('R', 'e', 'd')\ns_1, s_2, s_3 = colors\nprint(f\"Unpacked: s_1='{s_1}', s_2='{s_2}', s_3='{s_3}'\")",
              "guidedPractice": "Pack GPS coordinates latitude and longitude into a tuple, then unpack them into lat, lon variables.",
              "independentPractice": "Write a function that returns a tuple of (min, max, average) for a list of numbers, and unpack the return values.",
              "quickCheck": {
                "question": "What is the result of assigning a = 10, 20, 30 in Python?",
                "options": [
                  "SyntaxError",
                  "a becomes a list [10, 20, 30]",
                  "a becomes a tuple (10, 20, 30) via tuple packing",
                  "a stores only 10"
                ],
                "answer": "a becomes a tuple (10, 20, 30) via tuple packing"
              },
              "questions": [
                {
                  "question": "What is the result of assigning a = 10, 20, 30 in Python?",
                  "options": [
                    "SyntaxError",
                    "a becomes a list [10, 20, 30]",
                    "a becomes a tuple (10, 20, 30) via tuple packing",
                    "a stores only 10"
                  ],
                  "answer": "a becomes a tuple (10, 20, 30) via tuple packing",
                  "explanation": ""
                },
                {
                  "question": "Which of the following CANNOT be used as a dictionary key?",
                  "options": [
                    "Integer",
                    "String",
                    "Tuple",
                    "List"
                  ],
                  "answer": "List",
                  "explanation": "Dictionary keys must be immutable. Lists are mutable and cannot be keys."
                },
                {
                  "question": "How do you access the value for key 'name' in a dictionary d?",
                  "options": [
                    "d.name",
                    "d['name']",
                    "d(name)",
                    "d.get[name]"
                  ],
                  "answer": "d['name']",
                  "explanation": "Dictionary values are accessed using bracket notation: d['key']."
                },
                {
                  "question": "What is the output?\n\nd = {'a': 1, 'b': 2, 'c': 3}\nprint(d.get('d', 0))",
                  "options": [
                    "None",
                    "0",
                    "Error",
                    "d"
                  ],
                  "answer": "0",
                  "explanation": "get() returns the default value (0) when the key doesn't exist."
                },
                {
                  "question": "What is the output?\n\nd = {'x': 10, 'y': 20}\nd['z'] = 30\nprint(len(d))",
                  "options": [
                    "2",
                    "3",
                    "30",
                    "Error"
                  ],
                  "answer": "3",
                  "explanation": "Adding 'z': 30 makes the dictionary have 3 key-value pairs."
                },
                {
                  "question": "What is the output?\n\nwords = ['apple', 'banana', 'apple', 'cherry', 'banana', 'apple']\nfreq = {}\nfor w in words:\n    freq[w] = freq.get(w, 0) + 1\nprint(freq['apple'])",
                  "options": [
                    "1",
                    "2",
                    "3",
                    "Error"
                  ],
                  "answer": "3",
                  "explanation": "'apple' appears 3 times in the list."
                },
                {
                  "question": "Dictionary keys must be unique.",
                  "options": [
                    "True",
                    "False"
                  ],
                  "answer": "True",
                  "explanation": "Each key in a dictionary must be unique. Duplicate keys overwrite."
                },
                {
                  "question": "Which method returns all keys of a dictionary?",
                  "options": [
                    ".items()",
                    ".keys()",
                    ".values()",
                    ".pairs()"
                  ],
                  "answer": ".keys()",
                  "explanation": "The keys() method returns a view of all dictionary keys."
                },
                {
                  "question": "What is the output?\n\nstudent = {'name': 'Alex', 'age': 20}\nfor k, v in student.items():\n    print(f'{k}: {v}')",
                  "options": [
                    "name: Alex\\nage: 20",
                    "Alex: name\\n20: age",
                    "{'name': 'Alex'}\\n{'age': 20}",
                    "Error"
                  ],
                  "answer": "name: Alex\\nage: 20",
                  "explanation": "items() returns key-value pairs. The f-string formats each pair."
                },
                {
                  "question": "How do you create a single-element tuple containing the number 5?",
                  "options": [
                    "(5,)",
                    "(5)",
                    "tuple(5)",
                    "[5]"
                  ],
                  "answer": "(5,)",
                  "explanation": "A trailing comma is mandatory for a single-element tuple: (5,). Without the comma, (5) is treated as the integer 5 inside parentheses."
                },
                {
                  "question": "What happens when you execute: a, *b, c = [1, 2, 3, 4, 5] ?",
                  "options": [
                    "a=1, b=[2, 3, 4], c=5",
                    "a=1, b=2, c=5",
                    "ValueError: too many values to unpack",
                    "a=1, b=(2, 3, 4), c=5"
                  ],
                  "answer": "a=1, b=[2, 3, 4], c=5",
                  "explanation": "Extended unpacking with * captures all middle elements into a list: a gets 1, c gets 5, and b becomes [2, 3, 4]."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-4-2",
            "title": "Module 2 Quiz: Tuples & Packing",
            "questions_count": 5
          }
        },
        {
          "id": "mod-4-3",
          "moduleNumber": 3,
          "title": "Sets: Methods, Operations & Comparisons",
          "lessons": [
            {
              "id": "les-4-3-1",
              "title": "Unique Sets, Mathematical Operations & Comparisons",
              "objective": "Master sets, duplicate avoidance, immutable element rules, set operations (union, intersection, difference, symmetric diff), and comparison checks.",
              "explanation": "### 1. What is a Set?\nA **Set** is an **unordered collection of items**.\n- **No Duplicate Items**: Every set element is strictly **unique**; duplicates are automatically discarded.\n  ```python\n  set_a = {\"a\", \"b\", \"c\", \"a\"}\n  print(set_a)  # {'b', 'a', 'c'}\n  ```\n- **Immutable Items Constraint**: Every item inside a set must be immutable (hashable). Since a list is mutable, a set **cannot contain a list as an item**:\n  ```python\n  set_a = {\"a\", [\"c\", \"a\"]}  # Raises: TypeError: unhashable type: 'list'\n  ```\n\n---\n\n### 2. Set Methods\n| Method | Syntax | Usage |\n|---|---|---|\n| `add()` | `set.add(value)` | Adds the item to the set if not already present. |\n| `update()` | `set.update(sequence)` | Adds multiple items from sequence; duplicates avoided. |\n| `discard()` | `set.discard(value)` | Removes single value if present; does nothing if missing. |\n| `remove()` | `set.remove(value)` | Removes value; **raises KeyError** if value not present! |\n| `clear()` | `set.clear()` | Removes all elements, leaving empty set `set()`. |\n\n---\n\n### 3. Set Operations (Mathematical Algebra)\n```python\nset_a = {4, 2, 8}\nset_b = {1, 2}\n```\n- **Union (`|` or `set_a.union(set_b)`)**: Contains all elements of both sets.\n  ```python\n  print(set_a | set_b)  # {1, 2, 4, 8}\n  ```\n- **Intersection (`&` or `set_a.intersection(set_b)`)**: Contains common elements of both sets.\n  ```python\n  print(set_a & set_b)  # {2}\n  ```\n- **Difference (`-` or `set_a.difference(set_b)`)**: Contains elements in first set but NOT in second.\n  ```python\n  print(set_a - set_b)  # {8, 4}\n  ```\n- **Symmetric Difference (`^` or `set_a.symmetric_difference(set_b)`)**: Contains elements in either set, but **not common to both**.\n  ```python\n  print(set_a ^ set_b)  # {8, 1, 4}\n  ```\n\n---\n\n### 4. Set Comparisons\nUsed to validate containment and mutual exclusivity:\n- **`issubset()`**: `set2.issubset(set1)` returns `True` if all elements of `set2` are present in `set1`.\n- **`issuperset()`**: `set1.issuperset(set2)` returns `True` if all elements of `set2` are present in `set1`.\n- **`isdisjoint()`**: `set1.isdisjoint(set2)` returns `True` when the two sets have **no common elements**. Otherwise `False`.",
              "exampleCode": "# Sets & No Duplicates\nset_a = {\"a\", \"b\", \"c\", \"a\"}\nprint(\"Unique set elements:\", set_a)\n\n# Set Methods\ns = {10, 20}\ns.add(30)\ns.update([40, 50, 20])  # 20 duplicate ignored\nprint(\"After add & update:\", s)\ns.discard(99)           # Safe: does not raise error\ns.remove(10)            # Removes 10\nprint(\"After remove(10):\", s)\n\n# Set Mathematical Operations\nset_a = {4, 2, 8}\nset_b = {1, 2}\nprint(\"Union (set_a | set_b):\", set_a | set_b)\nprint(\"Intersection (set_a & set_b):\", set_a & set_b)\nprint(\"Difference (set_a - set_b):\", set_a - set_b)\nprint(\"Symmetric Diff (set_a ^ set_b):\", set_a ^ set_b)\n\n# Set Comparisons\nsub = {2, 4}\nprint(\"is {2, 4} subset of set_a?:\", sub.issubset(set_a))\nprint(\"is set_a superset of sub?:\", set_a.issuperset(sub))\ndisjoint_set = {99, 100}\nprint(\"is disjoint_set disjoint with set_a?:\", disjoint_set.isdisjoint(set_a))",
              "guidedPractice": "Find common enrolled students between two classroom rosters using set intersection.",
              "independentPractice": "Given a paragraph of text, find the total count of unique words using set operations and string splitting.",
              "quickCheck": {
                "question": "What happens when you try to create a set containing a list: s = {'a', [1, 2]}?",
                "options": [
                  "The list is automatically converted to a tuple",
                  "TypeError: unhashable type: 'list'",
                  "The set contains {'a', 1, 2}",
                  "SyntaxError: invalid bracket combination"
                ],
                "answer": "TypeError: unhashable type: 'list'"
              },
              "questions": [
                {
                  "question": "What happens when you try to create a set containing a list: s = {'a', [1, 2]}?",
                  "options": [
                    "The list is automatically converted to a tuple",
                    "TypeError: unhashable type: 'list'",
                    "The set contains {'a', 1, 2}",
                    "SyntaxError: invalid bracket combination"
                  ],
                  "answer": "TypeError: unhashable type: 'list'",
                  "explanation": ""
                },
                {
                  "question": "What is printed by print({'a', 'b', 'c', 'a'})?",
                  "options": [
                    "{'a', 'b', 'c', 'a'}",
                    "A set containing unique elements {'a', 'b', 'c'}",
                    "Error: duplicate element",
                    "['a', 'b', 'c']"
                  ],
                  "answer": "A set containing unique elements {'a', 'b', 'c'}",
                  "explanation": "Sets contain unique elements and automatically discard duplicates."
                },
                {
                  "question": "Why does set_a = {'a', ['c', 'a']} raise a TypeError?",
                  "options": [
                    "Sets cannot contain strings",
                    "Set items must be immutable; lists are mutable",
                    "Sets only hold numbers",
                    "Brackets cannot be nested"
                  ],
                  "answer": "Set items must be immutable; lists are mutable",
                  "explanation": "Set elements must be hashable and immutable, so mutable lists cannot be elements of sets."
                },
                {
                  "question": "What does {4, 2, 8} & {1, 2} evaluate to?",
                  "options": [
                    "{1, 2, 4, 8}",
                    "{2}",
                    "{4, 8}",
                    "{1}"
                  ],
                  "answer": "{2}",
                  "explanation": "& is the set intersection operator, returning common elements."
                },
                {
                  "question": "What is the difference between discard() and remove() on a set?",
                  "options": [
                    "remove() raises a KeyError if item missing; discard() does not",
                    "discard() raises an error; remove() does not",
                    "remove() clears the set",
                    "They are identical"
                  ],
                  "answer": "remove() raises a KeyError if item missing; discard() does not",
                  "explanation": "remove(x) raises KeyError if x is not present, whereas discard(x) safely ignores it."
                },
                {
                  "question": "When does set1.isdisjoint(set2) return True?",
                  "options": [
                    "When set1 is a subset of set2",
                    "When the two sets have no common elements",
                    "When both sets have identical elements",
                    "When set1 has fewer items"
                  ],
                  "answer": "When the two sets have no common elements",
                  "explanation": "isdisjoint() returns True when two sets share zero common elements."
                },
                {
                  "question": "What is the result of set([1, 2, 2, 3, 3, 3])?",
                  "options": [
                    "{1, 2, 3}",
                    "[1, 2, 3]",
                    "{1: 2, 2: 3}",
                    "{1, 2, 2, 3, 3, 3}"
                  ],
                  "answer": "{1, 2, 3}",
                  "explanation": "Sets automatically discard duplicate values and retain only unique elements."
                },
                {
                  "question": "Which operator represents the set union operation in Python?",
                  "options": [
                    "|",
                    "&",
                    "^",
                    "-"
                  ],
                  "answer": "|",
                  "explanation": "The pipe symbol | computes the union of two sets, returning all unique elements present in either set."
                },
                {
                  "question": "Which operator computes the set intersection (common elements)?",
                  "options": [
                    "&",
                    "|",
                    "-",
                    "^"
                  ],
                  "answer": "&",
                  "explanation": "The ampersand & operator calculates the intersection, returning elements present in both sets."
                },
                {
                  "question": "Why can't a Python list be added as an element of a set?",
                  "options": [
                    "Lists are mutable and unhashable",
                    "Sets only accept numbers",
                    "Lists are too large",
                    "Syntax limitation of curly braces"
                  ],
                  "answer": "Lists are mutable and unhashable",
                  "explanation": "Set elements must be hashable and immutable. Because lists are mutable, their hash can change, so Python rejects them with TypeError: unhashable type: 'list'."
                },
                {
                  "question": "What does s.discard(x) do if x is not present in set s?",
                  "options": [
                    "Does nothing and raises no error",
                    "Raises a KeyError",
                    "Returns False",
                    "Adds x to the set"
                  ],
                  "answer": "Does nothing and raises no error",
                  "explanation": "s.discard(x) removes x if present; unlike s.remove(x), discard() does NOT raise a KeyError if x is missing."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-4-3",
            "title": "Module 3 Quiz: Sets & Set Operations",
            "questions_count": 5
          }
        },
        {
          "id": "mod-4-4",
          "moduleNumber": 4,
          "title": "Dictionaries & Dictionary Views",
          "lessons": [
            {
              "id": "les-4-4-1",
              "title": "Key-Value Mapping, Dictionary Views & Mutability",
              "objective": "Construct dictionaries, enforce immutable key rules, safely retrieve with get(), update, delete, and inspect dictionary views.",
              "explanation": "### 1. What is a Dictionary?\nA **Dictionary** is an **unordered collection of items**. Every dictionary item is stored as a **Key-Value pair** separated by a colon (`:`).\n```python\ndict_a = {\n    \"name\": \"Teja\",\n    \"age\": 15\n}\n```\n\n- **Immutable Keys Rule**: Keys **must be of an immutable type** (strings, numbers, tuples) and must be **unique**. Values can be of any data type (even lists or other dicts) and can repeat.\n\n---\n\n### 2. Accessing Items\n- **Square Bracket `[]`**: Accesses the value for a given key.\n  ```python\n  print(dict_a['name'])  # 'Teja'\n  # print(dict_a['city']) -> Raises KeyError if key missing!\n  ```\n- **Safe Access with `get()`**: The `get()` method returns `None` (or a fallback default) if the key is not found, preventing program crashes!\n  ```python\n  print(dict_a.get('name'))  # 'Teja'\n  print(dict_a.get('city'))  # None\n  ```\n- **Membership Check (`in`)**: Checks if a given **key** exists in the dictionary:\n  ```python\n  result = 'name' in dict_a\n  print(result)  # True\n  ```\n\n---\n\n### 3. Modifying, Adding & Deleting\nDictionaries are **mutable**:\n- **Adding**: `dict_a['city'] = 'Goa'`\n- **Modifying**: `dict_a['age'] = 24`\n- **Deleting**: `del dict_a['age']` removes the item.\n\n---\n\n### 4. Dictionary Views & Methods\n- **Dictionary Views**: Dynamic view objects that reflect dictionary changes in real time:\n  - `dict.keys()`: Returns all dictionary keys.\n  - `dict.values()`: Returns all dictionary values.\n  - `dict.items()`: Returns all `(key, value)` tuple pairs.\n- **Dictionary Methods**:\n  - `dict.copy()`: Returns a shallow copy of the dictionary.\n  - `dict.update(iterable)`: Inserts/overwrites specified key-value items.\n  - `dict.clear()`: Removes all elements from the dictionary.",
              "exampleCode": "# Creating Dictionary & Immutable Keys\nstudent = {\n    \"name\": \"Teja\",\n    \"age\": 15\n}\nprint(\"Accessing with []:\", student[\"name\"])\nprint(\"Safe access with get('city'):\", student.get(\"city\"))\n\n# Membership check on keys\nprint(\"Is 'name' in student?:\", \"name\" in student)\n\n# Adding and modifying\nstudent[\"city\"] = \"Goa\"\nprint(\"After adding city:\", student)\nstudent[\"age\"] = 24\nprint(\"After modifying age:\", student)\n\n# Deleting with del\ndel student[\"age\"]\nprint(\"After del student['age']:\", student)\n\n# Dictionary Views\nprint(\"Keys view:\", list(student.keys()))\nprint(\"Values view:\", list(student.values()))\nprint(\"Items view:\", list(student.items()))\n\n# Methods: update & copy\nbackup = student.copy()\nstudent.update({\"grade\": \"A\", \"active\": True})\nprint(\"Updated student:\", student)\nprint(\"Backup copy intact:\", backup)",
              "guidedPractice": "Create an inventory dictionary of 3 fruits with quantities; update one quantity and safely fetch a missing fruit with get().",
              "independentPractice": "Write a script that counts the frequency of each character in a given string using a dictionary.",
              "quickCheck": {
                "question": "What does dict_a.get('missing_key') return when the key does not exist?",
                "options": [
                  "KeyError",
                  "None",
                  "False",
                  "Empty string \"\""
                ],
                "answer": "None"
              },
              "questions": [
                {
                  "question": "What does dict_a.get('missing_key') return when the key does not exist?",
                  "options": [
                    "KeyError",
                    "None",
                    "False",
                    "Empty string \"\""
                  ],
                  "answer": "None",
                  "explanation": ""
                },
                {
                  "question": "What is a dictionary in Python?",
                  "options": [
                    "An ordered sequence of indices",
                    "An unordered collection of key-value pairs",
                    "A set of duplicate numbers",
                    "An immutable list"
                  ],
                  "answer": "An unordered collection of key-value pairs",
                  "explanation": "A dictionary is a collection of key-value pairs enclosed in curly braces."
                },
                {
                  "question": "What requirement must all dictionary keys satisfy?",
                  "options": [
                    "Keys must be integers",
                    "Keys must be of an immutable type and unique",
                    "Keys must be mutable lists",
                    "Keys cannot exceed 10 characters"
                  ],
                  "answer": "Keys must be of an immutable type and unique",
                  "explanation": "Keys must be immutable (hashable) and cannot contain duplicates."
                },
                {
                  "question": "What does dict.get('missing_key') return?",
                  "options": [
                    "KeyError",
                    "None",
                    "False",
                    "Empty string"
                  ],
                  "answer": "None",
                  "explanation": "get() safely returns None (or a specified default) without raising KeyError."
                },
                {
                  "question": "Which method returns all (key, value) pairs of a dictionary as tuples?",
                  "options": [
                    "dict.keys()",
                    "dict.values()",
                    "dict.items()",
                    "dict.pairs()"
                  ],
                  "answer": "dict.items()",
                  "explanation": "dict.items() returns a view object displaying (key, value) tuple pairs."
                },
                {
                  "question": "Which keyword deletes an item from a dictionary by key?",
                  "options": [
                    "delete",
                    "remove",
                    "del",
                    "popitem"
                  ],
                  "answer": "del",
                  "explanation": "del dict[key] removes the specified key-value pair."
                },
                {
                  "question": "What does dict.get('score', 0) return if 'score' is not a key in dict?",
                  "options": [
                    "0",
                    "None",
                    "KeyError",
                    "False"
                  ],
                  "answer": "0",
                  "explanation": "The .get(key, default) method returns the specified default value (0) instead of throwing a KeyError if key is missing."
                },
                {
                  "question": "What is the result of iterating over a dictionary directly with: for x in my_dict: ?",
                  "options": [
                    "x iterates over the keys",
                    "x iterates over the values",
                    "x iterates over (key, value) tuples",
                    "Error"
                  ],
                  "answer": "x iterates over the keys",
                  "explanation": "Default iteration over a dict yields its keys. Use my_dict.values() or my_dict.items() to access values or pairs."
                },
                {
                  "question": "What happens if you assign a value to an existing key: my_dict['age'] = 25 ?",
                  "options": [
                    "It updates the value associated with 'age'",
                    "It creates a duplicate 'age' entry",
                    "It raises a DuplicateKeyError",
                    "It is ignored"
                  ],
                  "answer": "It updates the value associated with 'age'",
                  "explanation": "Dictionary keys are unique. Assigning to an existing key overwrites its previous value."
                },
                {
                  "question": "Which method returns a view of all (key, value) pairs as tuples?",
                  "options": [
                    ".items()",
                    ".pairs()",
                    ".entries()",
                    ".all()"
                  ],
                  "answer": ".items()",
                  "explanation": ".items() provides a dynamic view of dictionary items as (key, value) 2-tuples."
                },
                {
                  "question": "Which dictionary method removes a key and returns its value?",
                  "options": [
                    ".pop(key)",
                    ".delete(key)",
                    ".remove(key)",
                    ".discard(key)"
                  ],
                  "answer": ".pop(key)",
                  "explanation": ".pop(key) removes the key from the dictionary and returns its value. An optional default can prevent KeyErrors."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-4-4",
            "title": "Module 4 Quiz: Dictionaries & Views",
            "questions_count": 5
          }
        }
      ]
    },
    {
      "id": "unit-5",
      "unitNumber": 5,
      "title": "Functions, Scopes & Namespaces",
      "description": "Comprehensive functional programming and variable scopes from the syllabus: defining & calling functions, parameters, return keyword, positional arguments, keyword arguments, default values, arbitrary arguments (*args tuple, **kwargs dict), sequence unpacking (*data), function call stack (LIFO), recursion, passing immutable vs mutable objects (default mutable argument trap), and namespaces (Built-in, Global, Local) with the global keyword.",
      "estimatedHours": 11,
      "learningObjectives": [
        "Define reusable functions, pass parameters, and handle returned values",
        "Differentiate positional, keyword, and default function arguments",
        "Implement arbitrary variable-length arguments (*args, **kwargs) and sequence unpacking",
        "Trace the function call stack (LIFO) and implement base-cased recursion",
        "Recognize parameter mutability differences and avoid the default mutable argument pitfall",
        "Navigate Built-in, Global, and Local namespaces, and safely mutate globals with the global keyword"
      ],
      "modules": [
        {
          "id": "mod-5-1",
          "moduleNumber": 1,
          "title": "Function Definitions & Returns",
          "lessons": [
            {
              "id": "les-5-1-1",
              "title": "Defining Functions, Parameters & Return Values",
              "objective": "Define functions using def, pass multiple arguments, and return values to calling code.",
              "explanation": "### 1. What is a Function?\nA **Function** is a block of reusable code organized to perform a specific action.\n- **Why use functions?**: Code reusability, modularity, readability, and testing isolation.\n\n---\n\n### 2. Defining & Calling a Function\nA function is defined with the `def` keyword and uniquely identified by its `function_name`:\n```python\ndef function_name():\n    reusable code\n```\n- **Calling**: The functional block of code is executed **only when the function is called**:\n```python\nfunction_name()\n```\n\n---\n\n### 3. Functions with Arguments\nWe can pass values to a function using **arguments (parameters)**:\n```python\ndef sum_of_two_number(a, b):\n    print(a + b)  # 5\n\nsum_of_two_number(2, 3)\n```\n\n---\n\n### 4. Returning a Value (`return`)\nTo return a value from a function back to the caller, use the `return` keyword.\n- **Critical Execution Rule**: When the `return` statement is executed, Python **immediately exits the function**!\n```python\ndef sum_of_two_number(a, b):\n    total = a + b\n    return total\n\nresult = sum_of_two_number(2, 3)\nprint(result)  # 5\n```\n- A function without an explicit `return` statement implicitly returns `None`.",
              "exampleCode": "# Defining and Calling Functions\ndef greet():\n    print(\"Welcome to EduMind Python Functions!\")\n\ngreet()\n\n# Function with arguments\ndef sum_of_two_number(a, b):\n    print(\"Direct print inside function:\", a + b)\n\nsum_of_two_number(2, 3)\n\n# Function returning a value\ndef multiply_numbers(x, y):\n    product = x * y\n    return product\n\nresult = multiply_numbers(4, 5)\nprint(\"Returned value stored in result:\", result)",
              "guidedPractice": "Write a function calculate_circle_area(radius) that returns 3.14159 * radius ** 2.",
              "independentPractice": "Write a function is_even(number) that returns True if number is even and False otherwise.",
              "quickCheck": {
                "question": "What happens when a 'return' statement is encountered inside a function?",
                "options": [
                  "The function restarts from line 1",
                  "The function immediately exits, returning the specified value",
                  "The remaining code inside the function continues executing",
                  "The variable is deleted from memory"
                ],
                "answer": "The function immediately exits, returning the specified value"
              },
              "questions": [
                {
                  "question": "What happens when a 'return' statement is encountered inside a function?",
                  "options": [
                    "The function restarts from line 1",
                    "The function immediately exits, returning the specified value",
                    "The remaining code inside the function continues executing",
                    "The variable is deleted from memory"
                  ],
                  "answer": "The function immediately exits, returning the specified value",
                  "explanation": ""
                },
                {
                  "question": "What is the purpose of 'self' in Python class methods?",
                  "options": [
                    "Refers to the global file",
                    "Refers to the current instance",
                    "Creates a private variable",
                    "Calls parent constructor"
                  ],
                  "answer": "Refers to the current instance",
                  "explanation": "'self' refers to the instance calling the method."
                },
                {
                  "question": "Which method is called automatically when an object is created?",
                  "options": [
                    "__start__",
                    "__init__",
                    "__create__",
                    "__new__"
                  ],
                  "answer": "__init__",
                  "explanation": "The __init__ constructor method initializes object attributes."
                },
                {
                  "question": "What is the output?\n\nclass Dog:\n    def __init__(self, name):\n        self.name = name\n    def bark(self):\n        return f'{self.name} says Woof!'\n\nd = Dog('Rex')\nprint(d.bark())",
                  "options": [
                    "Rex says Woof!",
                    "Dog says Woof!",
                    "None",
                    "Error"
                  ],
                  "answer": "Rex says Woof!",
                  "explanation": "self.name is 'Rex', so bark() returns 'Rex says Woof!'."
                },
                {
                  "question": "What is the difference between a class and an object?",
                  "options": [
                    "No difference",
                    "A class is a blueprint, an object is an instance",
                    "An object is a blueprint, a class is an instance",
                    "Classes cannot have methods"
                  ],
                  "answer": "A class is a blueprint, an object is an instance",
                  "explanation": "A class defines structure/behavior. An object is a specific instance of that class."
                },
                {
                  "question": "What is the output?\n\nclass Counter:\n    count = 0\n    def __init__(self):\n        Counter.count += 1\n\na = Counter()\nb = Counter()\nc = Counter()\nprint(Counter.count)",
                  "options": [
                    "0",
                    "1",
                    "3",
                    "Error"
                  ],
                  "answer": "3",
                  "explanation": "count is a class variable. Each __init__ call increments it. 3 instances = 3."
                },
                {
                  "question": "A class can have multiple methods.",
                  "options": [
                    "True",
                    "False"
                  ],
                  "answer": "True",
                  "explanation": "Classes can have any number of methods."
                },
                {
                  "question": "What is encapsulation in OOP?",
                  "options": [
                    "Inheriting from parent",
                    "Hiding internal state",
                    "Using multiple classes",
                    "Running code in parallel"
                  ],
                  "answer": "Hiding internal state",
                  "explanation": "Encapsulation bundles data and methods, hiding internal implementation details."
                },
                {
                  "question": "What is the output?\n\nclass Animal:\n    def speak(self):\n        return 'Some sound'\n\nclass Cat(Animal):\n    def speak(self):\n        return 'Meow'\n\nc = Cat()\nprint(c.speak())",
                  "options": [
                    "Some sound",
                    "Meow",
                    "Error",
                    "None"
                  ],
                  "answer": "Meow",
                  "explanation": "Cat overrides Animal's speak() method. This is polymorphism."
                },
                {
                  "question": "What keyword is used for inheritance in Python?",
                  "options": [
                    "extends",
                    "inherits",
                    "class Child(Parent):",
                    "implements"
                  ],
                  "answer": "class Child(Parent):",
                  "explanation": "Python uses parentheses in the class definition for inheritance."
                },
                {
                  "question": "What is the output?\n\nclass BankAccount:\n    def __init__(self, balance=0):\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance += amount\n        return self.balance\n\nacc = BankAccount(100)\nprint(acc.deposit(50))",
                  "options": [
                    "100",
                    "50",
                    "150",
                    "Error"
                  ],
                  "answer": "150",
                  "explanation": "Starting balance is 100. deposit(50) adds 50. Returns 150."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-5-1",
            "title": "Module 1 Quiz: Function Basics",
            "questions_count": 5
          }
        },
        {
          "id": "mod-5-2",
          "moduleNumber": 2,
          "title": "Advanced Arguments (*args, **kwargs)",
          "lessons": [
            {
              "id": "les-5-2-1",
              "title": "Positional, Keyword, Default, *args & **kwargs",
              "objective": "Distinguish positional and keyword arguments, assign default parameter values, and handle arbitrary *args and **kwargs.",
              "explanation": "### 1. Positional Arguments\nValues passed into a function without argument names. They are assigned according to their **position** in the call.\n- **Rule**: Order of arguments matters here!\n```python\ndef greet(arg_1, arg_2):\n    print(arg_1 + \" \" + arg_2)\n\ngreet(\"Good Morning\", \"Ram\")  # Good Morning Ram\n```\n\n---\n\n### 2. Keyword Arguments\nPassing values explicitly by their parameter names:\n- Order does **not** matter when names are specified!\n```python\ngreet(arg_2=\"Ram\", arg_1=\"Good Morning\")  # Good Morning Ram\n```\n\n---\n\n### 3. Default Argument Values\nYou can define default values in the function signature:\n```python\ndef greet(arg_1=\"Hi\", arg_2=\"Ram\"):\n    print(arg_1 + \" \" + arg_2)\n\ngreet()  # Uses defaults: Hi Ram\ngreet(\"Hello\", \"Teja\")  # Overrides: Hello Teja\n```\n\n---\n\n### 4. Arbitrary Function Arguments (Variable Length)\nWhen you do not know beforehand how many arguments may be passed:\n\n#### A. Variable Length Positional Arguments (`*args`)\nArguments are **packed as a tuple**:\n```python\ndef more_args(*args):\n    print(args)  # (1, 2, 3, 4)\n\nmore_args(1, 2, 3, 4)\n```\n\n#### B. Unpacking Arguments (`*sequence`)\nIf you already have data in a list or sequence, unpack it with `*`:\n```python\ndata = [\"Hello\", \"Teja\"]\ngreet(*data)  # Unpacks to greet('Hello', 'Teja')\n```\n\n#### C. Variable Length Keyword Arguments (`**kwargs`)\nKeyword arguments are **packed as a dictionary**:\n```python\ndef more_args(**kwargs):\n    print(kwargs)  # {'a': 1, 'b': 2}\n\nmore_args(a=1, b=2)\n```",
              "exampleCode": "# Positional & Keyword Arguments\ndef greet(arg_1, arg_2):\n    print(arg_1 + \" \" + arg_2)\n\ngreet(\"Good Morning\", \"Ram\")\ngreet(arg_1=\"Good Morning\", arg_2=\"Ram\")\n\n# Default values\ndef greet_default(arg_1=\"Hi\", arg_2=\"Ram\"):\n    print(arg_1 + \" \" + arg_2)\n\ngreet_default()\n\n# Arbitrary Arguments (*args tuple)\ndef more_args(*args):\n    print(\"args tuple:\", args)\n\nmore_args(1, 2, 3, 4)\n\n# Unpacking as arguments (*data)\ndata = [\"Hello\", \"Teja\"]\ngreet_default(*data)\n\n# Multiple keyword arguments (**kwargs dict)\ndef print_student_info(**kwargs):\n    print(\"kwargs dictionary:\", kwargs)\n\nprint_student_info(name=\"Alex\", score=98, course=\"Python\")",
              "guidedPractice": "Write a function sum_all(*numbers) that accepts any count of numbers and returns their total sum.",
              "independentPractice": "Write a function build_profile(first, last, **user_info) that returns a dictionary containing all user details.",
              "quickCheck": {
                "question": "In Python, what data types do *args and **kwargs pack arguments into, respectively?",
                "options": [
                  "List and Set",
                  "Tuple and Dictionary",
                  "Dictionary and Tuple",
                  "List and Dictionary"
                ],
                "answer": "Tuple and Dictionary"
              },
              "questions": [
                {
                  "question": "In Python, what data types do *args and **kwargs pack arguments into, respectively?",
                  "options": [
                    "List and Set",
                    "Tuple and Dictionary",
                    "Dictionary and Tuple",
                    "List and Dictionary"
                  ],
                  "answer": "Tuple and Dictionary",
                  "explanation": ""
                },
                {
                  "question": "How are variable-length positional arguments (*args) received inside a function?",
                  "options": [
                    "As a list",
                    "As a tuple",
                    "As a dictionary",
                    "As a set"
                  ],
                  "answer": "As a tuple",
                  "explanation": "*args packs excess positional arguments into a tuple."
                },
                {
                  "question": "How are arbitrary keyword arguments (**kwargs) received inside a function?",
                  "options": [
                    "As a list",
                    "As a tuple",
                    "As a dictionary",
                    "As a string"
                  ],
                  "answer": "As a dictionary",
                  "explanation": "**kwargs packs excess keyword arguments into a dictionary."
                },
                {
                  "question": "If data = ['Hello', 'Teja'], how do you unpack it as arguments into greet(arg1, arg2)?",
                  "options": [
                    "greet(&data)",
                    "greet(*data)",
                    "greet(**data)",
                    "greet(data[])"
                  ],
                  "answer": "greet(*data)",
                  "explanation": "*data unpacks a sequence into individual positional arguments."
                },
                {
                  "question": "When calling greet(arg_1='Hi', arg_2='Ram'), what type of arguments are used?",
                  "options": [
                    "Positional arguments",
                    "Keyword arguments",
                    "Default arguments",
                    "Arbitrary arguments"
                  ],
                  "answer": "Keyword arguments",
                  "explanation": "Passing values by their parameter names constitutes keyword arguments."
                },
                {
                  "question": "In def func(a, b=10, *args, **kwargs), what must come before default arguments?",
                  "options": [
                    "*args",
                    "**kwargs",
                    "Non-default positional arguments",
                    "Nothing"
                  ],
                  "answer": "Non-default positional arguments",
                  "explanation": "Positional arguments without default values must precede arguments with default values."
                },
                {
                  "question": "What data type is *args inside a function definition?",
                  "options": [
                    "Tuple",
                    "List",
                    "Dictionary",
                    "Set"
                  ],
                  "answer": "Tuple",
                  "explanation": "*args packs arbitrary positional arguments into an immutable tuple."
                },
                {
                  "question": "What data type is **kwargs inside a function definition?",
                  "options": [
                    "Dictionary",
                    "Tuple",
                    "List",
                    "NamedTuple"
                  ],
                  "answer": "Dictionary",
                  "explanation": "**kwargs packs arbitrary keyword arguments into a standard key-value dictionary."
                },
                {
                  "question": "Where must parameters with default values be placed relative to positional parameters without defaults?",
                  "options": [
                    "After all non-default positional parameters",
                    "Before any positional parameters",
                    "Anywhere without restriction",
                    "At the very beginning only"
                  ],
                  "answer": "After all non-default positional parameters",
                  "explanation": "In Python parameter definitions, non-default arguments cannot follow default arguments (causes SyntaxError)."
                },
                {
                  "question": "Why should mutable objects (like [] or {}) NOT be used as default argument values in Python?",
                  "options": [
                    "Defaults are evaluated once at definition time and shared across calls",
                    "Python throws a MutableDefaultError",
                    "They take too much memory",
                    "They are converted to None automatically"
                  ],
                  "answer": "Defaults are evaluated once at definition time and shared across calls",
                  "explanation": "Python creates default argument values once when the function is defined; a mutable default persists modifications across subsequent calls."
                },
                {
                  "question": "What is the correct parameter ordering in a Python function header?",
                  "options": [
                    "positional, *args, keyword-only, **kwargs",
                    "*args, positional, **kwargs, defaults",
                    "**kwargs, *args, positional",
                    "defaults, positional, *args"
                  ],
                  "answer": "positional, *args, keyword-only, **kwargs",
                  "explanation": "The standard ordering is: standard positional arguments, then *args, then keyword-only arguments, then **kwargs."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-5-2",
            "title": "Module 2 Quiz: Function Arguments",
            "questions_count": 5
          }
        },
        {
          "id": "mod-5-3",
          "moduleNumber": 3,
          "title": "Call Stack, Recursion & Parameter Mutability",
          "lessons": [
            {
              "id": "les-5-3-1",
              "title": "Call Stack, Recursion & Mutable vs Immutable Parameters",
              "objective": "Understand LIFO call stack dynamics, implement recursion, and master parameter passing mechanics and default mutable traps.",
              "explanation": "### 1. Function Call Stack\nA **Stack** is a data structure that stores items in a **Last-In / First-Out (LIFO)** manner.\n- The **Function Call Stack** keeps track of function calls currently in progress:\n```python\ndef function_1():\n    pass\n\ndef function_2():\n    function_1()  # Pushes function_1 onto top of call stack\n```\n- When `function_1` completes its execution, it is popped off the top of the stack, returning execution to `function_2`.\n\n---\n\n### 2. Recursion\nA function calling itself is called **Recursion**.\n```python\ndef countdown(n):\n    if n <= 0:      # Base Case!\n        print(\"Done!\")\n        return\n    print(n)\n    countdown(n - 1) # Recursive Call\n```\n- **Rule**: Every recursive function must have a **base case** to terminate recursion; without one, a `RecursionError` (stack overflow) occurs.\n\n---\n\n### 3. Passing Immutable Objects\nWhen you pass an immutable object (such as an integer, float, string, or tuple) into a function:\n```python\ndef increment(a):\n    a += 1\n\na = 5\nincrement(a)\nprint(a)  # Output: 5!\n```\n- **Why?**: Even though the variable names are the same, they refer to **two different objects**. Changing the value inside the function does not affect the variable outside!\n\n---\n\n### 4. Passing Mutable Objects\nWhen you pass a mutable object (such as a list or dictionary) into a function:\n```python\ndef add_item(list_x):\n    list_x += [3]\n\nlist_a = [1, 2]\nadd_item(list_a)\nprint(list_a)  # Output: [1, 2, 3]!\n```\n- **Why?**: The **same object in memory** is referenced by both `list_a` and `list_x`. In-place mutations affect the caller's object directly.\n\n---\n\n### 5. The Default Mutable Argument Trap!\nLook at this code carefully:\n```python\ndef add_item(list_x=[]):\n    list_x += [3]\n    print(list_x)\n\nadd_item()        # [3]\nadd_item([1, 2])  # [1, 2, 3]\nadd_item()        # [3, 3] !\n```\n- **Core Syllabus Rule**: **Default arguments are evaluated only ONCE when the function is defined, NOT each time the function is called!**\n- The same default list object persists across consecutive calls!\n- **Best Practice Solution**:\n  ```python\n  def add_item(list_x=None):\n      if list_x is None:\n          list_x = []\n      list_x += [3]\n      print(list_x)\n  ```",
              "exampleCode": "# Passing Immutable Objects Demo\ndef increment(a):\n    a += 1\n    print(\"Inside increment function:\", a)\n\na = 5\nincrement(a)\nprint(\"Outside variable a remains:\", a)\n\n# Passing Mutable Objects Demo\ndef add_item(list_x):\n    list_x += [3]\n\nlist_a = [1, 2]\nadd_item(list_a)\nprint(\"Mutated list_a:\", list_a)\n\n# Default Mutable Argument Trap Demonstration\nprint(\"\\n--- Default Mutable Trap ---\")\ndef add_item_default(list_x=[]):\n    list_x += [3]\n    print(\"list_x:\", list_x)\n\nadd_item_default()       # [3]\nadd_item_default([1, 2]) # [1, 2, 3]\nadd_item_default()       # [3, 3] (Reuses existing default list!)\n\n# Simple Recursion: Factorial\ndef factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(\"5! factorial =\", factorial(5))",
              "guidedPractice": "Rewrite a function taking a default list parameter safely using 'param=None' to avoid shared mutable state.",
              "independentPractice": "Implement a recursive function sum_digits(n) that computes the sum of all digits in a positive integer.",
              "quickCheck": {
                "question": "Why does a mutable default argument like def f(x=[]) retain values across multiple function calls?",
                "options": [
                  "Python evaluates default arguments only once when the function is defined",
                  "Lists are stored in read-only ROM memory",
                  "Because the global keyword was automatically applied",
                  "It is a compiler bug in Python 3.12"
                ],
                "answer": "Python evaluates default arguments only once when the function is defined"
              },
              "questions": [
                {
                  "question": "Why does a mutable default argument like def f(x=[]) retain values across multiple function calls?",
                  "options": [
                    "Python evaluates default arguments only once when the function is defined",
                    "Lists are stored in read-only ROM memory",
                    "Because the global keyword was automatically applied",
                    "It is a compiler bug in Python 3.12"
                  ],
                  "answer": "Python evaluates default arguments only once when the function is defined",
                  "explanation": ""
                },
                {
                  "question": "What data structure does Python use to manage function calls in progress?",
                  "options": [
                    "Queue (FIFO)",
                    "Call Stack (LIFO)",
                    "Linked List",
                    "Binary Tree"
                  ],
                  "answer": "Call Stack (LIFO)",
                  "explanation": "The function call stack stores active frames in a Last-In/First-Out manner."
                },
                {
                  "question": "What is recursion?",
                  "options": [
                    "A loop that never stops",
                    "A function calling itself",
                    "A function calling another module",
                    "A class constructor"
                  ],
                  "answer": "A function calling itself",
                  "explanation": "Recursion occurs when a function calls itself to solve a smaller subproblem."
                },
                {
                  "question": "If a=5 is passed into def inc(x): x += 1, what is a outside after the call?",
                  "options": [
                    "6",
                    "5",
                    "None",
                    "Error"
                  ],
                  "answer": "5",
                  "explanation": "Integers are immutable; rebinding x inside the function does not affect variable a outside."
                },
                {
                  "question": "If list_a = [1, 2] is passed into def add_item(l): l += [3], what is list_a after the call?",
                  "options": [
                    "[1, 2]",
                    "[1, 2, 3]",
                    "[3]",
                    "Error"
                  ],
                  "answer": "[1, 2, 3]",
                  "explanation": "Lists are mutable; the function modifies the same underlying object in memory."
                },
                {
                  "question": "Why is def append_to(item, target=[]): dangerous in Python?",
                  "options": [
                    "target is evaluated once at definition, sharing the list across calls",
                    "Python throws a SyntaxError on empty brackets",
                    "target cannot be indexed",
                    "It creates an infinite loop"
                  ],
                  "answer": "target is evaluated once at definition, sharing the list across calls",
                  "explanation": "Default arguments are evaluated only once at function definition time, leading to shared state."
                },
                {
                  "question": "What error is raised when recursive calls exceed Python's maximum call stack limit?",
                  "options": [
                    "RecursionError",
                    "StackOverflowError",
                    "MemoryError",
                    "IndexError"
                  ],
                  "answer": "RecursionError",
                  "explanation": "Python raises RecursionError (a subclass of RuntimeError) when the maximum recursion depth is exceeded."
                },
                {
                  "question": "What two essential components must every well-formed recursive function contain?",
                  "options": [
                    "A base case and a recursive step",
                    "A while loop and a break condition",
                    "A try block and an except block",
                    "A global variable and a return"
                  ],
                  "answer": "A base case and a recursive step",
                  "explanation": "A base case halts recursion without further recursive calls; the recursive step reduces the problem toward the base case."
                },
                {
                  "question": "What happens if a function modifies a list passed to it as an argument?",
                  "options": [
                    "The original list in the caller is modified because lists are mutable",
                    "A copy is modified while the original remains unchanged",
                    "Python raises an UnboundLocalError",
                    "The caller's variable is set to None"
                  ],
                  "answer": "The original list in the caller is modified because lists are mutable",
                  "explanation": "Python uses 'pass-by-object-reference'. Modifying a mutable object in-place directly affects the caller's object."
                },
                {
                  "question": "What happens if a function reassigns an integer parameter: x = x + 1 ?",
                  "options": [
                    "Only the local variable x changes; the caller's integer is unchanged",
                    "The caller's integer is also updated",
                    "An error occurs because integers are immutable",
                    "x becomes a float"
                  ],
                  "answer": "Only the local variable x changes; the caller's integer is unchanged",
                  "explanation": "Integers are immutable. Reassigning x points the local name to a new integer object, leaving the caller's variable unchanged."
                },
                {
                  "question": "Which data structure models the function call stack under the hood?",
                  "options": [
                    "LIFO (Last-In, First-Out) stack",
                    "FIFO (First-In, First-Out) queue",
                    "Binary Search Tree",
                    "Hash Map"
                  ],
                  "answer": "LIFO (Last-In, First-Out) stack",
                  "explanation": "The call stack operates as a LIFO structure: the most recently invoked function frame is popped first upon return."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-5-3",
            "title": "Module 3 Quiz: Mutability & Recursion",
            "questions_count": 5
          }
        },
        {
          "id": "mod-5-4",
          "moduleNumber": 4,
          "title": "Scopes & Namespaces",
          "lessons": [
            {
              "id": "les-5-4-1",
              "title": "Namespaces (Built-in, Global, Local) & Global Keyword",
              "objective": "Understand objects, namespaces, scope search order (LEGB), and modify global variables using the global keyword.",
              "explanation": "### 1. Objects & Namespaces in Python\n- **Object**: In general, anything that can be assigned to a variable in Python is referred to as an **object** (strings, integers, floats, lists, functions, modules are all objects).\n- **Namespace**: A namespace is a collection of currently defined names along with information about the object that the name references. It ensures that names are unique and won't lead to conflicts.\n\n```python\ndef greet_1():\n    a = \"Hello\"\n    print(a, id(a))\n\ndef greet_2():\n    a = \"Hey\"\n    print(a, id(a))\n\ngreet_1()\ngreet_2()\n# Both have independent 'a' variables in separate namespaces!\n```\n\n---\n\n### 2. The Three Types of Namespaces\n1. **Built-in Namespace**: Created when we start executing a Python program and exists as long as the program is running. This is why built-in functions like `id()`, `print()`, `len()` are always available from any part of your code.\n2. **Global Namespace**: Includes all names defined directly in a module (outside of all functions and classes). It is created when the module is loaded and lasts until the program ends.\n3. **Local Namespace**: Modules contain various functions. A new local namespace is created **when a function is called**, and lasts only until that function returns.\n\n---\n\n### 3. Scope of a Name & Search Order (LEGB)\nIn Python, the scope of a name refers to where it can be seen and used. Python searches for names in this strict order:\n1. **L**ocal Namespace (inside the current function)\n2. **E**nclosing Namespace (in enclosing nested functions)\n3. **G**lobal Namespace (top-level module)\n4. **B**uilt-in Namespace (Python built-ins)\n\n---\n\n### 4. Global vs Local Variables\n- **Global Variable**: Defined outside of all functions, accessible everywhere for reading:\n  ```python\n  x = \"Global Variable\"\n  def foo():\n      print(x)  # Reads global x successfully\n  foo()\n  ```\n- **Local Variable**: Defined inside a function. If accessed outside:\n  ```python\n  def foo():\n      y = \"Local Variable\"\n  foo()\n  # print(y) -> Raises NameError: name 'y' is not defined!\n  ```\n\n---\n\n### 5. Modifying Global Variables (`global` keyword)\nIf you assign to a variable inside a function without `global`, Python creates a brand-new local variable. To modify the value in the Global Namespace, declare it with `global`:\n```python\nx = \"Global Variable\"\n\ndef foo():\n    global x\n    x = \"Global Change\"\n    print(\"Inside foo:\", x)\n\nprint(x)  # Global Variable\nfoo()     # Inside foo: Global Change\nprint(x)  # Global Change! (Modified permanently)\n```",
              "exampleCode": "# Namespaces Demonstration\ndef greet_1():\n    a = \"Hello\"\n    print(\"greet_1 namespace:\", a, \"| ID:\", id(a))\n\ndef greet_2():\n    a = \"Hey\"\n    print(\"greet_2 namespace:\", a, \"| ID:\", id(a))\n\ngreet_1()\ngreet_2()\n\n# Global vs Local Variables\nx = \"Global Variable\"\n\ndef test_scope():\n    x = \"Local Variable\"\n    print(\"Inside test_scope:\", x)\n\nprint(\"Before function call:\", x)\ntest_scope()\nprint(\"After function call (unmodified):\", x)\n\n# Modifying Global Variable with 'global' keyword\ndef modify_global():\n    global x\n    x = \"Global Change\"\n    print(\"Inside modify_global:\", x)\n\nmodify_global()\nprint(\"Outside after modify_global:\", x)",
              "guidedPractice": "Create a global counter variable, and write an increment_counter() function using the global keyword.",
              "independentPractice": "Write code demonstrating shadowing where a local variable has the same name as a built-in function (e.g. max), and explain the consequence.",
              "quickCheck": {
                "question": "Which keyword must be used inside a function to rebind or modify a variable defined in the Global Namespace?",
                "options": [
                  "extern",
                  "nonlocal",
                  "global",
                  "static"
                ],
                "answer": "global"
              },
              "questions": [
                {
                  "question": "Which keyword must be used inside a function to rebind or modify a variable defined in the Global Namespace?",
                  "options": [
                    "extern",
                    "nonlocal",
                    "global",
                    "static"
                  ],
                  "answer": "global",
                  "explanation": ""
                },
                {
                  "question": "What is a namespace in Python?",
                  "options": [
                    "A file folder on disk",
                    "A collection of currently defined names mapped to objects",
                    "A built-in class for strings",
                    "A memory garbage collector"
                  ],
                  "answer": "A collection of currently defined names mapped to objects",
                  "explanation": "A namespace is a dictionary-like mapping of variable names to their referenced objects."
                },
                {
                  "question": "Which namespace exists as long as the Python program runs and provides print() and id()?",
                  "options": [
                    "Local Namespace",
                    "Global Namespace",
                    "Built-in Namespace",
                    "Enclosing Namespace"
                  ],
                  "answer": "Built-in Namespace",
                  "explanation": "The Built-in Namespace is created when Python starts and holds all built-in identifiers."
                },
                {
                  "question": "What is the order of scope resolution in Python (LEGB rule)?",
                  "options": [
                    "Global -> Local -> Built-in",
                    "Local -> Enclosing -> Global -> Built-in",
                    "Built-in -> Global -> Local",
                    "Local -> Global -> Local"
                  ],
                  "answer": "Local -> Enclosing -> Global -> Built-in",
                  "explanation": "Python searches Local, then Enclosing, then Global, and finally Built-in namespaces."
                },
                {
                  "question": "What keyword must be declared inside a function to modify a variable in the Global Namespace?",
                  "options": [
                    "extern",
                    "nonlocal",
                    "global",
                    "public"
                  ],
                  "answer": "global",
                  "explanation": "The global keyword tells Python that assignments apply to the global variable."
                },
                {
                  "question": "What error occurs when accessing a local variable outside its function definition?",
                  "options": [
                    "KeyError",
                    "NameError",
                    "AttributeError",
                    "TypeError"
                  ],
                  "answer": "NameError",
                  "explanation": "Python raises NameError: name is not defined when accessing an unreferenced local variable from the outer scope."
                },
                {
                  "question": "What order does Python follow to resolve variable names (the LEGB rule)?",
                  "options": [
                    "Local -> Enclosing -> Global -> Built-in",
                    "Local -> External -> Global -> Base",
                    "Linked -> Environment -> Global -> Built-in",
                    "Logical -> Enclosing -> General -> Base"
                  ],
                  "answer": "Local -> Enclosing -> Global -> Built-in",
                  "explanation": "Python searches namespaces in sequence: Local (inside current function), Enclosing (outer functions), Global (module level), Built-in (built-in functions/constants)."
                },
                {
                  "question": "When is the 'nonlocal' keyword used in Python?",
                  "options": [
                    "To modify a variable in the nearest enclosing outer function scope",
                    "To declare a variable across different modules",
                    "To access built-in functions",
                    "To create a permanent disk variable"
                  ],
                  "answer": "To modify a variable in the nearest enclosing outer function scope",
                  "explanation": "nonlocal allows a nested inner function to bind and modify a variable in its enclosing outer function's scope (excluding global)."
                },
                {
                  "question": "What error occurs if you read a variable inside a function before assigning to it locally: print(x); x = 5 ?",
                  "options": [
                    "UnboundLocalError",
                    "NameError",
                    "AttributeError",
                    "ValueError"
                  ],
                  "answer": "UnboundLocalError",
                  "explanation": "Because x is assigned locally later in the function, Python marks x as local for the entire scope; accessing it before assignment raises UnboundLocalError."
                },
                {
                  "question": "Can a function read a global variable without using the 'global' keyword?",
                  "options": [
                    "True",
                    "False"
                  ],
                  "answer": "True",
                  "explanation": "The global keyword is only needed when modifying or rebinding a global variable. Reading it works automatically via LEGB lookup."
                },
                {
                  "question": "Which built-in function returns a dictionary of the current local namespace?",
                  "options": [
                    "locals()",
                    "globals()",
                    "vars()",
                    "dir()"
                  ],
                  "answer": "locals()",
                  "explanation": "locals() returns a dictionary representing the current local symbol table."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-5-4",
            "title": "Module 4 Quiz: Scopes & Namespaces",
            "questions_count": 5
          }
        }
      ]
    },
    {
      "id": "unit-6",
      "unitNumber": 6,
      "title": "Standard Library, OOP, Exceptions & Dates",
      "description": "Exhaustive advanced topics from the syllabus: Built-in Functions table (print, int, str, id, round, bool, ord, chr, list, tuple, set, dict, float, type, min, max, sum, sorted, sorted reverse=True, len), functional tools (map, filter, reduce), random module (randint, choice), Object-Oriented Programming (classes, self, __init__, instance vs class attributes, instance/class/static methods with comparison table, encapsulation, inheritance IS-A, super(), method overriding, multilevel inheritance, composition HAS-A), Errors & Exceptions (Syntax errors vs exceptions, raise ValueError, try-except, specific & multiple exceptions), and Dates & Times (datetime, date, time, timedelta, time difference, strftime formatting, strptime parsing).",
      "estimatedHours": 14,
      "learningObjectives": [
        "Leverage the built-in functions library and functional tools (map, filter, reduce)",
        "Import modules, use aliases, and generate randomness with the random module (randint, choice)",
        "Construct classes, instantiate objects, and differentiate instance, class, and static methods",
        "Apply OOP principles: Encapsulation, Inheritance (IS-A), Overriding, super(), and Composition (HAS-A)",
        "Handle runtime exceptions with try-except, raise custom exceptions, and handle multiple error types",
        "Manipulate dates, times, durations (timedelta), format with strftime, and parse with strptime"
      ],
      "modules": [
        {
          "id": "mod-6-1",
          "moduleNumber": 1,
          "title": "Built-in Functions & Standard Library",
          "lessons": [
            {
              "id": "les-6-1-1",
              "title": "Built-in Functions, Map, Filter, Reduce & Random",
              "objective": "Utilize core Python built-ins, functional programming helpers (map, filter, reduce), and the random module.",
              "explanation": "### 1. Essential Built-in Functions from the Syllabus\nPython includes a rich collection of built-in functions always available without importing:\n\n| Function | Description & Usage | Example | Output |\n|---|---|---|---|\n| `print()` | Prints message to standard output device. | `print(\"Hello\")` | Hello |\n| `int()` | Converts valid data of any type to integer. | `int(\"42\")` | `42` |\n| `str()` | Converts data of any type to a string. | `str(100)` | `'100'` |\n| `id()` | Finds the unique identity/memory address of an object. | `id(x)` | `14063938...` |\n| `round(n, digits)` | Rounds float value to specified decimal digits. | `round(3.14159, 2)` | `3.14` |\n| `bool()` | Converts value to boolean data type. | `bool(1)` / `bool(0)` | `True` / `False` |\n| `ord(char)` | Gives the integer Unicode code point of a character. | `ord(\"A\")` | `65` |\n| `chr(code)` | Gives character corresponding to the Unicode value. | `chr(65)` | `'A'` |\n| `min()` / `max()` | Returns smallest or largest item in sequence. | `min([3, 1, 4])` | `1` |\n| `sum()` | Returns sum of all numeric items in a sequence. | `sum([1, 2, 3])` | `6` |\n| `sorted(seq)` | Returns a new list with items ordered in increasing order. | `sorted([3, 1, 2])` | `[1, 2, 3]` |\n| `sorted(seq, reverse=True)` | Returns a new list ordered in decreasing order. | `sorted([1, 2, 3], reverse=True)` | `[3, 2, 1]` |\n| `len()` | Returns the length of sequence. | `len(\"EduMind\")` | `7` |\n\n---\n\n### 2. Functional Programming Helpers\n- **`map(function, sequence)`**: Applies a function to each item of a sequence and returns results:\n  ```python\n  nums = [1, 2, 3]\n  squared = list(map(lambda x: x ** 2, nums))  # [1, 4, 9]\n  ```\n- **`filter(function, sequence)`**: Filters elements with the help of a test function returning `True`/`False`:\n  ```python\n  evens = list(filter(lambda x: x % 2 == 0, [1, 2, 3, 4]))  # [2, 4]\n  ```\n- **`reduce(function, iterable)`**: In `functools`, receives a function and iterable; accumulates elements into a single value:\n  ```python\n  from functools import reduce\n  product = reduce(lambda x, y: x * y, [1, 2, 3, 4])  # 24\n  ```\n\n---\n\n### 3. Python Standard Library & Random Module\n- **Module**: Any file containing Python code (`.py`).\n- **Package**: Modules organized into folders.\n- **Importing & Aliasing**:\n  ```python\n  import random\n  from math import factorial as fact\n  print(fact(5))  # 120\n  ```\n- **Random Module Functions**:\n  - `randint(a, b)`: Returns a random integer in the range `[a, b]`:\n    ```python\n    random_int = random.randint(1, 10)\n    ```\n  - `choice(sequence)`: Returns a random element from the sequence:\n    ```python\n    pick = random.choice([\"A\", \"B\", \"C\"])\n    ```",
              "exampleCode": "# Built-In Functions Demonstration\nprint(\"ord('A'):\", ord(\"A\"))\nprint(\"chr(65):\", chr(65))\nprint(\"round(3.14159, 2):\", round(3.14159, 2))\nprint(\"min([15, 3, 8]):\", min([15, 3, 8]))\nprint(\"max([15, 3, 8]):\", max([15, 3, 8]))\nprint(\"sum([10, 20, 30]):\", sum([10, 20, 30]))\nprint(\"sorted reverse=True:\", sorted([4, 1, 9, 2], reverse=True))\n\n# Functional Programming: map, filter, reduce\nnums = [1, 2, 3, 4, 5]\ndoubled = list(map(lambda x: x * 2, nums))\nprint(\"Mapped (doubled):\", doubled)\n\nevens = list(filter(lambda x: x % 2 == 0, nums))\nprint(\"Filtered (evens):\", evens)\n\nfrom functools import reduce\nsum_all = reduce(lambda a, b: a + b, nums)\nprint(\"Reduced (sum):\", sum_all)\n\n# Random Module\nimport random\nrandom_integer = random.randint(1, 10)\nprint(\"Random integer (1-10):\", random_integer)\nrandom_ele = random.choice([\"A\", \"B\", \"C\"])\nprint(\"Random choice:\", random_ele)",
              "guidedPractice": "Use map() to convert a list of temperature strings ['20.5', '30.1', '15.8'] into floats, and find the maximum.",
              "independentPractice": "Simulate rolling a 6-sided die 100 times using random.randint(1, 6) and count how many times a 6 appears.",
              "quickCheck": {
                "question": "What is the return type of reduce() from functools when applied over a sequence?",
                "options": [
                  "Another list of equal length",
                  "A single accumulated value",
                  "A generator object",
                  "A dictionary"
                ],
                "answer": "A single accumulated value"
              },
              "questions": [
                {
                  "question": "What is the return type of reduce() from functools when applied over a sequence?",
                  "options": [
                    "Another list of equal length",
                    "A single accumulated value",
                    "A generator object",
                    "A dictionary"
                  ],
                  "answer": "A single accumulated value",
                  "explanation": ""
                },
                {
                  "question": "Which block runs regardless of whether an exception occurred?",
                  "options": [
                    "catch",
                    "finally",
                    "else",
                    "except"
                  ],
                  "answer": "finally",
                  "explanation": "The finally block always executes, whether or not an exception occurred."
                },
                {
                  "question": "What exception is raised when dividing by zero?",
                  "options": [
                    "ValueError",
                    "TypeError",
                    "ZeroDivisionError",
                    "ArithmeticError"
                  ],
                  "answer": "ZeroDivisionError",
                  "explanation": "Python raises ZeroDivisionError when dividing by zero."
                },
                {
                  "question": "What is the output?\n\ntry:\n    x = int('hello')\nexcept ValueError:\n    print('Invalid')\nfinally:\n    print('Done')",
                  "options": [
                    "Invalid",
                    "Done",
                    "Invalid\\nDone",
                    "Error"
                  ],
                  "answer": "Invalid\\nDone",
                  "explanation": "ValueError is caught, printing 'Invalid'. finally always runs, printing 'Done'."
                },
                {
                  "question": "What is the purpose of 'except Exception as e'?",
                  "options": [
                    "Skip the error",
                    "Catch the exception and store it in variable e",
                    "Create a new exception",
                    "Ignore all errors"
                  ],
                  "answer": "Catch the exception and store it in variable e",
                  "explanation": "'as e' stores the exception object in variable e for inspection."
                },
                {
                  "question": "What is the output?\n\ndef safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return 'Cannot divide by zero'\n    finally:\n        print('Operation complete')\n\nresult = safe_divide(10, 0)\nprint(result)",
                  "options": [
                    "Operation complete\\nCannot divide by zero",
                    "Cannot divide by zero\\nOperation complete",
                    "Error",
                    "Operation complete"
                  ],
                  "answer": "Operation complete\\nCannot divide by zero",
                  "explanation": "finally runs first (prints), then the except return value is assigned to result."
                },
                {
                  "question": "You can have multiple except blocks for different exception types.",
                  "options": [
                    "True",
                    "False"
                  ],
                  "answer": "True",
                  "explanation": "Python allows multiple except blocks to handle different exception types."
                },
                {
                  "question": "What does 'with open(file) as f' ensure?",
                  "options": [
                    "File is always closed",
                    "File is encrypted",
                    "File is read-only",
                    "File is backed up"
                  ],
                  "answer": "File is always closed",
                  "explanation": "The 'with' context manager ensures the file is properly closed after use."
                },
                {
                  "question": "What is the output?\n\ntry:\n    nums = [1, 2, 3]\n    print(nums[5])\nexcept IndexError:\n    print('Out of range')\nexcept Exception:\n    print('Other error')",
                  "options": [
                    "Out of range",
                    "Other error",
                    "3",
                    "Error"
                  ],
                  "answer": "Out of range",
                  "explanation": "IndexError is caught by the first matching except block."
                },
                {
                  "question": "What keyword is used to manually raise an exception?",
                  "options": [
                    "throw",
                    "raise",
                    "error",
                    "except"
                  ],
                  "answer": "raise",
                  "explanation": "The 'raise' keyword manually triggers an exception."
                },
                {
                  "question": "What happens when this code runs?\n\ndef validate_age(age):\n    if age < 0:\n        raise ValueError('Age cannot be negative')\n    return age\n\ntry:\n    validate_age(-5)\nexcept ValueError as e:\n    print(e)",
                  "options": [
                    "Age cannot be negative",
                    "-5",
                    "Error",
                    "None"
                  ],
                  "answer": "Age cannot be negative",
                  "explanation": "raise ValueError triggers the exception with the custom message."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-6-1",
            "title": "Module 1 Quiz: Built-ins & Random",
            "questions_count": 5
          }
        },
        {
          "id": "mod-6-2",
          "moduleNumber": 2,
          "title": "OOP: Classes, Attributes & Methods",
          "lessons": [
            {
              "id": "les-6-2-1",
              "title": "Classes, Instance vs Class Attributes & Method Types",
              "objective": "Build classes, initialize with __init__, contrast instance vs class attributes, and implement instance, class (@classmethod), and static (@staticmethod) methods.",
              "explanation": "### 1. Classes & Objects\n**Classes** are blueprints used to bundle related attributes (data) and methods (behavior) together.\n- **Syntax**: `class className:`\n- **`self`**: The parameter passed to methods containing the current object instance.\n- **Special Method `__init__`**: The constructor method called automatically when creating an object to initialize attributes.\n- **Instance of Class**: Creating an instance produces an **Object**:\n```python\nclass Mobile:\n    def __init__(self, model):\n        self.model = model\n\nmobile_obj = Mobile(\"iPhone 17 Pro\")\nprint(mobile_obj.model)  # iPhone 17 Pro\n```\n\n---\n\n### 2. Updating Attributes through Methods\nIt is best practice in OOP to update attributes through dedicated methods rather than raw external mutation:\n```python\nclass Mobile:\n    def __init__(self, model):\n        self.model = model\n    def update_model(self, model):\n        self.model = model\n```\n\n---\n\n### 3. Instance Attributes vs Class Attributes\n- **Instance Attributes**: Attributes whose value differs for each individual instance. Modelled as `self.attribute`.\n- **Class Attributes**: Attributes whose values stay **common for all objects** of the class. Defined directly within the class body:\n```python\nclass Cart:\n    flat_discount = 0  # Class Attribute\n    min_bill = 100     # Class Attribute\n\n    def __init__(self):\n        self.items = {}  # Instance Attribute\n```\n\n---\n\n### 4. The Three Types of Methods (Complete Comparison Table)\n| Method Type | Parameter | Decorator | How Accessed | Primary Purpose |\n|---|---|---|---|---|\n| **Instance Methods** | `self` as 1st parameter | No decorator required | `object.method()` | Access and modify instance-specific data (`self.items`). |\n| **Class Methods** | `cls` as 1st parameter | `@classmethod` | `Class.method()` or `obj.method()` | Access and modify class-level attributes (`cls.flat_discount`). |\n| **Static Methods** | No `self` or `cls` | `@staticmethod` | `Class.method()` or `obj.method()` | Utility functions that logically belong to the class without accessing internal state. |\n\n```python\nclass Cart:\n    flat_discount = 0\n\n    def __init__(self):\n        self.items = {}\n\n    def add_item(self, item_name, quantity):  # Instance Method\n        self.items[item_name] = quantity\n\n    @classmethod\n    def update_flat_discount(cls, new_discount):  # Class Method\n        cls.flat_discount = new_discount\n\n    @staticmethod\n    def greet():  # Static Method\n        print(\"Have a Great Shopping!\")\n```",
              "exampleCode": "# Class with Instance Attributes\nclass Mobile:\n    def __init__(self, model, price):\n        self.model = model\n        self.price = price\n\n    def get_model(self):\n        print(\"Model:\", self.model)\n\n    def update_model(self, new_model):\n        self.model = new_model\n\nmobile1 = Mobile(\"iPhone 17 Pro\", 120000)\nmobile2 = Mobile(\"Samsung Galaxy S25\", 80000)\nprint(mobile1.model, mobile1.price)\nprint(mobile2.model, mobile2.price)\nmobile1.update_model(\"iPhone 17 Pro Max\")\nmobile1.get_model()\n\n# Class Attributes and Method Types Demo\nclass Cart:\n    flat_discount = 0\n    min_bill = 100\n\n    def __init__(self):\n        self.items = {}\n\n    def add_item(self, item, qty):\n        self.items[item] = qty\n\n    def display_items(self):\n        print(\"Cart items:\", self.items)\n\n    @classmethod\n    def update_flat_discount(cls, new_val):\n        cls.flat_discount = new_val\n\n    @staticmethod\n    def greet():\n        print(\"Have a Great Shopping\")\n\n# Executing method types\ncart1 = Cart()\ncart1.add_item(\"book\", 3)\ncart1.display_items()\n\nCart.update_flat_discount(25)\nprint(\"Updated class discount:\", Cart.flat_discount)\n\nCart.greet()",
              "guidedPractice": "Create a BankAccount class with a class attribute interest_rate = 0.04, instance attribute balance, and a deposit method.",
              "independentPractice": "Implement a class method from_string() that parses 'iPhone 17, 120000' and constructs a new Mobile instance.",
              "quickCheck": {
                "question": "Which decorator is used to mark a method that operates on the class itself via the cls parameter?",
                "options": [
                  "@staticmethod",
                  "@classmethod",
                  "@property",
                  "@instancemethod"
                ],
                "answer": "@classmethod"
              },
              "questions": [
                {
                  "question": "Which decorator is used to mark a method that operates on the class itself via the cls parameter?",
                  "options": [
                    "@staticmethod",
                    "@classmethod",
                    "@property",
                    "@instancemethod"
                  ],
                  "answer": "@classmethod",
                  "explanation": ""
                },
                {
                  "question": "Which special method is used to initialize attributes when an object is instantiated?",
                  "options": [
                    "__start__",
                    "__init__",
                    "__create__",
                    "__construct__"
                  ],
                  "answer": "__init__",
                  "explanation": "__init__ is the constructor method called automatically when creating a class instance."
                },
                {
                  "question": "What does the first parameter self in an instance method represent?",
                  "options": [
                    "The Python interpreter",
                    "The current instance of the class",
                    "The superclass",
                    "A global variable"
                  ],
                  "answer": "The current instance of the class",
                  "explanation": "self represents the specific object instance invoking the method."
                },
                {
                  "question": "What distinguishes a Class Attribute from an Instance Attribute?",
                  "options": [
                    "Class attributes are shared across all instances; instance attributes differ per object",
                    "Class attributes cannot be modified",
                    "Instance attributes use @classmethod",
                    "They are identical"
                  ],
                  "answer": "Class attributes are shared across all instances; instance attributes differ per object",
                  "explanation": "Class attributes belong to the class itself, whereas instance attributes belong to specific instances."
                },
                {
                  "question": "Which decorator marks a method that receives cls as its first parameter instead of self?",
                  "options": [
                    "@staticmethod",
                    "@classmethod",
                    "@instancemethod",
                    "@property"
                  ],
                  "answer": "@classmethod",
                  "explanation": "@classmethod marks class methods and automatically passes cls."
                },
                {
                  "question": "What parameters do @staticmethod methods take for class or instance access?",
                  "options": [
                    "Must take self",
                    "Must take cls",
                    "Neither self nor cls",
                    "Takes both self and cls"
                  ],
                  "answer": "Neither self nor cls",
                  "explanation": "Static methods are plain utility functions bundled inside a class; they do not receive self or cls."
                },
                {
                  "question": "What is the purpose of the first parameter 'self' in an instance method?",
                  "options": [
                    "It represents the specific instance of the class being operated on",
                    "It is a Python keyword for inheritance",
                    "It points to the class definition itself",
                    "It acts as a constructor function"
                  ],
                  "answer": "It represents the specific instance of the class being operated on",
                  "explanation": "self references the current object instance, allowing access to instance attributes and methods."
                },
                {
                  "question": "How do class attributes differ from instance attributes?",
                  "options": [
                    "Class attributes are shared across all instances; instance attributes belong to a specific object",
                    "Class attributes cannot be modified",
                    "Instance attributes are created outside __init__",
                    "Class attributes must be integers"
                  ],
                  "answer": "Class attributes are shared across all instances; instance attributes belong to a specific object",
                  "explanation": "Class attributes are defined on the class body and shared by all instances, whereas instance attributes (self.x) belong to each specific object."
                },
                {
                  "question": "Which decorator is used to define a class method that receives the class 'cls' as its first argument?",
                  "options": [
                    "@classmethod",
                    "@staticmethod",
                    "@property",
                    "@instancemethod"
                  ],
                  "answer": "@classmethod",
                  "explanation": "@classmethod marks a method that receives the class (cls) rather than an instance (self), commonly used for alternative constructors."
                },
                {
                  "question": "What does the @staticmethod decorator do in Python?",
                  "options": [
                    "Defines a method that takes neither self nor cls as its first parameter",
                    "Prevents a method from being overridden",
                    "Makes a method execute on program startup",
                    "Freezes attributes from being changed"
                  ],
                  "answer": "Defines a method that takes neither self nor cls as its first parameter",
                  "explanation": "@staticmethod creates a plain function attached to the class namespace that has no access to instance (self) or class (cls) state."
                },
                {
                  "question": "What is the __init__ method commonly called in Python?",
                  "options": [
                    "The constructor or initializer method",
                    "The destructor method",
                    "The static compiler",
                    "The class validator"
                  ],
                  "answer": "The constructor or initializer method",
                  "explanation": "__init__ is automatically called when a new instance is created to initialize its attributes."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-6-2",
            "title": "Module 2 Quiz: Classes & Methods",
            "questions_count": 5
          }
        },
        {
          "id": "mod-6-3",
          "moduleNumber": 3,
          "title": "OOP Principles: Inheritance & Composition",
          "lessons": [
            {
              "id": "les-6-3-1",
              "title": "Encapsulation, Inheritance, Super(), Overriding & Composition",
              "objective": "Apply encapsulation, model IS-A inheritance hierarchies, access superclasses via super(), override methods, and distinguish composition (HAS-A).",
              "explanation": "### 1. Object-Oriented Programming System (OOPS)\nOOPS is a way of designing and developing software that is robust, modular, and easy to change.\n- **Bundling Data**: Ensure related information and behaviors are bundled together.\n- **Encapsulation**: Bundling of related properties (attributes) and actions (methods) together into a single cohesive class.\n\n---\n\n### 2. Inheritance (The IS-A Relationship)\n**Inheritance** is a mechanism by which a subclass inherits attributes and methods from a superclass.\n- **When to use**: Prefer modeling with inheritance when classes have an **IS-A** relationship (e.g., *ElectronicItem IS-A Product*, *Laptop IS-A ElectronicItem*).\n\n```python\nclass Product:\n    def __init__(self, name):\n        self.name = name\n\n    def display_product_details(self):\n        print(\"Product:\", self.name)\n\nclass ElectronicItem(Product):\n    pass\n\ne = ElectronicItem(\"TV\")\ne.display_product_details()  # Product: TV\n```\n- **Superclass vs Subclass**:\n  - The subclass automatically inherits all attributes & methods from its superclass.\n  - The superclass **cannot** access methods or attributes of the subclass.\n\n---\n\n### 3. Calling Super Class Method: `super()`\nThe `super()` function allows a subclass to invoke methods defined in its parent superclass without hardcoding the parent's class name:\n```python\nclass ElectronicItem(Product):\n    def display_product_details(self):\n        super().display_product_details()  # Calls Product method!\n        print(\"Warranty:\", self.warranty_in_months, \"months\")\n\n    def set_warranty(self, warranty_in_months):\n        self.warranty_in_months = warranty_in_months\n```\n\n---\n\n### 4. Method Overriding\nWhen a subclass defines a method with the **exact same name** as a method in its superclass, the subclass method overrides and takes precedence for instances of that subclass:\n```python\nclass Product:\n    def display(self):\n        print(\"Superclass Method\")\n\nclass ElectronicItem(Product):\n    def display(self):\n        print(\"Subclass Method\")  # Overrides superclass!\n```\n\n---\n\n### 5. MultiLevel Inheritance\nInheriting from a class that is itself a subclass:\n`Product` $\\rightarrow$ `ElectronicItem` $\\rightarrow$ `Laptop`\n```python\nclass Product: pass\nclass ElectronicItem(Product): pass\nclass Laptop(ElectronicItem): pass\n```\n\n---\n\n### 6. Inheritance vs Composition (IS-A vs HAS-A)\nModeling instances of one class as attributes of another class is called **Composition**.\n- Prefer inheritance when there is an **IS-A** relationship.\n- Prefer composition when there is a **HAS-A** relationship.\n\n| Relationship Type | Paradigm | Real-World Example |\n|---|---|---|\n| **IS-A** | **Inheritance** | *Car is a vehicle* / *Truck is a vehicle* |\n| **HAS-A** | **Composition** | *Car has a Tyre* / *Order has a product* |\n\n```python\nclass Order:\n    def __init__(self):\n        self.items_in_cart = []\n\n    def add_item(self, product, quantity):\n        self.items_in_cart.append((product, quantity))\n```",
              "exampleCode": "# Inheritance Hierarchy: Product -> ElectronicItem\nclass Product:\n    def __init__(self, name):\n        self.name = name\n\n    def display_product_details(self):\n        print(f\"Product: {self.name}\")\n\nclass ElectronicItem(Product):\n    def set_warranty(self, warranty_in_months):\n        self.warranty_in_months = warranty_in_months\n\n    # Overriding method with super() call\n    def display_product_details(self):\n        super().display_product_details()\n        print(f\"Warranty: {self.warranty_in_months} months\")\n\nlaptop = ElectronicItem(\"ThinkPad X1\")\nlaptop.set_warranty(36)\nlaptop.display_product_details()\n\n# MultiLevel Inheritance\nclass Laptop(ElectronicItem):\n    pass\n\nl = Laptop(\"Dell XPS\")\nl.set_warranty(24)\nl.display_product_details()\n\n# Composition (Order HAS-A Product)\nclass Order:\n    def __init__(self):\n        self.items_in_cart = []\n\n    def add_item(self, product, quantity):\n        self.items_in_cart.append((product, quantity))\n\n    def display_order_details(self):\n        for prod, qty in self.items_in_cart:\n            print(f\"- {qty}x {prod.name}\")\n\nmy_order = Order()\nmy_order.add_item(Product(\"Milk\"), 2)\nmy_order.add_item(Product(\"Bread\"), 1)\nmy_order.display_order_details()",
              "guidedPractice": "Model Vehicle (superclass) and ElectricCar (subclass calling super().__init__ with battery_capacity).",
              "independentPractice": "Implement a University class containing Department objects using composition (HAS-A).",
              "quickCheck": {
                "question": "Which design paradigm represents a 'Car has a Tyre' relationship?",
                "options": [
                  "Inheritance (IS-A)",
                  "Composition (HAS-A)",
                  "Polymorphism",
                  "Recursion"
                ],
                "answer": "Composition (HAS-A)"
              },
              "questions": [
                {
                  "question": "Which design paradigm represents a 'Car has a Tyre' relationship?",
                  "options": [
                    "Inheritance (IS-A)",
                    "Composition (HAS-A)",
                    "Polymorphism",
                    "Recursion"
                  ],
                  "answer": "Composition (HAS-A)",
                  "explanation": ""
                },
                {
                  "question": "What is the OOP concept of bundling properties and actions together into a class?",
                  "options": [
                    "Inheritance",
                    "Encapsulation",
                    "Polymorphism",
                    "Abstraction"
                  ],
                  "answer": "Encapsulation",
                  "explanation": "Encapsulation is bundling related data and methods into a single unit (class)."
                },
                {
                  "question": "When should you prefer modeling with Inheritance?",
                  "options": [
                    "When classes have an IS-A relationship",
                    "When classes have a HAS-A relationship",
                    "When classes have no common attributes",
                    "Only for math formulas"
                  ],
                  "answer": "When classes have an IS-A relationship",
                  "explanation": "Inheritance models IS-A relationships, such as ElectronicItem is a Product."
                },
                {
                  "question": "Which built-in function allows a subclass to call methods defined in its superclass?",
                  "options": [
                    "parent()",
                    "super()",
                    "base()",
                    "inherit()"
                  ],
                  "answer": "super()",
                  "explanation": "super() delegates method calls to the parent superclass."
                },
                {
                  "question": "What is method overriding?",
                  "options": [
                    "Calling a method multiple times",
                    "A subclass defining a method with the same name as in its superclass to alter behavior",
                    "Deleting a method",
                    "Renaming a method"
                  ],
                  "answer": "A subclass defining a method with the same name as in its superclass to alter behavior",
                  "explanation": "Method overriding allows a subclass to provide a specific implementation of a superclass method."
                },
                {
                  "question": "Which example represents Composition (HAS-A relationship)?",
                  "options": [
                    "Truck is a vehicle",
                    "ElectronicItem is a Product",
                    "Order has a product",
                    "Laptop is an ElectronicItem"
                  ],
                  "answer": "Order has a product",
                  "explanation": "Order has a product (or Car has a Tyre) is a composition HAS-A relationship."
                },
                {
                  "question": "How is a private attribute indicated by convention in Python?",
                  "options": [
                    "Prefixing the attribute name with two leading underscores (e.g., __balance)",
                    "Using the private keyword",
                    "Suffixing with an exclamation mark",
                    "Enclosing in curly braces"
                  ],
                  "answer": "Prefixing the attribute name with two leading underscores (e.g., __balance)",
                  "explanation": "Two leading underscores invoke name mangling (e.g., _ClassName__attribute), signaling that it is intended as private."
                },
                {
                  "question": "What is the purpose of the super() function in child class methods?",
                  "options": [
                    "Calls the method implementation from the parent (superclass)",
                    "Prevents the method from being overridden",
                    "Deletes the child instance",
                    "Upgrades execution speed"
                  ],
                  "answer": "Calls the method implementation from the parent (superclass)",
                  "explanation": "super() delegates method calls to a parent or sibling class in the Method Resolution Order (MRO)."
                },
                {
                  "question": "What is method overriding in object-oriented programming?",
                  "options": [
                    "A subclass providing its own specific implementation of a method defined in its parent class",
                    "Defining multiple methods with the same name but different argument counts",
                    "Deleting a method at runtime",
                    "Calling two methods in parallel"
                  ],
                  "answer": "A subclass providing its own specific implementation of a method defined in its parent class",
                  "explanation": "Overriding allows a derived class to customize or replace behavior inherited from its base class."
                },
                {
                  "question": "What design principle does composition follow over inheritance?",
                  "options": [
                    "'Has-a' relationship instead of 'Is-a' relationship",
                    "'Is-a' relationship instead of 'Has-a' relationship",
                    "All classes must inherit from three parents",
                    "Classes cannot contain references to other objects"
                  ],
                  "answer": "'Has-a' relationship instead of 'Is-a' relationship",
                  "explanation": "Composition models systems where an object 'has-a' component (e.g. Car has an Engine) rather than 'is-a' subtype."
                },
                {
                  "question": "Which built-in function checks whether an object is an instance of a particular class or subclass?",
                  "options": [
                    "isinstance(obj, ClassName)",
                    "typeof(obj, ClassName)",
                    "issubset(obj, ClassName)",
                    "check_class(obj, ClassName)"
                  ],
                  "answer": "isinstance(obj, ClassName)",
                  "explanation": "isinstance(object, classinfo) returns True if the object is an instance or subclass of the given class."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-6-3",
            "title": "Module 3 Quiz: Inheritance & Composition",
            "questions_count": 5
          }
        },
        {
          "id": "mod-6-4",
          "moduleNumber": 4,
          "title": "Errors & Exception Handling",
          "lessons": [
            {
              "id": "les-6-4-1",
              "title": "Syntax Errors vs Exceptions & Try-Except Blocks",
              "objective": "Distinguish syntax errors from exceptions, raise custom exceptions with raise, and handle specific errors with try-except.",
              "explanation": "### 1. Errors & Exceptions\nIn Python, errors fall into two major categories:\n1. **Syntax Errors**: Parsing errors that occur when the code violates Python's grammar rules.\n   ```python\n   # if True print(\"Hello\")  -> SyntaxError: invalid syntax\n   ```\n   - **Crucial Rule**: When there is a syntax error, the program **will not execute at all**, even if that flawed line of code is never reached!\n2. **Exceptions**: Errors detected during execution (runtime), when syntax is valid but an operation fails.\n   ```python\n   print(5 / 0)  # ZeroDivisionError: division by zero\n   ```\n\n---\n\n### 2. Raising Exceptions (`raise`)\nYou can trigger exceptions manually using the `raise` keyword:\n```python\nraise ValueError(\"Unexpected Value!!\")\n\ndef divide(x, y):\n    if y == 0:\n        raise ValueError(\"Cannot divide by zero\")\n    return x / y\n```\n\n---\n\n### 3. Handling Exceptions with `try - except`\nWhenever an exception occurs at some line inside a `try` block, execution immediately halts at that line and jumps straight to the matching `except` block:\n```python\ndef divide(x, y):\n    try:\n        result = x / y\n    except TypeError:\n        return \"Invalid input\"\n    return result\n\nprint(divide(10, 5))   # 2.0\nprint(divide(10, \"a\")) # Invalid input\n```\n\n---\n\n### 4. Handling Specific & Multiple Exceptions\nYou should specifically mention exception names to handle distinct errors cleanly:\n```python\ntry:\n    result = 12 / \"a\"\n    print(result)\nexcept ZeroDivisionError:\n    print(\"Denominator can't be 0\")\nexcept ValueError:\n    print(\"Input should be an integer\")\nexcept Exception as e:\n    print(\"Unhandled exception:\", e)\n```",
              "exampleCode": "# Catching Specific Exception (ZeroDivisionError)\ndef safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return \"Denominator can't be 0\"\n\nprint(\"10 / 2 =\", safe_divide(10, 2))\nprint(\"10 / 0 =\", safe_divide(10, 0))\n\n# Raising Exceptions\ndef validate_age(age):\n    if age < 0:\n        raise ValueError(\"Age cannot be negative!\")\n    return f\"Valid age: {age}\"\n\ntry:\n    print(validate_age(20))\n    print(validate_age(-5))\nexcept ValueError as err:\n    print(\"Caught expected error:\", err)\n\n# Multiple Exceptions Demonstration\ntest_inputs = [(10, 2), (10, 0), (10, \"x\")]\nfor x, y in test_inputs:\n    try:\n        res = x / y\n        print(f\"{x} / {y} = {res}\")\n    except ZeroDivisionError:\n        print(f\"{x} / {y} -> Error: Division by zero!\")\n    except TypeError:\n        print(f\"{x} / {y} -> Error: Unsupported operand types!\")",
              "guidedPractice": "Write a function parse_number(text) that converts text to int inside a try block, catching ValueError.",
              "independentPractice": "Implement a safe dictionary lookup function that catches KeyError and returns a custom message.",
              "quickCheck": {
                "question": "What is the primary difference between a SyntaxError and an Exception in Python?",
                "options": [
                  "Syntax errors occur during parsing before any code runs; exceptions are detected during runtime execution",
                  "Syntax errors can be handled with try-except; exceptions cannot",
                  "Exceptions stop code before execution begins",
                  "There is no difference"
                ],
                "answer": "Syntax errors occur during parsing before any code runs; exceptions are detected during runtime execution"
              },
              "questions": [
                {
                  "question": "What is the primary difference between a SyntaxError and an Exception in Python?",
                  "options": [
                    "Syntax errors occur during parsing before any code runs; exceptions are detected during runtime execution",
                    "Syntax errors can be handled with try-except; exceptions cannot",
                    "Exceptions stop code before execution begins",
                    "There is no difference"
                  ],
                  "answer": "Syntax errors occur during parsing before any code runs; exceptions are detected during runtime execution",
                  "explanation": ""
                },
                {
                  "question": "What happens if Python detects a SyntaxError in a script?",
                  "options": [
                    "It executes the valid lines then stops",
                    "The program will not execute at all",
                    "It skips the invalid line",
                    "It asks the user to fix it live"
                  ],
                  "answer": "The program will not execute at all",
                  "explanation": "Syntax errors are parsing errors; execution cannot begin if syntax is invalid."
                },
                {
                  "question": "Which keyword is used to trigger an exception manually in Python?",
                  "options": [
                    "throw",
                    "raise",
                    "trigger",
                    "error"
                  ],
                  "answer": "raise",
                  "explanation": "The raise keyword is used to raise an exception manually."
                },
                {
                  "question": "What occurs when an exception is raised inside a try block?",
                  "options": [
                    "Execution immediately jumps to the matching except block",
                    "The computer shuts down",
                    "The try block runs again from top",
                    "The exception is ignored"
                  ],
                  "answer": "Execution immediately jumps to the matching except block",
                  "explanation": "Execution stops at the offending line in try and transfers immediately to except."
                },
                {
                  "question": "Which exception is raised when dividing a number by zero?",
                  "options": [
                    "ValueError",
                    "ZeroDivisionError",
                    "ArithmeticError",
                    "TypeError"
                  ],
                  "answer": "ZeroDivisionError",
                  "explanation": "Dividing by zero raises a ZeroDivisionError."
                },
                {
                  "question": "How can you handle multiple different exception types differently in Python?",
                  "options": [
                    "Use nested loops",
                    "Chain multiple except blocks for each specific exception type",
                    "Use multiple try blocks for one except",
                    "Exceptions cannot be distinguished"
                  ],
                  "answer": "Chain multiple except blocks for each specific exception type",
                  "explanation": "Multiple except blocks can catch different exception types sequentially."
                },
                {
                  "question": "When does the 'finally' block of a try-except statement execute?",
                  "options": [
                    "Always, regardless of whether an exception was raised or handled",
                    "Only if an exception occurred",
                    "Only if NO exception occurred",
                    "Only when the program shuts down"
                  ],
                  "answer": "Always, regardless of whether an exception was raised or handled",
                  "explanation": "The finally block always runs under all circumstances (even after return statements), making it ideal for cleanup actions."
                },
                {
                  "question": "When does the 'else' block of a try-except-else statement execute?",
                  "options": [
                    "Only when NO exceptions were raised in the try block",
                    "Whenever an unhandled exception occurs",
                    "Before the try block starts",
                    "Only when a TypeError occurs"
                  ],
                  "answer": "Only when NO exceptions were raised in the try block",
                  "explanation": "The else block executes only if the code in the try block ran smoothly without triggering any exceptions."
                },
                {
                  "question": "What keyword is used to manually trigger an exception in Python?",
                  "options": [
                    "raise",
                    "throw",
                    "error",
                    "catch"
                  ],
                  "answer": "raise",
                  "explanation": "In Python, the raise statement is used to trigger an exception (e.g. raise ValueError('Invalid input'))."
                },
                {
                  "question": "Why is catching a bare 'except:' without naming an exception class considered bad practice?",
                  "options": [
                    "It catches system-exiting exceptions like KeyboardInterrupt and SystemExit",
                    "It causes a compiler warning",
                    "It prevents all functions from returning",
                    "It slows down code by 50%"
                  ],
                  "answer": "It catches system-exiting exceptions like KeyboardInterrupt and SystemExit",
                  "explanation": "A bare except catches BaseException subclasses including KeyboardInterrupt (Ctrl+C), making the script hard to terminate."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-6-4",
            "title": "Module 4 Quiz: Errors & Exceptions",
            "questions_count": 5
          }
        },
        {
          "id": "mod-6-5",
          "moduleNumber": 5,
          "title": "Working with Dates & Times",
          "lessons": [
            {
              "id": "les-6-5-1",
              "title": "Working with Dates, Times, Durations & Formatting",
              "objective": "Leverage the datetime module: date, time, datetime, timedelta, time differences, strftime formatting, and strptime parsing.",
              "explanation": "### 1. Python Datetime Module\nPython provides a powerful built-in `datetime` module containing four primary classes:\n1. **`date` class**: Represents a calendar date (year, month, day).\n2. **`time` class**: Represents time of day independent of date (hours, minutes, seconds).\n3. **`datetime` class**: Combines both date and time together.\n4. **`timedelta` class**: Represents duration (difference between two dates or times).\n\n---\n\n### 2. The `date` Class\n```python\nimport datetime\ndate_object = datetime.date(2022, 12, 17)\nprint(date_object)        # 2022-12-17\nprint(date_object.year)   # 2022\nprint(date_object.month)  # 12\nprint(date_object.day)    # 17\n\n# Getting today's current date:\ntoday = datetime.date.today()\nprint(today)\n```\n\n---\n\n### 3. The `time` & `datetime` Classes\n- **`time` Class**:\n  ```python\n  from datetime import time\n  time_obj = time(11, 34, 56)\n  print(time_obj.hour)    # 11\n  print(time_obj.minute)  # 34\n  print(time_obj.second)  # 56\n  ```\n- **`datetime` Class**:\n  ```python\n  from datetime import datetime\n  dt = datetime(2018, 11, 28, 10, 15, 26)\n  print(dt.year)    # 2018\n  print(dt.minute)  # 15\n  ```\n\n---\n\n### 4. `timedelta` & Calculating Time Differences\nA `timedelta` object represents a duration of elapsed time:\n```python\nfrom datetime import timedelta\ndelta = timedelta(days=365, hours=4)\nprint(delta)  # 365 days, 4:00:00\n\n# Calculating difference between two datetime objects:\nimport datetime\ndt1 = datetime.datetime(2021, 2, 5)\ndt2 = datetime.datetime(2022, 1, 1)\nduration = dt2 - dt1\nprint(duration)        # 330 days, 0:00:00\nprint(type(duration))  # <class 'datetime.timedelta'>\n```\n\n---\n\n### 5. Formatting & Parsing Datetime Strings\n- **`strftime(format)` (String From Time)**: Converts a datetime object into a formatted string:\n  - `%d`: Day of month (01-31)\n  - `%b` / `%B`: Month abbreviated / full name\n  - `%m`: Month number (01-12)\n  - `%Y`: 4-digit Year\n  - `%H`: Hour 24-hr / `%I`: Hour 12-hr\n  - `%M`: Minute (00-59)\n  - `%S`: Second (00-59)\n  - `%p`: AM/PM\n  ```python\n  now = datetime.now()\n  print(now.strftime(\"%d %b %Y %I:%M:%S %p\"))  # 05 Feb 2026 09:26:50 AM\n  print(now.strftime(\"%d/%m/%Y, %H:%M:%S\"))     # 05/02/2026, 09:26:50\n  ```\n- **`strptime(string, format)` (String Parse Time)**: Parses a text string and constructs a datetime object:\n  ```python\n  date_string = \"28 November, 2018\"\n  dt_obj = datetime.strptime(date_string, \"%d %B, %Y\")\n  print(dt_obj)  # 2018-11-28 00:00:00\n  ```",
              "exampleCode": "import datetime\nfrom datetime import date, time, timedelta\n\n# Date representation & Today\nd = date(2022, 12, 17)\nprint(\"Representing Date:\", d)\nprint(f\"Year: {d.year}, Month: {d.month}, Day: {d.day}\")\nprint(\"Today's Date:\", date.today())\n\n# Time representation\nt = time(11, 34, 56)\nprint(f\"Time: {t.hour}:{t.minute}:{t.second}\")\n\n# Datetime & Timedelta duration\ndelta = timedelta(days=365, hours=4)\nprint(\"Timedelta duration:\", delta)\n\ndt1 = datetime.datetime(2021, 2, 5)\ndt2 = datetime.datetime(2022, 1, 1)\nduration = dt2 - dt1\nprint(\"Difference (dt2 - dt1):\", duration)\nprint(\"Type of difference:\", type(duration))\n\n# Formatting with strftime\nnow = datetime.datetime(2026, 2, 5, 9, 26, 50)\nfmt1 = now.strftime(\"%d %b %Y %I:%M:%S %p\")\nfmt2 = now.strftime(\"%d/%m/%Y, %H:%M:%S\")\nprint(\"Format 1:\", fmt1)\nprint(\"Format 2:\", fmt2)\n\n# Parsing with strptime\ndate_string = \"28 November, 2018\"\ndate_object = datetime.datetime.strptime(date_string, \"%d %B, %Y\")\nprint(\"Parsed datetime object:\", date_object)",
              "guidedPractice": "Write code to calculate how many days remain until New Year's Eve of the current year using date.today().",
              "independentPractice": "Parse the string '2026-12-25 18:30:00' with strptime and format it to display 'Dec 25, 2026 at 06:30 PM'.",
              "quickCheck": {
                "question": "Which method on a datetime object formats it into a custom string like '05 Feb 2026'?",
                "options": [
                  "strptime()",
                  "strftime()",
                  "format_date()",
                  "to_string()"
                ],
                "answer": "strftime()"
              },
              "questions": [
                {
                  "question": "Which method on a datetime object formats it into a custom string like '05 Feb 2026'?",
                  "options": [
                    "strptime()",
                    "strftime()",
                    "format_date()",
                    "to_string()"
                  ],
                  "answer": "strftime()",
                  "explanation": ""
                },
                {
                  "question": "Which built-in Python module provides objects to work with dates and times?",
                  "options": [
                    "timeit",
                    "calendar",
                    "datetime",
                    "clock"
                  ],
                  "answer": "datetime",
                  "explanation": "The datetime module provides date, time, datetime, and timedelta classes."
                },
                {
                  "question": "Which class in datetime represents duration (difference between two dates or times)?",
                  "options": [
                    "date",
                    "time",
                    "datetime",
                    "timedelta"
                  ],
                  "answer": "timedelta",
                  "explanation": "timedelta represents elapsed duration."
                },
                {
                  "question": "How do you obtain today's current date using the date class?",
                  "options": [
                    "date.now()",
                    "date.today()",
                    "date.current()",
                    "date.get()"
                  ],
                  "answer": "date.today()",
                  "explanation": "date.today() returns a date object containing the current calendar date."
                },
                {
                  "question": "What does the strftime() method do?",
                  "options": [
                    "Parses a string into a date",
                    "Formats a datetime object into a formatted string",
                    "Converts string to uppercase",
                    "Measures function execution time"
                  ],
                  "answer": "Formats a datetime object into a formatted string",
                  "explanation": "strftime (string format time) converts a datetime object into a formatted text string."
                },
                {
                  "question": "What does datetime.strptime('28 November, 2018', '%d %B, %Y') return?",
                  "options": [
                    "A formatted string",
                    "A datetime object 2018-11-28 00:00:00",
                    "A timedelta object",
                    "An integer timestamp"
                  ],
                  "answer": "A datetime object 2018-11-28 00:00:00",
                  "explanation": "strptime (string parse time) parses a string according to a format and returns a datetime object."
                },
                {
                  "question": "Which standard library module is used for working with dates and times in Python?",
                  "options": [
                    "datetime",
                    "clock",
                    "calendar_time",
                    "chronos"
                  ],
                  "answer": "datetime",
                  "explanation": "The datetime module provides classes for manipulating dates, times, and intervals."
                },
                {
                  "question": "Which method formats a datetime object into a readable string according to a format code?",
                  "options": [
                    "strftime()",
                    "strptime()",
                    "to_string()",
                    "format_date()"
                  ],
                  "answer": "strftime()",
                  "explanation": "strftime() (string format time) converts a datetime object into a formatted string (e.g. %Y-%m-%d)."
                },
                {
                  "question": "Which method parses a string into a datetime object using a format pattern?",
                  "options": [
                    "strptime()",
                    "strftime()",
                    "parse_date()",
                    "from_iso()"
                  ],
                  "answer": "strptime()",
                  "explanation": "strptime() (string parse time) parses a string into a datetime object matching the provided directive pattern."
                },
                {
                  "question": "What class in the datetime module represents a duration or the difference between two dates?",
                  "options": [
                    "timedelta",
                    "duration",
                    "timespan",
                    "interval"
                  ],
                  "answer": "timedelta",
                  "explanation": "A timedelta object represents an elapsed duration or difference between two datetime instances."
                },
                {
                  "question": "What format directive in strftime() represents the four-digit year (e.g. 2026)?",
                  "options": [
                    "%Y",
                    "%y",
                    "%YYYY",
                    "%yr"
                  ],
                  "answer": "%Y",
                  "explanation": "%Y represents the full four-digit year (e.g. 2026), whereas %y represents the two-digit year without century (e.g. 26)."
                }
              ]
            }
          ],
          "quiz": {
            "id": "quiz-6-5",
            "title": "Module 5 Quiz: Dates & Times",
            "questions_count": 5
          }
        }
      ]
    }
  ]
};
