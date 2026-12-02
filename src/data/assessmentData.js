export const assessmentQuestions = [
  // 1. Variables
  {
    id: "q1",
    topic: "Variables",
    subtopic: "Assignment",
    difficulty: "EASY",
    question: "What is the correct way to assign the value 10 to a variable named `x` in Python?",
    options: ["int x = 10", "x = 10", "x == 10", "10 = x"],
    correctAnswer: 1,
    explanation: "In Python, variables are assigned using the single equals sign `=`. No type declaration is needed.",
    misconceptionTypes: {
      0: "SYNTAX_CONFUSION", // Confusing Python with C/Java
      2: "SYNTAX_CONFUSION", // Confusing assignment with comparison
      3: "LOGIC_ERROR" // Reversed assignment
    },
    hints: ["Think about how you set a value to a name.", "Python does not require type declarations."],
    estimatedTime: 30
  },
  {
    id: "q2",
    topic: "Variables",
    subtopic: "Reassignment",
    difficulty: "MEDIUM",
    question: "What will be the output of the following code?\n\nx = 5\ny = x\nx = 10\nprint(y)",
    options: ["5", "10", "Error", "None"],
    correctAnswer: 0,
    explanation: "Variables store values, not references to other variables (for primitives). When `y = x` runs, `y` gets the value 5. Changing `x` later does not change `y`.",
    misconceptionTypes: {
      1: "CONCEPTUAL_GAP", // Thinking variables are linked
      2: "CARELESS_ERROR",
      3: "LOGIC_ERROR"
    },
    hints: ["Does changing `x` affect `y` after `y` has already been assigned?", "Trace the values step-by-step."],
    estimatedTime: 45
  },
  
  // 2. Data Types
  {
    id: "q3",
    topic: "Data Types",
    subtopic: "Strings and Integers",
    difficulty: "EASY",
    question: "What will happen if you run this code?\n\nresult = '5' + 5\nprint(result)",
    options: ["10", "55", "TypeError", "None"],
    correctAnswer: 2,
    explanation: "Python is strongly typed. It does not automatically convert strings to integers for addition. You cannot add a string and an integer directly.",
    misconceptionTypes: {
      0: "CONCEPTUAL_GAP", // Expecting implicit conversion to int
      1: "CONCEPTUAL_GAP", // Expecting implicit conversion to string
      3: "CARELESS_ERROR"
    },
    hints: ["Pay attention to the quotes around the first 5.", "Can you add words and numbers in Python?"],
    estimatedTime: 30
  },
  
  // 3. Conditions
  {
    id: "q4",
    topic: "Conditions",
    subtopic: "If-Else",
    difficulty: "MEDIUM",
    question: "What is the output?\n\nx = 10\nif x > 5:\n    print('A')\nelif x > 8:\n    print('B')\nelse:\n    print('C')",
    options: ["A", "B", "A\\nB", "C"],
    correctAnswer: 0,
    explanation: "In an if-elif chain, only the block for the first true condition executes. Since 10 > 5 is true, 'A' prints, and the rest is skipped.",
    misconceptionTypes: {
      1: "LOGIC_ERROR", // Evaluated wrong condition
      2: "CONCEPTUAL_GAP", // Thinks all true conditions execute
      3: "MISREAD_QUESTION"
    },
    hints: ["Once a condition in an if-elif block is true, what happens to the rest?", "Trace the code from top to bottom."],
    estimatedTime: 45
  },
  {
    id: "q5",
    topic: "Conditions",
    subtopic: "Boolean Logic",
    difficulty: "HARD",
    question: "What does this expression evaluate to?\n\nnot (True and False) or False",
    options: ["True", "False", "Error", "None"],
    correctAnswer: 0,
    explanation: "First, evaluate the parentheses: (True and False) is False. Next, not False is True. Finally, True or False is True.",
    misconceptionTypes: {
      1: "CALCULATION_ERROR", // Order of operations mistake
      2: "SYNTAX_CONFUSION",
      3: "CARELESS_ERROR"
    },
    hints: ["Remember order of operations: Parentheses, NOT, AND, OR.", "Solve the inner brackets first."],
    estimatedTime: 60
  },

  // 4. For Loops
  {
    id: "q6",
    topic: "Loops",
    subtopic: "For Loop Syntax",
    difficulty: "EASY",
    question: "Which loop prints numbers 0, 1, 2?",
    options: ["for i in range(3): print(i)", "for i in range(1, 3): print(i)", "for i in [1, 2, 3]: print(i)", "loop 3 times: print(i)"],
    correctAnswer: 0,
    explanation: "range(3) generates numbers from 0 up to, but not including, 3 (so 0, 1, 2).",
    misconceptionTypes: {
      1: "LOGIC_ERROR", // Starts at 1
      2: "CARELESS_ERROR", // List starts at 1
      3: "SYNTAX_CONFUSION" // Not python syntax
    },
    hints: ["Where does range() start by default?", "Where does range() stop?"],
    estimatedTime: 30
  },
  {
    id: "q7",
    topic: "Loops",
    subtopic: "Tracing",
    difficulty: "MEDIUM",
    question: "What is the output?\n\ntotal = 0\nfor i in range(1, 4):\n    total += i\nprint(total)",
    options: ["3", "6", "10", "0"],
    correctAnswer: 1,
    explanation: "range(1, 4) produces 1, 2, 3. total = 0 + 1 = 1. total = 1 + 2 = 3. total = 3 + 3 = 6.",
    misconceptionTypes: {
      0: "CALCULATION_ERROR", // Only added last number
      2: "CONCEPTUAL_GAP", // Included 4 in range
      3: "CARELESS_ERROR"
    },
    hints: ["What exact numbers does range(1, 4) generate?", "Keep track of the 'total' variable in each step."],
    estimatedTime: 60
  },

  // 5. While Loops
  {
    id: "q8",
    topic: "Loops",
    subtopic: "While Loop Condition",
    difficulty: "HARD",
    question: "How many times will 'Hello' print?\n\nx = 3\nwhile x > 0:\n    print('Hello')\n    x -= 1",
    options: ["2", "3", "4", "Infinite"],
    correctAnswer: 1,
    explanation: "Loop runs when x=3, then x becomes 2. Runs when x=2, x becomes 1. Runs when x=1, x becomes 0. Condition 0 > 0 is false, loop stops. Total 3 times.",
    misconceptionTypes: {
      0: "CALCULATION_ERROR", // Off by one
      2: "CALCULATION_ERROR", // Off by one
      3: "CONCEPTUAL_GAP" // Thinks decrement doesn't stop the loop
    },
    hints: ["Trace the value of x at the start of each loop iteration.", "Does the loop run when x is 0?"],
    estimatedTime: 60
  },

  // 6. Functions
  {
    id: "q9",
    topic: "Functions",
    subtopic: "Definition",
    difficulty: "EASY",
    question: "Which keyword is used to define a function in Python?",
    options: ["func", "def", "function", "define"],
    correctAnswer: 1,
    explanation: "In Python, functions are defined using the 'def' keyword.",
    misconceptionTypes: {
      0: "SYNTAX_CONFUSION", // Go/Swift syntax
      2: "SYNTAX_CONFUSION", // JS syntax
      3: "CARELESS_ERROR"
    },
    hints: ["It's a short, 3-letter word.", "Short for 'define'."],
    estimatedTime: 20
  },
  {
    id: "q10",
    topic: "Functions",
    subtopic: "Return vs Print",
    difficulty: "MEDIUM",
    question: "What is the output?\n\ndef add(a, b):\n    return a + b\n\nresult = add(2, 3)\nprint(result * 2)",
    options: ["5", "10", "None", "Error"],
    correctAnswer: 1,
    explanation: "add(2,3) returns 5. result = 5. Then print(result * 2) outputs 10.",
    misconceptionTypes: {
      0: "MISREAD_QUESTION", // Missed the * 2
      2: "CONCEPTUAL_GAP", // Confuses print vs return inside function
      3: "CARELESS_ERROR"
    },
    hints: ["What exactly does the function return to the 'result' variable?", "Look at the final print statement carefully."],
    estimatedTime: 45
  },

  // 7. Lists
  {
    id: "q11",
    topic: "Lists",
    subtopic: "Indexing",
    difficulty: "EASY",
    question: "How do you access the second element in the list `my_list = [10, 20, 30]`?",
    options: ["my_list[2]", "my_list[1]", "my_list(2)", "my_list.second()"],
    correctAnswer: 1,
    explanation: "Python lists are zero-indexed. The first element is at index 0, so the second element is at index 1.",
    misconceptionTypes: {
      0: "CONCEPTUAL_GAP", // Forgetting zero-indexing
      2: "SYNTAX_CONFUSION", // Wrong bracket type
      3: "SYNTAX_CONFUSION"
    },
    hints: ["Remember that Python lists start counting at 0.", "Use square brackets for indexing."],
    estimatedTime: 30
  },
  {
    id: "q12",
    topic: "Lists",
    subtopic: "Methods",
    difficulty: "MEDIUM",
    question: "What is the list `nums` after this code?\n\nnums = [1, 2]\nnums.append([3, 4])",
    options: ["[1, 2, 3, 4]", "[1, 2, [3, 4]]", "[[1, 2], [3, 4]]", "Error"],
    correctAnswer: 1,
    explanation: "The append() method adds its argument as a single element to the end of the list. Here, the argument is a list itself, creating a nested list.",
    misconceptionTypes: {
      0: "CONCEPTUAL_GAP", // Confused append with extend
      2: "CARELESS_ERROR",
      3: "LOGIC_ERROR"
    },
    hints: ["Does append() merge lists, or add the entire object as a single item?", "Look up the difference between append() and extend()."],
    estimatedTime: 45
  },

  // 8. Dictionaries
  {
    id: "q13",
    topic: "Dictionaries",
    subtopic: "Key Access",
    difficulty: "EASY",
    question: "Given `d = {'a': 1, 'b': 2}`, how do you get the value 2?",
    options: ["d[2]", "d.b", "d['b']", "d.get(2)"],
    correctAnswer: 2,
    explanation: "Values in a dictionary are accessed by their keys using square bracket notation, like d['key'].",
    misconceptionTypes: {
      0: "CONCEPTUAL_GAP", // Trying to access by value or list index
      1: "SYNTAX_CONFUSION", // JS object notation
      3: "LOGIC_ERROR"
    },
    hints: ["In dictionaries, you access values using their keys.", "Keys must be valid strings or numbers."],
    estimatedTime: 30
  },
  {
    id: "q14",
    topic: "Dictionaries",
    subtopic: "Mutation",
    difficulty: "MEDIUM",
    question: "What happens if you assign a value to a key that already exists?\n\nd = {'x': 10}\nd['x'] = 20",
    options: ["Error", "d becomes {'x': 10, 'x': 20}", "d becomes {'x': 20}", "Nothing changes"],
    correctAnswer: 2,
    explanation: "Dictionary keys must be unique. Assigning a value to an existing key updates its value.",
    misconceptionTypes: {
      0: "CONCEPTUAL_GAP",
      1: "CONCEPTUAL_GAP", // Thinks multiple identical keys can exist
      3: "LOGIC_ERROR"
    },
    hints: ["Can a dictionary have duplicate keys?", "What does assigning to a key do if it's already there?"],
    estimatedTime: 30
  },
  
  // Mixed / Hard
  {
    id: "q15",
    topic: "Lists",
    subtopic: "Slicing",
    difficulty: "HARD",
    question: "What does `nums[::-1]` do if `nums = [1, 2, 3]`?",
    options: ["Throws an error", "[3, 2, 1]", "[-1, -2, -3]", "[]"],
    correctAnswer: 1,
    explanation: "The slice syntax is [start:stop:step]. A step of -1 means it iterates backwards through the list, effectively reversing it.",
    misconceptionTypes: {
      0: "SYNTAX_CONFUSION",
      2: "LOGIC_ERROR", // Applied negative to elements
      3: "CARELESS_ERROR"
    },
    hints: ["The third parameter in a slice is the 'step'.", "What does a negative step do?"],
    estimatedTime: 45
  }
];
