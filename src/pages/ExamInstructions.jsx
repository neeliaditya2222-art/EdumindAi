import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import * as api from '../services/api';
import { FileText, Clock, Award, Lock, CheckCircle2, AlertTriangle, Loader2, Shield, BookOpen, ArrowLeft } from 'lucide-react';

const ExamInstructions = () => {
  const { examId } = useParams();
  const navigate = useNavigate();
  const [exam, setExam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    loadExam();
  }, [examId]);

  const loadExam = async () => {
    try {
      const data = await api.getExamDetail(examId);
      setExam(data);
      // If there's an active attempt, offer to resume
    } catch (e) {
      console.error('Failed to load exam:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleStartExam = async () => {
    setStarting(true);
    try {
      const result = await api.startExam(examId);
      navigate(`/exams/${examId}/attempt/${result.attempt_id}`);
    } catch (e) {
      console.error('Failed to start exam:', e);
      alert(e.message || 'Failed to start exam. Check eligibility.');
      setStarting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-primary">
        <Loader2 size={48} className="animate-spin mb-4" />
        <p className="font-semibold text-lg text-main-text">Loading Exam Details...</p>
      </div>
    );
  }

  if (!exam) {
    return (
      <div className="max-w-3xl mx-auto py-12 text-center">
        <AlertTriangle size={48} className="mx-auto mb-4 text-amber-500" />
        <h2 className="text-xl font-bold text-main-text">Exam Not Found</h2>
        <Button className="mt-4" onClick={() => navigate('/exams')}>Back to Exam Portal</Button>
      </div>
    );
  }

  const isEligible = exam.eligibility?.eligible;
  const hasActiveAttempt = !!exam.active_attempt_id;

  return (
    <div className="max-w-3xl mx-auto py-6 space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/exams')}
        className="flex items-center gap-2 text-sm font-semibold text-secondary-text hover:text-primary transition-colors"
      >
        <ArrowLeft size={18} /> Back to Exam Portal
      </button>

      {/* Exam Header */}
      <Card className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white p-8 rounded-2xl border-none">
        <div className="flex items-center gap-2 mb-3">
          <Shield size={20} className="text-blue-300" />
          <span className="text-xs font-bold font-mono text-blue-300 uppercase tracking-wider">
            {exam.exam_type?.replace(/_/g, ' ')}
          </span>
        </div>
        <h1 className="text-2xl font-extrabold mb-2">{exam.title}</h1>
        <p className="text-sm text-slate-300">{exam.description}</p>
      </Card>

      {/* Exam Details Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 border border-slate-200 bg-white text-center">
          <Clock size={20} className="mx-auto text-primary mb-1" />
          <p className="text-lg font-extrabold text-main-text">{exam.duration_minutes}</p>
          <p className="text-[11px] font-semibold text-secondary-text">Minutes</p>
        </Card>
        <Card className="p-4 border border-slate-200 bg-white text-center">
          <FileText size={20} className="mx-auto text-indigo-500 mb-1" />
          <p className="text-lg font-extrabold text-main-text">{exam.total_questions}</p>
          <p className="text-[11px] font-semibold text-secondary-text">Questions</p>
        </Card>
        <Card className="p-4 border border-slate-200 bg-white text-center">
          <Award size={20} className="mx-auto text-amber-500 mb-1" />
          <p className="text-lg font-extrabold text-main-text">{exam.max_marks}</p>
          <p className="text-[11px] font-semibold text-secondary-text">Maximum Marks</p>
        </Card>
        <Card className="p-4 border border-slate-200 bg-white text-center">
          <CheckCircle2 size={20} className="mx-auto text-emerald-500 mb-1" />
          <p className="text-lg font-extrabold text-main-text">{exam.passing_score}%</p>
          <p className="text-[11px] font-semibold text-secondary-text">Passing Score</p>
        </Card>
      </div>

      {/* Attempt Info */}
      {exam.attempts_allowed > 0 && (
        <Card className="p-4 border border-slate-200 bg-white flex items-center justify-between">
          <span className="text-sm font-semibold text-main-text">Attempts</span>
          <span className="text-sm font-bold text-primary">
            {exam.attempts_used || 0} / {exam.attempts_allowed} used
          </span>
        </Card>
      )}

      {/* Eligibility Requirements */}
      {exam.eligibility?.requirements?.length > 0 && (
        <Card className="p-5 border border-slate-200 bg-white space-y-3">
          <h3 className="text-sm font-bold text-main-text flex items-center gap-2">
            <Shield size={16} className="text-primary" /> Eligibility Requirements
          </h3>
          <div className="space-y-2">
            {exam.eligibility.requirements.map((req, i) => (
              <div key={i} className={`flex items-center gap-3 p-2.5 rounded-lg text-sm ${
                req.met
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-rose-50 text-rose-700'
              }`}>
                {req.met
                  ? <CheckCircle2 size={16} className="shrink-0" />
                  : <Lock size={16} className="shrink-0" />
                }
                <span className="font-medium">{req.label}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Instructions */}
      <Card className="p-5 border border-slate-200 bg-white space-y-3">
        <h3 className="text-sm font-bold text-main-text flex items-center gap-2">
          <BookOpen size={16} className="text-indigo-500" /> Exam Instructions
        </h3>
        <ul className="space-y-2">
          {(exam.instructions || []).map((instruction, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-secondary-text">
              <span className="text-primary font-bold mt-0.5">•</span>
              {instruction}
            </li>
          ))}
        </ul>
      </Card>

      {/* Action Area */}
      <div className="flex flex-col items-center gap-4 pt-4">
        {hasActiveAttempt ? (
          <Button
            size="lg"
            className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-12 py-3 text-base"
            onClick={() => navigate(`/exams/${examId}/attempt/${exam.active_attempt_id}`)}
          >
            Resume Exam →
          </Button>
        ) : isEligible ? (
          <>
            <Button
              size="lg"
              className="bg-primary hover:bg-primary-dark text-white font-bold px-12 py-3 text-base"
              onClick={handleStartExam}
              disabled={starting}
            >
              {starting ? (
                <><Loader2 size={18} className="animate-spin mr-2" /> Creating Attempt...</>
              ) : (
                'START EXAM'
              )}
            </Button>
            <p className="text-xs text-secondary-text">
              By starting, you agree to the exam rules. The timer begins immediately.
            </p>
          </>
        ) : (
          <div className="text-center space-y-2">
            <div className="p-3 bg-slate-100 rounded-xl inline-flex">
              <Lock size={24} className="text-slate-400" />
            </div>
            <p className="text-sm font-semibold text-slate-500">
              Complete all requirements above to unlock this exam.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExamInstructions;
