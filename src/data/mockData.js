export const studentData = {
  name: "Student",
  overallMastery: 72,
  learningStreak: 7,
  questionsSolved: 128,
  topicsMastered: 6,
  totalTopics: 10,
  currentTopic: {
    title: "Python Loops",
    progress: 68
  },
  knowledgeGraph: [
    { topic: "Python Basics", mastery: 92, status: "completed" },
    { topic: "Variables", mastery: 88, status: "completed" },
    { topic: "Conditions", mastery: 76, status: "completed" },
    { topic: "Loops", mastery: 61, status: "in-progress" },
    { topic: "Functions", mastery: 48, status: "locked" },
    { topic: "OOP", mastery: 25, status: "locked" }
  ],
  recommendedActions: [
    { id: 1, title: "Practice Python Loops", type: "practice", duration: "15 min" },
    { id: 2, title: "Review Functions", type: "review", duration: "10 min" },
    { id: 3, title: "Take Adaptive Assessment", type: "assessment", duration: "20 min" }
  ]
};

export const assessmentQuestions = [
  {
    id: 1,
    topic: "Python Loops",
    difficulty: "Medium",
    question: "What will be the output of this code?\n\ncount = 0\nfor i in range(3):\n    count += i\nprint(count)",
    options: [
      "0",
      "3",
      "6",
      "4"
    ],
    correctAnswer: 1, // index of option "3" (0+1+2)
    misconceptions: {
      0: "You might be confusing the loop variable with the counter itself, or thinking the loop doesn't execute.",
      2: "You included 3 in the range. Remember that range(3) stops before 3 (0, 1, 2).",
      3: "You might have a calculation error. The loop adds 0, then 1, then 2."
    },
    aiAnalysis: "Your answer suggests that you understand the loop syntax but are having difficulty tracking how the counter changes."
  }
];

export const teacherData = {
  totalStudents: 42,
  averageMastery: 74,
  studentsNeedingAttention: 6,
  mostDifficultTopic: "Python Functions",
  students: [
    { id: 1, name: "Alice Smith", mastery: 85, status: "on-track", weakness: "OOP" },
    { id: 2, name: "Bob Jones", mastery: 62, status: "needs-attention", weakness: "Loops" },
    { id: 3, name: "Charlie Brown", mastery: 91, status: "on-track", weakness: "None" },
    { id: 4, name: "Diana Prince", mastery: 58, status: "needs-attention", weakness: "Functions" },
    { id: 5, name: "Evan Wright", mastery: 77, status: "on-track", weakness: "Dictionaries" },
  ],
  topicWeaknesses: [
    { subject: 'Basics', A: 95, fullMark: 100 },
    { subject: 'Variables', A: 90, fullMark: 100 },
    { subject: 'Conditions', A: 75, fullMark: 100 },
    { subject: 'Loops', A: 60, fullMark: 100 },
    { subject: 'Functions', A: 45, fullMark: 100 },
    { subject: 'OOP', A: 30, fullMark: 100 },
  ],
  weeklyActivity: [
    { name: 'Mon', activeStudents: 38 },
    { name: 'Tue', activeStudents: 40 },
    { name: 'Wed', activeStudents: 42 },
    { name: 'Thu', activeStudents: 35 },
    { name: 'Fri', activeStudents: 30 },
    { name: 'Sat', activeStudents: 15 },
    { name: 'Sun', activeStudents: 20 },
  ]
};

export const progressData = {
  weeklyAccuracy: [
    { name: 'Week 1', accuracy: 55 },
    { name: 'Week 2', accuracy: 62 },
    { name: 'Week 3', accuracy: 68 },
    { name: 'Week 4', accuracy: 72 },
  ],
  insights: [
    "Your accuracy in Python conditions improved by 18% this week.",
    "Loops remain your weakest topic.",
    "Your performance improves when you practice with examples."
  ]
};

export const chatHistory = [
  {
    sender: "ai",
    message: "Hi there! I'm your EduMind AI Tutor. What would you like to learn about Python today?",
    timestamp: "10:00 AM"
  },
  {
    sender: "student",
    message: "I don't understand Python loops.",
    timestamp: "10:01 AM"
  },
  {
    sender: "ai",
    message: "I noticed you're comfortable with variables but struggled with loop-based questions. Let's start with a simple example. A loop is just a way to repeat an action. Imagine you want to say 'Hello' 5 times.",
    timestamp: "10:01 AM"
  }
];
