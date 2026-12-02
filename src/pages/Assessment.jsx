import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import { useStudentLearning } from '../context/StudentLearningContext';
import { getNextQuestion, getNextDifficulty } from '../services/adaptiveEngine';
import { detectMisconception } from '../services/misconceptionDetector';
import * as api from '../services/api';
import { BrainCircuit, CheckCircle2, XCircle, ArrowRight, Lightbulb, Trophy, Target, Loader2 } from 'lucide-react';

const Assessment = () => {
  const navigate = useNavigate();
  const { recordAnswer, weakTopics, knowledgeProfile } = useStudentLearning();
  
  // Assessment Session State
  const [sessionActive, setSessionActive] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [currentDifficulty, setCurrentDifficulty] = useState("MEDIUM");
  const [sessionHistory, setSessionHistory] = useState([]);
  const [answeredIds, setAnsweredIds] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  
  // Question UI State
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const [assessmentId, setAssessmentId] = useState("demo-session");

  // Start Assessment
  useEffect(() => {
    const initializeAssessment = async () => {
      if (!sessionActive && !isCompleted) {
        try {
          const assessment = await api.submitAssessment({
            subject: "Python",
            total_questions: 5
          });
          setAssessmentId(assessment.id || assessment._id);
        } catch (e) {
          console.warn("Could not create assessment session in DB", e);
        }
        loadNextQuestion([], "MEDIUM");
        setSessionActive(true);
      }
    };
    initializeAssessment();
  }, [sessionActive, isCompleted, weakTopics]);

  const loadNextQuestion = (history, difficulty) => {
    // Determine next difficulty based on recent performance
    const nextDiff = getNextDifficulty(difficulty, history);
    setCurrentDifficulty(nextDiff);

    // Get next question avoiding answered ones
    const ids = history.map(h => h.question.id);
    const nextQ = getNextQuestion(ids, nextDiff, weakTopics);

    if (nextQ) {
      setCurrentQuestion(nextQ);
      setAnsweredIds(ids);
      setSelectedOption(null);
      setIsSubmitted(false);
      setAnalysisResult(null);
    } else {
      setIsCompleted(true);
      setSessionActive(false);
    }
  };

  const handleSubmit = async () => {
    if (selectedOption === null || isAnalyzing || isSubmitted) return;
    
    setIsAnalyzing(true);
    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    
    let analysis;
    try {
      // 1. Try Backend Orchestrator
      analysis = await api.submitAnswer({
        question: currentQuestion.question,
        topic: currentQuestion.topic,
        difficulty: currentDifficulty,
        student_answer: currentQuestion.options[selectedOption],
        correct_answer: currentQuestion.options[currentQuestion.correctAnswer],
        options: currentQuestion.options,
        student_context: {
          weak_topics: weakTopics.map(t => t.topic)
        }
      }, assessmentId);
      
      // Map returned data
      analysis.message = analysis.short_feedback; 
      analysis.recommendation = analysis.recommended_action;
      analysis.type = analysis.misconception_type;
    } catch (error) {
      // 2. Fallback to Local Engine
      console.log("Falling back to local misconception engine", error);
      analysis = detectMisconception(currentQuestion, selectedOption);
    }
    
    setAnalysisResult(analysis);
    setIsAnalyzing(false);
    setIsSubmitted(true);
    
    // Record to global context
    recordAnswer(currentQuestion, isCorrect);
    
    // Update local session history
    setSessionHistory(prev => [...prev, {
      question: currentQuestion,
      isCorrect,
      selectedOption
    }]);
  };

  const handleNext = () => {
    if (sessionHistory.length >= 5) {
      // End assessment after 5 questions for this demo
      setIsCompleted(true);
      setSessionActive(false);
    } else {
      loadNextQuestion(sessionHistory, currentDifficulty);
    }
  };

  if (isCompleted) {
    const score = sessionHistory.filter(h => h.isCorrect).length;
    
    return (
      <div className="max-w-4xl mx-auto py-8 space-y-8">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy size={40} />
          </div>
          <h1 className="text-3xl font-bold text-main-text mb-2">Assessment Completed</h1>
          <p className="text-secondary-text">You scored {score} out of {sessionHistory.length}</p>
        </div>

        <Card>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <BrainCircuit className="text-primary" /> AI Learning Insights
          </h2>
          <div className="space-y-4">
            {weakTopics.length > 0 ? (
              <div className="p-4 bg-warning/10 border border-warning/20 rounded-xl">
                <p className="font-bold text-warning-dark mb-1">Needs Attention</p>
                <p className="text-main-text">Based on this assessment, you are struggling with <strong>{weakTopics[0].topic}</strong>. We recommend practicing more examples in this area.</p>
              </div>
            ) : (
              <div className="p-4 bg-success/10 border border-success/20 rounded-xl">
                <p className="font-bold text-success-dark mb-1">On Track</p>
                <p className="text-main-text">Great job! You showed strong understanding across the topics tested.</p>
              </div>
            )}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-bold mb-4">Your Knowledge Profile Update</h2>
          <div className="space-y-4">
            {knowledgeProfile.map((kp, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium">{kp.topic}</span>
                <div className="flex items-center gap-4">
                  <ProgressBar progress={kp.accuracy} className="w-32 hidden md:block" colorClass={kp.status === 'MASTERED' ? 'bg-success' : kp.status === 'WEAK' ? 'bg-error' : 'bg-primary'} />
                  <span className={`text-sm font-bold px-2 py-1 rounded ${
                    kp.status === 'MASTERED' ? 'bg-success/10 text-success' : 
                    kp.status === 'WEAK' ? 'bg-error/10 text-error' : 
                    'bg-warning/10 text-warning'
                  }`}>
                    {kp.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex justify-center mt-8">
          <Button size="lg" onClick={() => navigate('/learning-path')}>View My Learning Path</Button>
        </div>
      </div>
    );
  }

  if (!currentQuestion) return <div className="p-8 text-center text-secondary-text">Loading adaptive assessment...</div>;

  const isCorrect = selectedOption === currentQuestion.correctAnswer;

  return (
    <div className="max-w-3xl mx-auto py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-bold text-secondary-text uppercase tracking-wider">
            {currentQuestion.topic} - {currentQuestion.subtopic}
          </span>
          <span className={`px-3 py-1 text-xs font-bold rounded-full ${
            currentDifficulty === 'HARD' ? 'bg-error/10 text-error' :
            currentDifficulty === 'MEDIUM' ? 'bg-warning/10 text-warning' :
            'bg-success/10 text-success'
          }`}>
            {currentDifficulty}
          </span>
        </div>
        <ProgressBar progress={(sessionHistory.length / 5) * 100} className="mb-2" />
        <p className="text-right text-xs text-secondary-text">
          Question {sessionHistory.length + 1} of 5
        </p>
      </div>

      {/* Question Card */}
      <Card className="mb-6">
        <h2 className="text-lg font-medium text-main-text mb-6 whitespace-pre-wrap font-mono bg-gray-50 p-4 rounded-xl border border-gray-100 leading-relaxed">
          {currentQuestion.question}
        </h2>
        
        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            let optionClass = "border-gray-200 hover:border-primary hover:bg-primary/5 text-main-text";
            
            if (isSubmitted) {
              if (idx === currentQuestion.correctAnswer) {
                optionClass = "border-success bg-success/10 text-success";
              } else if (idx === selectedOption) {
                optionClass = "border-error bg-error/10 text-error";
              } else {
                optionClass = "border-gray-100 opacity-50";
              }
            } else if (selectedOption === idx) {
              optionClass = "border-primary bg-primary/10 text-primary ring-2 ring-primary/20";
            }

            return (
              <button
                key={idx}
                disabled={isSubmitted || isAnalyzing}
                onClick={() => setSelectedOption(idx)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 font-mono ${optionClass}`}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {isSubmitted && idx === currentQuestion.correctAnswer && <CheckCircle2 size={20} className="text-success" />}
                  {isSubmitted && idx === selectedOption && idx !== currentQuestion.correctAnswer && <XCircle size={20} className="text-error" />}
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      {/* AI Analysis (Result State) */}
      {isAnalyzing && (
        <Card className="flex flex-col items-center justify-center p-8 border-primary/20 bg-primary/5 mb-6">
          <Loader2 size={32} className="text-primary animate-spin mb-4" />
          <p className="font-bold text-main-text">EduMind AI is analyzing your answer...</p>
        </Card>
      )}

      {!isAnalyzing && isSubmitted && analysisResult && (
        <div className="space-y-6 mb-6 animate-in fade-in slide-in-from-bottom-4">
          <Card className={`border-l-4 ${isCorrect ? 'border-l-success bg-success/5' : 'border-l-warning bg-warning/5'}`}>
            <div className="flex gap-4">
              <div className={`p-2 rounded-full h-10 w-10 flex items-center justify-center shrink-0 ${isCorrect ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'}`}>
                <BrainCircuit size={24} />
              </div>
              <div className="w-full">
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`font-bold ${isCorrect ? 'text-success' : 'text-warning'}`}>
                    {isCorrect ? 'Excellent! AI Analysis' : 'Not quite. AI Analysis'}
                  </h3>
                  {analysisResult.confidence && (
                    <span className="text-xs text-secondary-text">Confidence: {Math.round(analysisResult.confidence * 100)}%</span>
                  )}
                </div>
                <div className="mb-4">
                  <span className="inline-block px-2 py-1 bg-white border border-gray-200 shadow-sm text-xs font-bold rounded text-gray-700 mb-3 uppercase tracking-wider">
                    {analysisResult.type ? analysisResult.type.replace('_', ' ') : 'UNKNOWN'}
                  </span>
                  
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-bold text-secondary-text uppercase mb-1">What happened:</p>
                      <p className="text-main-text font-medium">{analysisResult.message}</p>
                    </div>
                    
                    {analysisResult.explanation && (
                      <div>
                        <p className="text-xs font-bold text-secondary-text uppercase mb-1">Let's fix it:</p>
                        <p className="text-secondary-text text-sm bg-white p-3 rounded border border-gray-100">{analysisResult.explanation}</p>
                      </div>
                    )}
                    
                    {analysisResult.hint && (
                      <div className="flex gap-2 items-start bg-yellow-50 p-3 rounded border border-yellow-100 text-yellow-800 text-sm">
                        <Lightbulb size={16} className="shrink-0 mt-0.5" />
                        <p><strong>Hint:</strong> {analysisResult.hint}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {!isCorrect && (
            <Card className="bg-primary/5 border border-primary/10">
              <h3 className="font-bold text-primary flex items-center gap-2 mb-2">
                <Target size={18} /> Recommended Next
              </h3>
              <p className="text-main-text text-sm mb-4">
                {analysisResult.recommendation}
              </p>
            </Card>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-end">
        {!isSubmitted ? (
          <Button 
            size="lg" 
            onClick={handleSubmit} 
            disabled={selectedOption === null || isAnalyzing}
          >
            {isAnalyzing ? 'Analyzing...' : 'Submit Answer'}
          </Button>
        ) : (
          <Button size="lg" onClick={handleNext}>
            {sessionHistory.length >= 5 ? 'Finish Assessment' : 'Next Question'}
            <ArrowRight size={18} className="ml-2" />
          </Button>
        )}
      </div>
    </div>
  );
};

export default Assessment;
