import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../ui/Card';
import Button from '../ui/Button';
import ProgressBar from '../ui/ProgressBar';
import * as api from '../../services/api';
import { Award, TrendingUp, Loader2, FileText, ArrowRight } from 'lucide-react';

const getLetterGrade = (pct) => {
  if (pct >= 90) return 'A';
  if (pct >= 85) return 'A-';
  if (pct >= 80) return 'B+';
  if (pct >= 75) return 'B';
  if (pct >= 70) return 'C+';
  if (pct >= 60) return 'C';
  if (pct >= 50) return 'D';
  return 'F';
};

const AcademicPerformance = ({ overallMastery = 0 }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [record, setRecord] = useState(null);
  const [topics, setTopics] = useState([]);

  useEffect(() => {
    const loadGradebook = async () => {
      try {
        const [recRes, kpRes] = await Promise.allSettled([
          api.getAcademicRecord(),
          api.getKnowledgeProfile(),
        ]);

        if (recRes.status === 'fulfilled' && recRes.value) {
          setRecord(recRes.value);
        }

        if (kpRes.status === 'fulfilled' && kpRes.value?.topics) {
          const list = Object.entries(kpRes.value.topics).map(([topic, s]) => ({
            topic,
            accuracy: s.accuracy ?? s.mastery ?? 0,
            attempted: s.attempted || 0,
            status: s.status || 'DEVELOPING',
          }));
          setTopics(list);
        }
      } finally {
        setLoading(false);
      }
    };

    loadGradebook();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-primary">
        <Loader2 size={36} className="animate-spin mb-3" />
        <p className="text-sm font-semibold text-main-text">Loading live gradebook...</p>
      </div>
    );
  }

  const examRecords = record?.exam_records || [];
  const quizzes = examRecords.filter((e) => e.exam_type === 'MODULE_QUIZ');
  const unitExams = examRecords.filter((e) => e.exam_type === 'UNIT_ASSESSMENT');
  const finalExam = examRecords.find((e) => e.exam_type === 'FINAL_EXAMINATION');

  const avgOf = (arr) =>
    arr.length > 0 ? Math.round((arr.reduce((sum, x) => sum + (x.percentage || 0), 0) / arr.length) * 10) / 10 : null;

  const formativeAvg = avgOf(quizzes);
  const unitExamAvg = avgOf(unitExams);
  const overallExamAvg = avgOf(examRecords);

  const courseGrade =
    overallExamAvg !== null ? `${getLetterGrade(overallExamAvg)} (${overallExamAvg}%)` : 'No Exams Yet';

  return (
    <div className="space-y-6 py-2">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-main-text flex items-center gap-2">
            <TrendingUp className="text-emerald-500 shrink-0" size={26} /> Academic Performance & Gradebook
          </h1>
          <p className="text-xs sm:text-sm text-secondary-text">
            Live course grades from your submitted exams alongside conceptual topic mastery.
          </p>
        </div>

        <Button
          size="sm"
          variant="outline"
          onClick={() => navigate('/academic-record')}
          className="border-primary/30 text-primary hover:bg-primary/5 font-bold self-start sm:self-auto"
        >
          <FileText size={14} className="mr-1.5" /> Full Transcript <ArrowRight size={14} className="ml-1" />
        </Button>
      </div>

      {/* Live Grade Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 bg-gradient-to-br from-primary to-primary-dark text-white shadow-md border-transparent rounded-2xl">
          <p className="text-xs uppercase font-mono font-bold text-indigo-100">Official Course Grade</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-1 text-white">{courseGrade}</h2>
          <p className="text-xs text-indigo-100 mt-1">
            {examRecords.length > 0 ? `Across ${examRecords.length} graded exams` : 'Complete a quiz or exam to calculate'}
          </p>
        </Card>

        <Card className="p-5 border border-slate-200 bg-white shadow-sm rounded-2xl">
          <p className="text-xs uppercase font-mono font-bold text-secondary-text">Module Quiz Avg</p>
          <h2 className="text-2xl font-bold text-main-text mt-1">
            {formativeAvg !== null ? `${formativeAvg}%` : '—'}
          </h2>
          <p className="text-xs text-emerald-600 font-semibold mt-1">
            {quizzes.length} {quizzes.length === 1 ? 'Quiz' : 'Quizzes'} Completed
          </p>
        </Card>

        <Card className="p-5 border border-slate-200 bg-white shadow-sm rounded-2xl">
          <p className="text-xs uppercase font-mono font-bold text-secondary-text">Unit Exam Avg</p>
          <h2 className="text-2xl font-bold text-main-text mt-1">
            {unitExamAvg !== null ? `${unitExamAvg}%` : '—'}
          </h2>
          <p className="text-xs text-blue-600 font-semibold mt-1">
            {unitExams.length} {unitExams.length === 1 ? 'Exam' : 'Exams'} Completed
          </p>
        </Card>

        <Card className="p-5 border border-slate-200 bg-white shadow-sm rounded-2xl">
          <p className="text-xs uppercase font-mono font-bold text-secondary-text">Final Assessment</p>
          <h2 className={`text-xl font-bold mt-1 ${finalExam ? 'text-emerald-600' : 'text-slate-400'}`}>
            {finalExam ? `${finalExam.percentage}%` : 'Not Attempted'}
          </h2>
          <p className="text-xs text-amber-600 font-semibold mt-1">
            {finalExam ? (finalExam.passed ? 'Passed' : 'Attempted') : `Course Progress: ${overallMastery}%`}
          </p>
        </Card>
      </div>

      {/* Live Exam Scores Breakdown */}
      {examRecords.length > 0 && (
        <Card className="p-5 sm:p-6 border border-slate-200 bg-white shadow-sm rounded-2xl space-y-4">
          <h3 className="text-base sm:text-lg font-bold text-main-text flex items-center gap-2">
            <FileText size={18} className="text-primary" /> Graded Assessments
          </h3>
          <div className="space-y-2.5">
            {examRecords.map((ex) => (
              <div
                key={ex.exam_id}
                onClick={() => ex.attempt_id && navigate(`/exams/${ex.attempt_id}/result`)}
                className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer hover:border-primary/40 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-main-text truncate">{ex.exam_title}</p>
                  <p className="text-xs text-secondary-text">
                    {ex.score}/{ex.total_marks} marks
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                    ex.passed
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-rose-50 text-rose-700 border-rose-200'
                  }`}>
                    {ex.percentage}% • {ex.passed ? 'PASSED' : 'FAILED'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Topic Mastery Breakdown */}
      <Card className="p-5 sm:p-6 border border-slate-200 bg-white shadow-sm rounded-2xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-bold text-main-text flex items-center gap-2">
            <Award size={20} className="text-primary" /> Topic Mastery Matrix
          </h3>
          <span className="text-xs font-bold text-secondary-text">Live Knowledge Profile</span>
        </div>

        {topics.length === 0 ? (
          <p className="text-sm text-secondary-text py-4">
            Complete a Module Quiz or Unit Exam to populate your live topic mastery matrix.
          </p>
        ) : (
          <div className="space-y-3">
            {topics.map((t, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1 gap-2">
                    <span className="text-sm font-bold text-main-text truncate">{t.topic}</span>
                    <span className="text-xs font-bold text-secondary-text shrink-0">{t.accuracy}%</span>
                  </div>
                  <ProgressBar
                    progress={t.accuracy}
                    colorClass={t.accuracy >= 85 ? 'bg-emerald-500' : t.accuracy >= 60 ? 'bg-primary' : 'bg-rose-500'}
                  />
                </div>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full border self-start sm:self-center shrink-0 ${
                  t.status === 'MASTERED' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                  t.status === 'DEVELOPING' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                  'bg-rose-50 text-rose-700 border-rose-200'
                }`}>
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default AcademicPerformance;
