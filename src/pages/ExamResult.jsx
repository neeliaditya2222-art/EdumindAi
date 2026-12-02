import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import * as api from '../services/api';
import { Trophy, XCircle, CheckCircle2, Clock, AlertTriangle, ChevronRight, BarChart3, Home, RotateCcw, ArrowLeft } from 'lucide-react';

const ExamResult = () => {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResult();
  }, [attemptId]);

  const loadResult = async () => {
    try {
      const data = await api.getExamResult(attemptId);
      setResult(data);
    } catch (e) {
      console.error('Failed to load result:', e);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-primary">
        <div className="animate-spin mb-4 border-4 border-primary border-t-transparent rounded-full w-12 h-12"></div>
        <p className="font-semibold text-lg text-main-text">Analyzing your exam results...</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="max-w-3xl mx-auto py-12 text-center">
        <AlertTriangle size={48} className="mx-auto mb-4 text-amber-500" />
        <h2 className="text-xl font-bold text-main-text">Result Not Found</h2>
        <Button className="mt-4" onClick={() => navigate('/exams')}>Back to Portal</Button>
      </div>
    );
  }

  const isPassed = result.passed;
  const isFinal = result.exam_type === 'FINAL_EXAMINATION';

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/exams')}
        className="flex items-center gap-2 text-sm font-semibold text-secondary-text hover:text-primary transition-colors"
      >
        <ArrowLeft size={18} /> Back to Exam Portal
      </button>

      {/* Header Banner */}
      <div className={`p-8 rounded-2xl text-center text-white ${
        isPassed 
          ? 'bg-gradient-to-br from-emerald-500 to-emerald-700' 
          : 'bg-gradient-to-br from-rose-500 to-rose-700'
      }`}>
        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm shadow-inner">
          {isPassed ? <Trophy size={40} /> : <XCircle size={40} />}
        </div>
        <h1 className="text-3xl font-extrabold mb-2">
          {isPassed ? 'Congratulations! You Passed' : 'Exam Failed'}
        </h1>
        <p className="text-emerald-50 font-medium">
          {result.exam_title}
        </p>
        
        {isPassed && isFinal && (
          <div className="mt-6 inline-block bg-white text-emerald-700 px-6 py-2 rounded-full font-bold shadow-lg animate-bounce">
            🎉 Course Completed! 🎉
          </div>
        )}
      </div>

      {/* Primary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-5 text-center bg-white border border-slate-200">
          <p className="text-sm font-semibold text-secondary-text mb-1">Score</p>
          <p className={`text-3xl font-extrabold ${isPassed ? 'text-emerald-600' : 'text-rose-600'}`}>
            {result.percentage}%
          </p>
          <p className="text-xs text-secondary-text mt-1">Required: {result.passing_score}%</p>
        </Card>
        <Card className="p-5 text-center bg-white border border-slate-200">
          <p className="text-sm font-semibold text-secondary-text mb-1">Marks</p>
          <p className="text-3xl font-extrabold text-main-text">
            {result.score} <span className="text-lg text-slate-400">/ {result.total_marks}</span>
          </p>
        </Card>
        <Card className="p-5 text-center bg-white border border-slate-200">
          <p className="text-sm font-semibold text-secondary-text mb-1">Correct</p>
          <p className="text-3xl font-extrabold text-main-text">
            {result.correct_count} <span className="text-lg text-slate-400">/ {result.correct_count + result.incorrect_count + result.unanswered_count}</span>
          </p>
        </Card>
        <Card className="p-5 text-center bg-white border border-slate-200">
          <p className="text-sm font-semibold text-secondary-text mb-1">Time Taken</p>
          <p className="text-3xl font-extrabold text-main-text flex justify-center items-center gap-2">
            {formatTime(result.time_taken_seconds)}
          </p>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Topic Performance */}
        <Card className="p-6 bg-white border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-main-text flex items-center gap-2">
            <BarChart3 className="text-primary" size={20} /> Topic Performance
          </h2>
          
          <div className="space-y-5">
            {Object.entries(result.topic_performance || {}).map(([topic, perf]) => (
              <div key={topic}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-main-text truncate pr-4">{topic}</span>
                  <span className="text-sm font-bold text-secondary-text">{perf.percentage}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${
                      perf.percentage >= 85 ? 'bg-emerald-500' :
                      perf.percentage >= 60 ? 'bg-amber-400' : 'bg-rose-500'
                    }`}
                    style={{ width: `${perf.percentage}%` }}
                  ></div>
                </div>
                <p className="text-[10px] text-secondary-text mt-1 text-right">
                  {perf.correct} / {perf.total} correct
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Next Steps */}
        <div className="space-y-6">
          {!isPassed && (
            <Card className="p-6 border border-rose-200 bg-rose-50">
              <h3 className="font-bold text-rose-800 mb-2 flex items-center gap-2">
                <AlertTriangle size={18} /> Remediation Recommended
              </h3>
              <p className="text-sm text-rose-700 mb-4 leading-relaxed">
                You didn't meet the passing criteria. We recommend reviewing the topics where you scored lowest before retaking the exam.
              </p>
              <div className="space-y-2">
                {Object.entries(result.topic_performance || {})
                  .filter(([_, perf]) => perf.percentage < 60)
                  .map(([topic]) => (
                    <div key={topic} className="text-sm font-semibold text-rose-900 bg-white p-2 rounded border border-rose-100">
                      • Review: {topic}
                    </div>
                  ))
                }
              </div>
            </Card>
          )}

          <div className="flex flex-col gap-3">
            <Button 
              size="lg" 
              className="w-full bg-primary hover:bg-primary-dark justify-center text-base py-3 font-bold"
              onClick={() => navigate('/learning-path')}
            >
              Continue Learning Path <ChevronRight size={18} className="ml-1" />
            </Button>
            
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1 justify-center border-slate-200 hover:bg-slate-50"
                onClick={() => navigate('/exams')}
              >
                <Home size={16} className="mr-2 text-secondary-text" /> Exam Portal
              </Button>
              
              {!isPassed && (
                <Button 
                  variant="outline" 
                  className="flex-1 justify-center border-amber-200 text-amber-700 hover:bg-amber-50"
                  onClick={() => navigate(`/exams/${result.exam_id}`)}
                >
                  <RotateCcw size={16} className="mr-2" /> Retake Exam
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Question-by-Question Review */}
      {result.question_review && result.question_review.length > 0 && (
        <Card className="p-6 bg-white border border-slate-200 shadow-sm space-y-5">
          <h2 className="text-lg font-bold text-main-text flex items-center gap-2">
            <CheckCircle2 className="text-primary" size={20} /> Question-by-Question Review
          </h2>
          <div className="space-y-4">
            {result.question_review.map((q, idx) => (
              <div
                key={q.id || idx}
                className={`p-4 rounded-xl border space-y-2 ${
                  q.is_correct
                    ? 'bg-emerald-50/40 border-emerald-200'
                    : 'bg-rose-50/40 border-rose-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-bold text-main-text whitespace-pre-wrap">
                    <span className="font-mono text-xs mr-2 px-2 py-0.5 rounded bg-white border border-slate-200">
                      Q{idx + 1}
                    </span>
                    {q.question_text}
                  </p>
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                    q.is_correct ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                  }`}>
                    {q.is_correct ? 'Correct' : q.selected_answer ? 'Incorrect' : 'Unanswered'}
                  </span>
                </div>

                <div className="text-xs space-y-2 pt-1">
                  {q.question_type === 'CODING' ? (
                    <>
                      <p className="text-secondary-text">
                        Test Cases: <strong className={q.is_correct ? 'text-emerald-700' : 'text-rose-700'}>{q.correct_answer}</strong>
                      </p>
                      {q.selected_answer && (
                        <pre className="bg-slate-900 text-emerald-300 font-mono text-xs p-3 rounded-lg overflow-x-auto whitespace-pre">
                          {q.selected_answer}
                        </pre>
                      )}
                      {q.coding_result?.error && (
                        <p className="text-rose-700 font-mono bg-white p-2 rounded border border-rose-200">
                          Error: {q.coding_result.error}
                        </p>
                      )}
                    </>
                  ) : (
                    <>
                      <p className="text-secondary-text">
                        Your Answer:{' '}
                        <strong className={q.is_correct ? 'text-emerald-700' : 'text-rose-700'}>
                          {q.selected_answer || 'Not answered'}
                        </strong>
                      </p>
                      {!q.is_correct && (
                        <p className="text-secondary-text">
                          Correct Answer: <strong className="text-emerald-700">{q.correct_answer}</strong>
                        </p>
                      )}
                    </>
                  )}
                  {q.explanation && (
                    <p className="text-slate-600 bg-white/80 p-2 rounded-lg border border-slate-200/80 mt-1">
                      <strong>Explanation:</strong> {q.explanation}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default ExamResult;
