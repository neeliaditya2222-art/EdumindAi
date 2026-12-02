import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import * as api from '../services/api';
import {
  FileText, Clock, Award, Lock, CheckCircle2, AlertCircle,
  Loader2, ChevronRight, Shield, Play, Search, History, RefreshCw
} from 'lucide-react';

const EXAM_TYPE_COLORS = {
  MODULE_QUIZ: 'bg-blue-100 text-blue-700 border-blue-200',
  UNIT_ASSESSMENT: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  MIDTERM_EXAM: 'bg-amber-100 text-amber-800 border-amber-300',
  PRE_FINAL_EXAM: 'bg-orange-100 text-orange-700 border-orange-200',
  FINAL_EXAMINATION: 'bg-rose-100 text-rose-700 border-rose-200',
};

const EXAM_TYPE_LABELS = {
  MODULE_QUIZ: 'Module Quiz',
  UNIT_ASSESSMENT: 'Unit Exam',
  MIDTERM_EXAM: 'Mid-Term Exam',
  PRE_FINAL_EXAM: 'Pre-Final Exam',
  FINAL_EXAMINATION: 'Final Examination',
};

const ExamPortal = () => {
  const navigate = useNavigate();
  const [exams, setExams] = useState([]);
  const [recentResults, setRecentResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [unitFilter, setUnitFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadExams();
  }, []);

  const loadExams = async () => {
    setLoading(true);
    setError(null);
    try {
      const [examsData, resultsData] = await Promise.all([
        api.getExams(),
        api.getMyExamResults().catch(() => [])
      ]);
      setExams(Array.isArray(examsData) ? examsData : []);
      setRecentResults(Array.isArray(resultsData) ? resultsData : []);
    } catch (e) {
      console.error('Failed to load exams:', e);
      setError('Unable to connect to the Examination Server. Please make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'PASSED': return <CheckCircle2 size={18} className="text-emerald-500" />;
      case 'ELIGIBLE': return <Play size={18} className="text-primary" />;
      case 'IN_PROGRESS': return <Clock size={18} className="text-amber-500" />;
      default: return <Lock size={18} className="text-slate-400" />;
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      PASSED: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      ELIGIBLE: 'bg-primary/10 text-primary border-primary/20',
      IN_PROGRESS: 'bg-amber-100 text-amber-700 border-amber-200',
      LOCKED: 'bg-slate-100 text-slate-500 border-slate-200',
    };
    const labels = { PASSED: 'Passed', ELIGIBLE: 'Eligible', IN_PROGRESS: 'In Progress', LOCKED: 'Locked' };
    return (
      <span className={`text-xs font-bold px-2.5 py-1 rounded-md border ${styles[status] || styles.LOCKED}`}>
        {labels[status] || status}
      </span>
    );
  };

  const filteredExams = exams.filter((e) => {
    if (activeFilter === 'available' && !(e.status === 'ELIGIBLE' || e.status === 'IN_PROGRESS')) return false;
    if (activeFilter === 'completed' && e.status !== 'PASSED') return false;
    if (activeFilter === 'unit' && e.exam_type !== 'UNIT_ASSESSMENT') return false;
    if (activeFilter === 'quiz' && e.exam_type !== 'MODULE_QUIZ') return false;
    if (activeFilter === 'major' && !['MIDTERM_EXAM', 'PRE_FINAL_EXAM', 'FINAL_EXAMINATION'].includes(e.exam_type)) return false;

    if (unitFilter !== 'all') {
      if (unitFilter === 'major') {
        if (!['MIDTERM_EXAM', 'PRE_FINAL_EXAM', 'FINAL_EXAMINATION'].includes(e.exam_type)) return false;
      } else if (e.unit_id !== unitFilter) {
        return false;
      }
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (!e.title?.toLowerCase().includes(q) && !e.description?.toLowerCase().includes(q)) {
        return false;
      }
    }

    return true;
  });

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-primary">
        <Loader2 size={48} className="animate-spin mb-4" />
        <p className="font-semibold text-lg text-main-text">Loading Examination Portal...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary/10 rounded-xl">
            <Shield className="text-primary" size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-main-text">Examination Portal</h1>
            <p className="text-sm text-secondary-text">CS101 Python Programming — Online Examination System</p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={loadExams}
          className="border-slate-200 text-secondary-text hover:text-primary font-semibold self-start sm:self-auto"
        >
          <RefreshCw size={14} className="mr-1.5" /> Refresh
        </Button>
      </div>

      {error && (
        <Card className="p-5 border border-rose-200 bg-rose-50 text-rose-800 flex items-center justify-between gap-4 rounded-2xl">
          <div className="flex items-center gap-3">
            <AlertCircle size={20} className="text-rose-600 shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </div>
          <Button size="sm" onClick={loadExams} className="bg-rose-600 hover:bg-rose-700 text-white font-bold shrink-0">
            Retry
          </Button>
        </Card>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-white border border-slate-200 text-center rounded-2xl shadow-2xs">
          <p className="text-2xl font-extrabold text-primary">{exams.filter(e => e.status === 'ELIGIBLE' || e.status === 'IN_PROGRESS').length}</p>
          <p className="text-xs font-semibold text-secondary-text mt-1">Available</p>
        </Card>
        <Card className="p-4 bg-white border border-slate-200 text-center rounded-2xl shadow-2xs">
          <p className="text-2xl font-extrabold text-emerald-600">{exams.filter(e => e.status === 'PASSED').length}</p>
          <p className="text-xs font-semibold text-secondary-text mt-1">Passed</p>
        </Card>
        <Card className="p-4 bg-white border border-slate-200 text-center rounded-2xl shadow-2xs">
          <p className="text-2xl font-extrabold text-slate-500">{exams.filter(e => e.status === 'LOCKED').length}</p>
          <p className="text-xs font-semibold text-secondary-text mt-1">Locked</p>
        </Card>
        <Card className="p-4 bg-white border border-slate-200 text-center rounded-2xl shadow-2xs">
          <p className="text-2xl font-extrabold text-main-text">{exams.length}</p>
          <p className="text-xs font-semibold text-secondary-text mt-1">Total Exams</p>
        </Card>
      </div>

      {/* Search & Filter Controls */}
      <div className="space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-bold overflow-x-auto border border-slate-200 flex-1">
            {[
              { id: 'all', label: 'All Exams' },
              { id: 'available', label: 'Available' },
              { id: 'unit', label: 'Unit Exams' },
              { id: 'quiz', label: 'Module Quizzes' },
              { id: 'major', label: 'Major Exams' },
              { id: 'completed', label: 'Completed' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3 py-2 rounded-lg transition-colors whitespace-nowrap ${activeFilter === tab.id ? 'bg-white text-primary shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative md:w-64">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search exams..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>

        {/* Unit Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {[
            { id: 'all', label: 'All Units' },
            { id: 'unit-1', label: 'Unit 1' },
            { id: 'unit-2', label: 'Unit 2' },
            { id: 'unit-3', label: 'Unit 3' },
            { id: 'unit-4', label: 'Unit 4' },
            { id: 'unit-5', label: 'Unit 5' },
            { id: 'unit-6', label: 'Unit 6' },
            { id: 'major', label: 'Midterm / Pre-Final / Final' },
          ].map(u => (
            <button
              key={u.id}
              onClick={() => setUnitFilter(u.id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap ${
                unitFilter === u.id
                  ? 'bg-primary text-white border-primary'
                  : 'bg-white text-secondary-text border-slate-200 hover:border-primary/40'
              }`}
            >
              {u.label}
            </button>
          ))}
        </div>
      </div>

      {/* Exam Cards */}
      <div className="space-y-4">
        {filteredExams.length === 0 ? (
          <Card className="p-8 text-center text-secondary-text rounded-2xl border border-slate-200 bg-white">
            <AlertCircle className="mx-auto mb-3 opacity-20" size={48} />
            <p>No exams match this filter.</p>
          </Card>
        ) : (
          filteredExams.map(exam => (
            <Card
              key={exam.exam_id}
              className={`p-5 border bg-white rounded-2xl transition-all shadow-sm ${
                exam.status === 'ELIGIBLE' || exam.status === 'IN_PROGRESS'
                  ? 'border-primary/30 hover:border-primary/50 hover:shadow-md cursor-pointer'
                  : exam.status === 'PASSED'
                  ? 'border-emerald-200 hover:shadow-md cursor-pointer'
                  : 'border-slate-200 opacity-80'
              }`}
              onClick={() => {
                if (exam.status === 'ELIGIBLE' || exam.status === 'IN_PROGRESS' || exam.status === 'PASSED') {
                  navigate(`/exams/${exam.exam_id}`);
                }
              }}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="mt-1">{getStatusIcon(exam.status)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded border ${EXAM_TYPE_COLORS[exam.exam_type] || 'bg-slate-100 text-slate-600 border-slate-200'}`}>
                        {EXAM_TYPE_LABELS[exam.exam_type] || exam.exam_type}
                      </span>
                      {getStatusBadge(exam.status)}
                    </div>
                    <h3 className="text-base font-bold text-main-text">{exam.title}</h3>
                    <p className="text-xs text-secondary-text mt-0.5 line-clamp-1">{exam.description}</p>

                    {/* Locked reason */}
                    {exam.status === 'LOCKED' && exam.eligibility?.requirements && (
                      <div className="mt-2 space-y-1">
                        {exam.eligibility.requirements.filter(r => !r.met).slice(0, 2).map((r, i) => (
                          <p key={i} className="text-[11px] text-rose-600 flex items-center gap-1">
                            <Lock size={11} /> {r.label}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-6 shrink-0">
                  <div className="flex items-center gap-4 text-xs text-secondary-text">
                    <span className="flex items-center gap-1"><Clock size={13} /> {exam.duration_minutes} min</span>
                    <span className="flex items-center gap-1"><FileText size={13} /> {exam.total_questions} Q</span>
                    <span className="flex items-center gap-1"><Award size={13} /> {exam.max_marks} marks</span>
                  </div>

                  {exam.status === 'PASSED' && exam.best_score != null && (
                    <div className="text-right">
                      <p className="text-lg font-extrabold text-emerald-600">{exam.best_score}%</p>
                      <p className="text-[10px] text-secondary-text font-semibold">Best Score</p>
                    </div>
                  )}

                  {(exam.status === 'ELIGIBLE' || exam.status === 'IN_PROGRESS' || exam.status === 'PASSED') && (
                    <Button
                      size="sm"
                      className={exam.status === 'PASSED' ? 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold shrink-0' : 'bg-primary hover:bg-primary-dark text-white font-bold shrink-0'}
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/exams/${exam.exam_id}`);
                      }}
                    >
                      {exam.status === 'IN_PROGRESS' ? 'Resume' : exam.status === 'PASSED' ? 'Review / Retake' : 'Start'} <ChevronRight size={14} />
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Recent Exam Attempts */}
      {recentResults.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-slate-200">
          <h2 className="text-lg font-bold text-main-text flex items-center gap-2">
            <History size={20} className="text-primary" /> Recent Exam Attempts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentResults.slice(0, 6).map((res) => (
              <Card
                key={res.attempt_id}
                onClick={() => navigate(`/exams/${res.attempt_id}/result`)}
                className="p-4 border border-slate-200 bg-white rounded-xl hover:border-primary/40 hover:shadow-sm transition-all cursor-pointer flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-main-text truncate">{res.exam_title || res.exam_id}</p>
                  <p className="text-xs text-secondary-text mt-0.5">
                    {res.submitted_at ? new Date(res.submitted_at).toLocaleDateString() : ''} • {res.score}/{res.total_marks} marks
                  </p>
                </div>
                <span className={`text-sm font-extrabold px-2.5 py-1 rounded-lg shrink-0 ${
                  res.passed ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                }`}>
                  {res.percentage}%
                </span>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamPortal;
