import React, { useState, useEffect } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import * as api from '../../services/api';
import { Award, Clock, Lock, CheckCircle2, Play, Shield, ArrowRight } from 'lucide-react';

const AssessmentCenter = ({
  onStartDiagnostic,
  onStartQuiz,
  onStartUnitExam,
  onStartFinalExam,
  onOpenExam,
  onOpenPortal
}) => {
  const [activeTab, setActiveTab] = useState('all');
  const [liveExams, setLiveExams] = useState([]);

  useEffect(() => {
    api.getExams()
      .then((data) => {
        if (Array.isArray(data)) setLiveExams(data);
      })
      .catch(() => {});
  }, []);

  const diagnosticCard = {
    id: 'diagnostic',
    title: 'Adaptive Diagnostic Assessment',
    type: 'DIAGNOSTIC',
    badge: 'INITIAL PLACEMENT',
    color: 'bg-purple-50 text-purple-700 border-purple-200',
    description: 'Evaluates baseline knowledge across Python Fundamentals to personalize your learning path.',
    questions: 6,
    estimatedMinutes: 10,
    action: onStartDiagnostic,
    status: 'AVAILABLE',
  };

  const fallbackExamCards = [
    {
      id: 'unit-1-exam',
      title: 'Unit 1 Exam: Python Fundamentals & Core Data Types',
      type: 'UNIT_ASSESSMENT',
      badge: 'UNIT EXAM',
      color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      description: 'Comprehensive assessment covering I/O basics, primitive types, and arithmetic operators.',
      questions: 15,
      estimatedMinutes: 30,
      action: () => onStartUnitExam({ id: 'unit-1' }),
      status: 'ELIGIBLE',
    },
    {
      id: 'midterm-cs101',
      title: 'Mid-Term Examination: Python Programming (Units 1–3)',
      type: 'MIDTERM_EXAM',
      badge: 'MID-TERM EXAM',
      color: 'bg-amber-50 text-amber-800 border-amber-300',
      description: '20-question mid-term exam covering Fundamentals, Strings, Conditionals, and Loops.',
      questions: 20,
      estimatedMinutes: 45,
      action: () => onOpenExam?.('midterm-cs101'),
      status: 'LOCKED',
    },
    {
      id: 'final-cs101',
      title: 'Final Examination: Python Programming (CS101)',
      type: 'FINAL_EXAMINATION',
      badge: 'FINAL EXAM',
      color: 'bg-rose-50 text-rose-700 border-rose-200',
      description: '25-question summative final examination covering all 6 units and 23 modules.',
      questions: 25,
      estimatedMinutes: 60,
      action: onStartFinalExam,
      status: 'LOCKED',
    },
  ];

  const badgeMeta = {
    MODULE_QUIZ: { label: 'MODULE QUIZ', color: 'bg-blue-50 text-blue-700 border-blue-200' },
    UNIT_ASSESSMENT: { label: 'UNIT EXAM', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
    MIDTERM_EXAM: { label: 'MID-TERM EXAM', color: 'bg-amber-50 text-amber-800 border-amber-300' },
    PRE_FINAL_EXAM: { label: 'PRE-FINAL EXAM', color: 'bg-orange-50 text-orange-700 border-orange-200' },
    FINAL_EXAMINATION: { label: 'FINAL EXAM', color: 'bg-rose-50 text-rose-700 border-rose-200' },
  };

  const mappedLiveCards = liveExams.map((ex) => {
    const meta = badgeMeta[ex.exam_type] || { label: ex.exam_type, color: 'bg-slate-50 text-slate-700 border-slate-200' };
    return {
      id: ex.exam_id,
      title: ex.title,
      type: ex.exam_type,
      badge: meta.label,
      color: meta.color,
      description: ex.description,
      questions: ex.total_questions,
      estimatedMinutes: ex.duration_minutes,
      status: ex.status,
      bestScore: ex.best_score,
      action: () => (onOpenExam ? onOpenExam(ex.exam_id) : onStartUnitExam({ id: ex.unit_id || 'unit-1' })),
    };
  });

  const allCards = [diagnosticCard, ...(mappedLiveCards.length > 0 ? mappedLiveCards : fallbackExamCards)];

  const filteredCards = allCards.filter((item) => {
    if (activeTab === 'all') return item.type !== 'MODULE_QUIZ';
    if (activeTab === 'diagnostic') return item.type === 'DIAGNOSTIC';
    if (activeTab === 'unit') return item.type === 'UNIT_ASSESSMENT';
    if (activeTab === 'major') return ['MIDTERM_EXAM', 'PRE_FINAL_EXAM', 'FINAL_EXAMINATION'].includes(item.type);
    return true;
  });

  return (
    <div className="space-y-6 py-2">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-main-text flex items-center gap-2">
            <Award className="text-primary" size={28} /> Academic Assessment Center
          </h1>
          <p className="text-sm text-secondary-text">
            Standardized Diagnostic, Unit, Mid-Term, Pre-Final, and Final Examinations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold border border-slate-200">
            {[
              { id: 'all', label: 'All Exams' },
              { id: 'diagnostic', label: 'Diagnostic' },
              { id: 'unit', label: 'Unit Exams' },
              { id: 'major', label: 'Major Exams' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg transition-colors ${activeTab === tab.id ? 'bg-white text-primary shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {onOpenPortal && (
            <Button
              size="sm"
              variant="outline"
              onClick={onOpenPortal}
              className="border-primary/30 text-primary hover:bg-primary/5 font-bold flex items-center gap-1.5"
            >
              <Shield size={14} /> Full Exam Portal <ArrowRight size={14} />
            </Button>
          )}
        </div>
      </div>

      {/* Grid of Assessment Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCards.map((item) => {
          const isLocked = item.status === 'LOCKED';
          const isPassed = item.status === 'PASSED';
          return (
            <Card key={item.id} className={`p-6 border bg-white shadow-sm hover:shadow-md transition-shadow rounded-2xl flex flex-col justify-between space-y-4 ${isLocked ? 'border-slate-200 opacity-85' : isPassed ? 'border-emerald-200' : 'border-slate-200'}`}>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-bold font-mono px-2.5 py-1 rounded-md border ${item.color}`}>
                    {item.badge}
                  </span>
                  <span className="text-xs text-secondary-text flex items-center gap-1 font-medium">
                    <Clock size={13} /> {item.estimatedMinutes} mins
                  </span>
                </div>

                <h3 className="text-lg font-bold text-main-text">{item.title}</h3>
                <p className="text-xs text-secondary-text leading-relaxed">{item.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500">
                    {item.questions} Questions
                  </span>
                  {isPassed && item.bestScore != null && (
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <CheckCircle2 size={12} /> {item.bestScore}%
                    </span>
                  )}
                </div>

                <Button
                  onClick={item.action}
                  disabled={isLocked}
                  className={
                    isLocked
                      ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      : isPassed
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold'
                      : 'bg-primary hover:bg-primary-dark text-white font-bold'
                  }
                  size="sm"
                >
                  {isLocked ? (
                    <>
                      <Lock size={13} className="mr-1.5" /> Locked
                    </>
                  ) : isPassed ? (
                    'View / Retake'
                  ) : (
                    <>
                      <Play size={13} className="mr-1.5" /> Begin Exam
                    </>
                  )}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default AssessmentCenter;
