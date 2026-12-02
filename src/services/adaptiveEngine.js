import { assessmentQuestions } from '../data/assessmentData';

const difficulties = ["EASY", "MEDIUM", "HARD"];

export const getNextDifficulty = (currentDifficulty, answerHistory) => {
  if (answerHistory.length < 2) return currentDifficulty;

  const lastTwo = answerHistory.slice(-2);
  const diffIndex = difficulties.indexOf(currentDifficulty);

  // 2 consecutive correct
  if (lastTwo[0].isCorrect && lastTwo[1].isCorrect) {
    return diffIndex < difficulties.length - 1 ? difficulties[diffIndex + 1] : currentDifficulty;
  }
  
  // 2 consecutive incorrect
  if (!lastTwo[0].isCorrect && !lastTwo[1].isCorrect) {
    return diffIndex > 0 ? difficulties[diffIndex - 1] : currentDifficulty;
  }

  return currentDifficulty;
};

export const getNextQuestion = (answeredQuestionIds, currentDifficulty, weakTopics = []) => {
  const availableQuestions = assessmentQuestions.filter(q => !answeredQuestionIds.includes(q.id));
  
  if (availableQuestions.length === 0) {
    return null; // Assessment complete (no more questions)
  }

  // 1. Try to find a question matching weak topics and current difficulty
  if (weakTopics.length > 0) {
    const weakTopicNames = weakTopics.map(wt => wt.topic);
    const targetQ = availableQuestions.find(q => weakTopicNames.includes(q.topic) && q.difficulty === currentDifficulty);
    if (targetQ) return targetQ;
    
    // If no exact difficulty match for weak topic, just return any weak topic question
    const anyWeakQ = availableQuestions.find(q => weakTopicNames.includes(q.topic));
    if (anyWeakQ) return anyWeakQ;
  }

  // 2. Try to find any question matching current difficulty
  const diffQ = availableQuestions.find(q => q.difficulty === currentDifficulty);
  if (diffQ) return diffQ;

  // 3. Fallback to any available question
  return availableQuestions[0];
};
