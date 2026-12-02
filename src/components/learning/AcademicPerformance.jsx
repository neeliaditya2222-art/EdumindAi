import React from 'react';
import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';
import { Award, TrendingUp } from 'lucide-react';

const AcademicPerformance = ({ knowledgeProfile }) => {
  const formativeAvg = 81;
  const unitExamAvg = 76;
  const finalExamScore = "Not Attempted";
  const courseGrade = "B+ (82.5%)";

  return (
    <div className="space-y-6 py-2">
      <div>
        <h1 className="text-2xl font-extrabold text-main-text flex items-center gap-2">
          <TrendingUp className="text-emerald-500" size={28} /> Academic Performance & Gradebook
        </h1>
        <p className="text-sm text-secondary-text">
          Clear academic distinction between Official Course Grade and Conceptual Topic Mastery.
        </p>
      </div>

      {/* Grade Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5 bg-gradient-to-br from-primary to-primary-dark text-white shadow-md border-transparent rounded-2xl">
          <p className="text-xs uppercase font-mono font-bold text-indigo-100">Official Course Grade</p>
          <h2 className="text-3xl font-extrabold mt-1 text-white">{courseGrade}</h2>
          <p className="text-xs text-indigo-100 mt-1">Based on Formative & Unit Exams</p>
        </Card>

        <Card className="p-5 border border-slate-200 bg-white shadow-sm rounded-2xl">
          <p className="text-xs uppercase font-mono font-bold text-secondary-text">Formative Quiz Avg</p>
          <h2 className="text-2xl font-bold text-main-text mt-1">{formativeAvg}%</h2>
          <p className="text-xs text-emerald-600 font-semibold mt-1">4 Quizzes Completed</p>
        </Card>

        <Card className="p-5 border border-slate-200 bg-white shadow-sm rounded-2xl">
          <p className="text-xs uppercase font-mono font-bold text-secondary-text">Unit Assessment Avg</p>
          <h2 className="text-2xl font-bold text-main-text mt-1">{unitExamAvg}%</h2>
          <p className="text-xs text-blue-600 font-semibold mt-1">2 Exams Completed</p>
        </Card>

        <Card className="p-5 border border-slate-200 bg-white shadow-sm rounded-2xl">
          <p className="text-xs uppercase font-mono font-bold text-secondary-text">Final Assessment</p>
          <h2 className="text-xl font-bold text-slate-400 mt-1">{finalExamScore}</h2>
          <p className="text-xs text-amber-600 font-semibold mt-1">Scheduled at Unit 6</p>
        </Card>
      </div>

      {/* Topic Mastery Breakdown */}
      <Card className="p-6 border border-slate-200 bg-white shadow-sm rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-main-text flex items-center gap-2">
            <Award size={20} className="text-primary" /> Topic Mastery Matrix
          </h3>
          <span className="text-xs font-bold text-secondary-text">Deterministic 5-Tier Scale</span>
        </div>

        <div className="space-y-3">
          {knowledgeProfile?.map((t, idx) => (
            <div key={idx} className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-bold text-main-text">{t.topic}</span>
                  <span className="text-xs font-bold text-secondary-text">{t.accuracy}%</span>
                </div>
                <ProgressBar progress={t.accuracy} colorClass={t.accuracy >= 85 ? 'bg-emerald-500' : t.accuracy >= 60 ? 'bg-primary' : 'bg-rose-500'} />
              </div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                t.status === 'MASTERED' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                t.status === 'DEVELOPING' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                'bg-rose-50 text-rose-700 border-rose-200'
              }`}>
                {t.status}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default AcademicPerformance;
