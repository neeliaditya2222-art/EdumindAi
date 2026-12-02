import React, { createContext, useContext, useState, useEffect } from 'react';
import { getKnowledgeProfile, detectWeakTopics } from '../services/knowledgeEngine';
import * as api from '../services/api';

const StudentLearningContext = createContext();

export const useStudentLearning = () => useContext(StudentLearningContext);

const LOCAL_STORAGE_KEY = 'edumind_learning_state';

const defaultState = {
  assessmentHistory: [],
  topicPerformance: {},
  learningStreak: 1,
  questionsSolved: 0,
};

export const DEMO_STUDENT_ID = "demo-alex-123";

export const StudentLearningProvider = ({ children }) => {
  const [state, setState] = useState(defaultState);
  const [isLoading, setIsLoading] = useState(true);
  const [isBackendConnected, setIsBackendConnected] = useState(true);

  // Initialize user & load state
  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Try to fetch knowledge profile for authenticated user
        const profile = await api.getKnowledgeProfile();
        
        if (profile && profile.topics && Object.keys(profile.topics).length > 0) {
          const topicPerformance = {};
          let questionsSolved = 0;
          
          Object.keys(profile.topics).forEach(topic => {
            const stats = profile.topics[topic];
            topicPerformance[topic] = {
              attempted: stats.attempted,
              correct: stats.correct
            };
            questionsSolved += stats.attempted;
          });

          setState(prev => ({
            ...prev,
            topicPerformance,
            questionsSolved
          }));
        } else {
          loadLocalFallback();
        }
        setIsBackendConnected(true);
      } catch (err) {
        console.warn("Backend unavailable. Falling back to local storage.", err);
        setIsBackendConnected(false);
        loadLocalFallback();
      } finally {
        setIsLoading(false);
      }
    };

    initializeApp();
  }, []);

  const loadLocalFallback = () => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        setState(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse local storage", e);
      }
    }
  };

  useEffect(() => {
    // Always persist to local storage as backup
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const recordAnswer = (question, isCorrect) => {
    setState(prev => {
      const newHistory = [...prev.assessmentHistory, { questionId: question.id, isCorrect, timestamp: new Date().toISOString() }];
      
      const currentTopicStats = prev.topicPerformance[question.topic] || { attempted: 0, correct: 0 };
      const newTopicPerformance = {
        ...prev.topicPerformance,
        [question.topic]: {
          attempted: currentTopicStats.attempted + 1,
          correct: currentTopicStats.correct + (isCorrect ? 1 : 0)
        }
      };

      return {
        ...prev,
        assessmentHistory: newHistory,
        topicPerformance: newTopicPerformance,
        questionsSolved: prev.questionsSolved + 1
      };
    });
  };

  const resetProgress = () => {
    setState(defaultState);
  };

  // Derived state
  const knowledgeProfile = getKnowledgeProfile(state.topicPerformance);
  const weakTopics = detectWeakTopics(state.topicPerformance);
  const overallMastery = knowledgeProfile.length > 0 
    ? Math.round(knowledgeProfile.reduce((acc, topic) => acc + topic.accuracy, 0) / knowledgeProfile.length)
    : 0;
  
  const topicsMastered = knowledgeProfile.filter(t => t.status === 'MASTERED').length;
  const totalTopics = knowledgeProfile.length;

  const value = {
    ...state,
    isLoading,
    isBackendConnected,
    recordAnswer,
    resetProgress,
    knowledgeProfile,
    weakTopics,
    overallMastery,
    topicsMastered,
    totalTopics
  };

  return (
    <StudentLearningContext.Provider value={value}>
      {children}
    </StudentLearningContext.Provider>
  );
};
