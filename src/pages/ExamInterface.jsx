import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import * as api from '../services/api';
import { handlePythonEditorKeyDown } from '../utils/pythonEditorKeyDown';
import { Clock, Flag, ChevronLeft, ChevronRight, Save, Send, AlertTriangle, Loader2, BookmarkCheck, Play, Terminal, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';

const ExamInterface = () => {
  const { examId, attemptId } = useParams();
  const navigate = useNavigate();

  const [attempt, setAttempt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [markedForReview, setMarkedForReview] = useState(new Set());
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [runningCode, setRunningCode] = useState(false);
  const [codeTestResults, setCodeTestResults] = useState({});
  const timerRef = useRef(null);
  const autoSubmittedRef = useRef(false);
  const codeSaveTimerRef = useRef(null);

  // Load attempt on mount (refresh-safe)
  useEffect(() => {
    loadAttempt();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [attemptId]);

  const loadAttempt = async () => {
    try {
      const data = await api.getExamAttempt(attemptId);
      if (data.status === 'SUBMITTED' || data.status === 'AUTO_SUBMITTED') {
        navigate(`/exams/${data.attempt_id}/result`, { replace: true });
        return;
      }
      setAttempt(data);
      setAnswers(data.answers || {});
      setMarkedForReview(new Set(data.marked_for_review || []));
      setCurrentIdx(data.current_question_index || 0);

      // Calculate remaining time reliably from server remaining_seconds or UTC expires_at
      let remaining = 0;
      let expiresAt = Date.now();
      if (typeof data.remaining_seconds === 'number') {
        remaining = Math.max(0, Math.floor(data.remaining_seconds));
        expiresAt = Date.now() + remaining * 1000;
      } else if (data.expires_at) {
        const raw = data.expires_at;
        const utcIso = (raw.endsWith('Z') || raw.includes('+')) ? raw : `${raw}Z`;
        expiresAt = new Date(utcIso).getTime();
        remaining = Math.max(0, Math.floor((expiresAt - Date.now()) / 1000));
      }
      setTimeRemaining(remaining);
      if (remaining > 0) {
        startTimer(expiresAt);
      } else {
        handleAutoSubmit();
      }
    } catch (e) {
      console.error('Failed to load attempt:', e);
    } finally {
      setLoading(false);
    }
  };

  const startTimer = (expiresAtMs) => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      const remaining = Math.max(0, Math.floor((expiresAtMs - Date.now()) / 1000));
      setTimeRemaining(remaining);
      if (remaining <= 0) {
        clearInterval(timerRef.current);
        handleAutoSubmit();
      }
    }, 1000);
  };

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleSelectAnswer = async (questionId, answer) => {
    const newAnswers = { ...answers, [questionId]: answer };
    setAnswers(newAnswers);

    setSaving(true);
    try {
      await api.saveExamAnswer(attemptId, { question_id: questionId, selected_answer: answer });
    } catch (e) {
      console.error('Failed to save answer:', e);
    } finally {
      setSaving(false);
    }
  };

  const handleCodeChange = (questionId, newCode) => {
    setAnswers((prev) => ({ ...prev, [questionId]: newCode }));
    if (codeSaveTimerRef.current) clearTimeout(codeSaveTimerRef.current);
    codeSaveTimerRef.current = setTimeout(async () => {
      setSaving(true);
      try {
        await api.saveExamAnswer(attemptId, { question_id: questionId, selected_answer: newCode });
      } catch (e) {
        console.error('Failed to auto-save code:', e);
      } finally {
        setSaving(false);
      }
    }, 600);
  };

  const handleRunSampleTests = async (questionId, codeToRun) => {
    setRunningCode(true);
    try {
      const res = await api.runExamCode(attemptId, { question_id: questionId, code: codeToRun });
      setCodeTestResults((prev) => ({ ...prev, [questionId]: res }));
    } catch (e) {
      setCodeTestResults((prev) => ({
        ...prev,
        [questionId]: { passed: false, passed_count: 0, total_count: 0, results: [], error: e.message || 'Execution failed' }
      }));
    } finally {
      setRunningCode(false);
    }
  };

  const handleMarkForReview = async (questionId) => {
    const newMarked = new Set(markedForReview);
    const isMarked = newMarked.has(questionId);
    if (isMarked) {
      newMarked.delete(questionId);
    } else {
      newMarked.add(questionId);
    }
    setMarkedForReview(newMarked);

    try {
      await api.toggleMarkReview(attemptId, { question_id: questionId, mark: !isMarked });
    } catch (e) {
      console.error('Failed to toggle mark:', e);
    }
  };

  const handleSaveAndNext = () => {
    if (currentIdx < (attempt?.questions?.length || 0) - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  const handleAutoSubmit = async () => {
    if (autoSubmittedRef.current) return;
    autoSubmittedRef.current = true;
    try {
      const result = await api.submitExam(attemptId);
      navigate(`/exams/${result.attempt_id || attemptId}/result`, { replace: true });
    } catch (e) {
      console.error('Auto-submit failed:', e);
      autoSubmittedRef.current = false;
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const result = await api.submitExam(attemptId);
      navigate(`/exams/${result.attempt_id || attemptId}/result`, { replace: true });
    } catch (e) {
      console.error('Submit failed:', e);
      setSubmitting(false);
    }
  };

  if (loading || !attempt) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 text-primary">
        <Loader2 size={48} className="animate-spin mb-4" />
        <p className="font-semibold text-lg text-main-text">Loading Examination...</p>
      </div>
    );
  }

  const questions = attempt.questions || [];
  const currentQ = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = questions.length - answeredCount;
  const isTimeLow = timeRemaining < 300; // Less than 5 min

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Exam Header Bar */}
      <header className="bg-white border-b border-slate-200 shadow-sm px-3 sm:px-4 py-2.5 sm:py-3 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-4 min-w-0">
            <h1 className="text-xs sm:text-sm font-bold text-main-text truncate max-w-[150px] sm:max-w-[300px]">
              {attempt.exam_title || attempt.exam_id?.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </h1>
            <span className="text-[11px] sm:text-xs font-mono text-secondary-text bg-slate-100 px-2 py-1 rounded shrink-0">
              Q{currentIdx + 1}/{questions.length}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            {saving && <span className="hidden sm:flex text-xs text-amber-600 font-semibold items-center gap-1"><Save size={12} /> Saving...</span>}
            <div className={`flex items-center gap-1.5 sm:gap-2 font-mono font-bold text-sm sm:text-base px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg ${
              isTimeLow ? 'bg-rose-100 text-rose-700 animate-pulse' : 'bg-slate-100 text-main-text'
            }`}>
              <Clock size={16} />
              {formatTime(timeRemaining)}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-4 sm:gap-6 p-3 sm:p-6">
        {/* Question Area */}
        <div className="flex-1 min-w-0 space-y-5 sm:space-y-6">
          {/* Mobile Question Strip */}
          <div className="lg:hidden bg-white rounded-xl border border-slate-200 p-2.5 flex items-center gap-1.5 overflow-x-auto">
            {questions.map((q, idx) => {
              const isAnswered = !!answers[q.id];
              const isMarked = markedForReview.has(q.id);
              const isCurrent = idx === currentIdx;
              let bg = 'bg-slate-100 text-slate-500 border-slate-200';
              if (isCurrent) bg = 'bg-primary text-white border-primary';
              else if (isMarked) bg = 'bg-amber-100 text-amber-700 border-amber-300';
              else if (isAnswered) bg = 'bg-emerald-100 text-emerald-700 border-emerald-200';
              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-8 h-8 rounded-lg border text-xs font-bold shrink-0 ${bg}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          {currentQ && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-6">
              {/* Question Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold font-mono bg-primary/10 text-primary px-2.5 py-1 rounded-md">
                    Q{currentIdx + 1}
                  </span>
                  <span className="text-xs text-secondary-text font-medium">{currentQ.topic}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    currentQ.difficulty === 'HARD' ? 'bg-rose-100 text-rose-700' :
                    currentQ.difficulty === 'MEDIUM' ? 'bg-amber-100 text-amber-700' :
                    'bg-emerald-100 text-emerald-700'
                  }`}>
                    {currentQ.difficulty}
                  </span>
                  {currentQ.question_type === 'CODING' && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700 border border-indigo-200 flex items-center gap-1">
                      <Terminal size={11} /> PYTHON CODING
                    </span>
                  )}
                </div>
                <span className="text-xs text-secondary-text font-semibold">{currentQ.marks} marks</span>
              </div>

              {/* Question Text */}
              <div className="text-base text-main-text font-medium leading-relaxed whitespace-pre-wrap">
                {currentQ.question_text}
              </div>

              {/* Either Coding Editor OR Multiple Choice Options */}
              {currentQ.question_type === 'CODING' ? (
                <div className="space-y-4">
                  {/* Sample Test Cases */}
                  {currentQ.sample_tests && currentQ.sample_tests.length > 0 && (
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
                      <p className="text-xs font-bold text-slate-600 uppercase tracking-wider">Sample Test Cases</p>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {currentQ.sample_tests.map((st, idx) => (
                          <div key={idx} className="bg-white border border-slate-200 rounded-lg p-2.5 font-mono text-xs space-y-1">
                            <div className="text-slate-600"><span className="text-slate-400">Call:</span> {st.call}</div>
                            <div className="text-emerald-700 font-semibold"><span className="text-slate-400 font-normal">Expected:</span> {st.expected}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Code Editor */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-secondary-text">
                      <span className="flex items-center gap-1.5"><Terminal size={14} className="text-primary" /> Python 3 Editor</span>
                      <button
                        type="button"
                        onClick={() => handleCodeChange(currentQ.id, currentQ.starter_code || '')}
                        className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 font-semibold"
                      >
                        <RotateCcw size={12} /> Reset Starter Code
                      </button>
                    </div>
                    <textarea
                      value={answers[currentQ.id] !== undefined ? answers[currentQ.id] : (currentQ.starter_code || '')}
                      onChange={(e) => handleCodeChange(currentQ.id, e.target.value)}
                      onKeyDown={(e) => handlePythonEditorKeyDown(
                        e,
                        answers[currentQ.id] !== undefined ? answers[currentQ.id] : (currentQ.starter_code || ''),
                        (val) => handleCodeChange(currentQ.id, val)
                      )}
                      rows={12}
                      spellCheck={false}
                      className="w-full bg-slate-900 text-emerald-300 font-mono text-sm p-4 rounded-xl border border-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/40 leading-relaxed resize-y shadow-inner"
                      placeholder="# Write your Python solution here..."
                    />
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-secondary-text">Your code auto-saves as you type.</span>
                      <button
                        type="button"
                        onClick={() => handleRunSampleTests(
                          currentQ.id,
                          answers[currentQ.id] !== undefined ? answers[currentQ.id] : (currentQ.starter_code || '')
                        )}
                        disabled={runningCode}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm disabled:opacity-50"
                      >
                        {runningCode ? <Loader2 size={14} className="animate-spin" /> : <Play size={14} />}
                        {runningCode ? 'Running Tests...' : 'Run Sample Tests'}
                      </button>
                    </div>
                  </div>

                  {/* Sample Test Output */}
                  {codeTestResults[currentQ.id] && (
                    <div className={`p-4 rounded-xl border space-y-2 ${
                      codeTestResults[currentQ.id].passed
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-rose-50 border-rose-200 text-rose-900'
                    }`}>
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="flex items-center gap-1.5">
                          {codeTestResults[currentQ.id].passed
                            ? <CheckCircle2 size={16} className="text-emerald-600" />
                            : <XCircle size={16} className="text-rose-600" />}
                          Sample Test Results
                        </span>
                        <span>
                          {codeTestResults[currentQ.id].passed_count} / {codeTestResults[currentQ.id].total_count} Passed
                        </span>
                      </div>

                      {codeTestResults[currentQ.id].error && (
                        <pre className="text-xs font-mono bg-white/80 p-2.5 rounded-lg border border-rose-200 text-rose-800 whitespace-pre-wrap">
                          {codeTestResults[currentQ.id].error}
                        </pre>
                      )}

                      {codeTestResults[currentQ.id].results?.map((r, rIdx) => (
                        <div key={rIdx} className="text-xs font-mono bg-white/90 p-2.5 rounded-lg border border-slate-200 flex flex-col gap-1">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-800">{r.call}</span>
                            <span className={`font-bold ${r.passed ? 'text-emerald-600' : 'text-rose-600'}`}>
                              {r.passed ? '✓ PASS' : '✗ FAIL'}
                            </span>
                          </div>
                          {!r.passed && (
                            <div className="text-[11px] text-slate-600">
                              Expected: <strong>{r.expected}</strong> | Got: <strong className="text-rose-700">{r.error || r.actual}</strong>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  {(currentQ.options || []).map((option, idx) => {
                    const isSelected = answers[currentQ.id] === option;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectAnswer(currentQ.id, option)}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                          isSelected
                            ? 'border-primary bg-primary/5 text-primary ring-2 ring-primary/20'
                            : 'border-slate-200 hover:border-primary/30 hover:bg-slate-50 text-main-text'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold shrink-0 ${
                            isSelected ? 'border-primary bg-primary text-white' : 'border-slate-300 text-slate-500'
                          }`}>
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="font-medium text-sm">{option}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              onClick={handlePrevious}
              disabled={currentIdx === 0}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-200 text-sm font-semibold text-secondary-text hover:text-main-text disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={16} /> Previous
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={() => currentQ && handleMarkForReview(currentQ.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-semibold transition-colors ${
                  currentQ && markedForReview.has(currentQ.id)
                    ? 'bg-amber-50 border-amber-300 text-amber-700'
                    : 'bg-white border-slate-200 text-secondary-text hover:text-amber-600'
                }`}
              >
                <Flag size={14} />
                {currentQ && markedForReview.has(currentQ.id) ? 'Marked' : 'Mark for Review'}
              </button>

              {currentIdx < questions.length - 1 ? (
                <button
                  onClick={handleSaveAndNext}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary-dark transition-colors"
                >
                  Save & Next <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  onClick={() => setShowSubmitConfirm(true)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition-colors"
                >
                  <Send size={14} /> Submit Exam
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Question Navigation Palette */}
        <div className="w-64 shrink-0 hidden lg:block">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 sticky top-24 space-y-4">
            <h3 className="text-sm font-bold text-main-text">Question Navigation</h3>

            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const isAnswered = !!answers[q.id];
                const isMarked = markedForReview.has(q.id);
                const isCurrent = idx === currentIdx;

                let bg = 'bg-slate-100 text-slate-500 border-slate-200'; // unanswered
                if (isCurrent) bg = 'bg-primary text-white border-primary ring-2 ring-primary/30';
                else if (isMarked && isAnswered) bg = 'bg-amber-400 text-white border-amber-500';
                else if (isMarked) bg = 'bg-amber-100 text-amber-700 border-amber-300';
                else if (isAnswered) bg = 'bg-emerald-100 text-emerald-700 border-emerald-200';

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIdx(idx)}
                    className={`w-9 h-9 rounded-lg border text-xs font-bold flex items-center justify-center transition-all hover:scale-105 ${bg}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="space-y-1.5 pt-3 border-t border-slate-100">
              <div className="flex items-center gap-2 text-[11px] text-secondary-text">
                <span className="w-4 h-4 rounded bg-emerald-100 border border-emerald-200 shrink-0"></span> Answered
              </div>
              <div className="flex items-center gap-2 text-[11px] text-secondary-text">
                <span className="w-4 h-4 rounded bg-slate-100 border border-slate-200 shrink-0"></span> Unanswered
              </div>
              <div className="flex items-center gap-2 text-[11px] text-secondary-text">
                <span className="w-4 h-4 rounded bg-amber-100 border border-amber-300 shrink-0"></span> Marked for Review
              </div>
              <div className="flex items-center gap-2 text-[11px] text-secondary-text">
                <span className="w-4 h-4 rounded bg-primary border border-primary shrink-0"></span> Current
              </div>
            </div>

            {/* Summary */}
            <div className="pt-3 border-t border-slate-100 space-y-1">
              <p className="text-xs text-secondary-text">
                Answered: <strong className="text-emerald-600">{answeredCount}</strong> / {questions.length}
              </p>
              <p className="text-xs text-secondary-text">
                Marked: <strong className="text-amber-600">{markedForReview.size}</strong>
              </p>
              <p className="text-xs text-secondary-text">
                Unanswered: <strong className="text-slate-600">{unansweredCount}</strong>
              </p>
            </div>

            {/* Submit Button */}
            <button
              onClick={() => setShowSubmitConfirm(true)}
              className="w-full py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
            >
              <Send size={14} /> Submit Exam
            </button>
          </div>
        </div>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 rounded-xl">
                <AlertTriangle size={24} className="text-amber-600" />
              </div>
              <h2 className="text-lg font-bold text-main-text">Submit Examination?</h2>
            </div>

            <div className="space-y-2 bg-slate-50 p-4 rounded-xl">
              <p className="text-sm text-main-text">
                You have answered <strong className="text-emerald-600">{answeredCount}</strong> of <strong>{questions.length}</strong> questions.
              </p>
              {unansweredCount > 0 && (
                <p className="text-sm text-rose-600 font-semibold">
                  {unansweredCount} question{unansweredCount > 1 ? 's are' : ' is'} unanswered.
                </p>
              )}
              {markedForReview.size > 0 && (
                <p className="text-sm text-amber-600 font-semibold">
                  {markedForReview.size} question{markedForReview.size > 1 ? 's are' : ' is'} marked for review.
                </p>
              )}
            </div>

            <p className="text-xs text-secondary-text">
              Once submitted, you cannot change your answers.
            </p>

            <div className="flex items-center gap-3 justify-end">
              <button
                onClick={() => setShowSubmitConfirm(false)}
                className="px-5 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-secondary-text hover:text-main-text"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="px-5 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 disabled:opacity-50 flex items-center gap-2"
              >
                {submitting ? <><Loader2 size={14} className="animate-spin" /> Submitting...</> : <><BookmarkCheck size={14} /> Submit Exam</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamInterface;
