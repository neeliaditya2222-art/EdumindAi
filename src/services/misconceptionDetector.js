export const detectMisconception = (question, selectedAnswerIndex) => {
  if (selectedAnswerIndex === question.correctAnswer) {
    return {
      type: "NONE",
      confidence: 1.0,
      message: "Great job! You answered correctly.",
      recommendation: "Keep up the good work."
    };
  }

  const type = question.misconceptionTypes[selectedAnswerIndex] || "UNKNOWN_ERROR";
  
  let message = "";
  let recommendation = "";

  switch (type) {
    case "CONCEPTUAL_GAP":
      message = "Let's go back to the basic concept before trying another question.";
      recommendation = "Review the concept and try an easier question.";
      break;
    case "SYNTAX_CONFUSION":
      message = "You seem to understand the idea but may be confusing Python syntax.";
      recommendation = "Review the syntax and try a similar example.";
      break;
    case "LOGIC_ERROR":
      message = "Your approach is close, but the execution order or logic needs more attention.";
      recommendation = "Try a step-by-step tracing question.";
      break;
    case "CALCULATION_ERROR":
      message = "You appear to understand the concept but made an error during calculation.";
      recommendation = "Try another question with the same concept.";
      break;
    case "MISREAD_QUESTION":
      message = "It looks like you might have misread the question.";
      recommendation = "Take a deep breath and read the next question carefully.";
      break;
    case "CARELESS_ERROR":
      message = "This looks like a small careless error.";
      recommendation = "Double check your work before submitting.";
      break;
    default:
      message = "Your answer was incorrect.";
      recommendation = "Review the explanation and try again.";
      break;
  }

  return {
    type,
    confidence: 0.82, // Mock confidence
    message,
    recommendation
  };
};
