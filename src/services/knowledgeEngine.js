export const calculateTopicAccuracy = (topicPerformanceData) => {
  const result = {};
  for (const [topic, data] of Object.entries(topicPerformanceData)) {
    const accuracy = data.attempted > 0 ? Math.round((data.correct / data.attempted) * 100) : 0;
    result[topic] = {
      ...data,
      accuracy
    };
  }
  return result;
};

export const getKnowledgeProfile = (topicPerformanceData) => {
  const accuracies = calculateTopicAccuracy(topicPerformanceData);
  const profile = [];

  for (const [topic, data] of Object.entries(accuracies)) {
    let status = "WEAK";
    if (data.accuracy >= 80) status = "MASTERED";
    else if (data.accuracy >= 60) status = "DEVELOPING";
    else if (data.accuracy >= 40) status = "NEEDS_PRACTICE";

    profile.push({
      topic,
      accuracy: data.accuracy,
      status,
      attempted: data.attempted
    });
  }
  
  return profile;
};

export const detectWeakTopics = (topicPerformanceData) => {
  const accuracies = calculateTopicAccuracy(topicPerformanceData);
  const weakTopics = [];

  for (const [topic, data] of Object.entries(accuracies)) {
    if (data.accuracy < 60 && data.attempted >= 2) {
      weakTopics.push({
        topic,
        accuracy: data.accuracy,
        attempted: data.attempted
      });
    }
  }

  return weakTopics;
};
