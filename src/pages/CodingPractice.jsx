import React, { useState, useEffect } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import * as api from '../services/api';
import { useSidebar } from '../context/SidebarContext';
import { handlePythonEditorKeyDown } from '../utils/pythonEditorKeyDown';
import {
  Code2, Play, CheckCircle2, XCircle, RotateCcw,
  Loader2, Terminal, Search, Send, ChevronLeft, ChevronRight, AlertCircle
} from 'lucide-react';

const CodingPractice = () => {
  const { isOpen } = useSidebar();
  const [problems, setProblems] = useState([]);
  const [solvedCount, setSolvedCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [codeMap, setCodeMap] = useState({});
  const [testResult, setTestResult] = useState(null);
  const [running, setRunning] = useState(false);

  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'unsolved' | 'solved'
  const [difficultyFilter, setDifficultyFilter] = useState('all'); // 'all' | 'EASY' | 'MEDIUM'
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadProblems();
  }, []);

  const loadProblems = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getCodingPracticeProblems();
      const list = data?.problems || [];
      setProblems(list);
      setSolvedCount(data?.solved_count || 0);
      const initialCode = {};
      list.forEach((p) => {
        initialCode[p.id] = p.saved_code !== undefined && p.saved_code !== null
          ? p.saved_code
          : p.starter_code;
      });
      setCodeMap(initialCode);
    } catch (e) {
      console.error('Failed to load coding practice problems:', e);
      setError('Unable to connect to the server. Please make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const filteredProblems = problems.filter((p) => {
    if (statusFilter === 'solved' && !p.solved) return false;
    if (statusFilter === 'unsolved' && p.solved) return false;
    if (difficultyFilter !== 'all' && p.difficulty !== difficultyFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (!p.question_text.toLowerCase().includes(q) && !`problem ${p.number}`.includes(q)) {
        return false;
      }
    }
    return true;
  });

  const activeProblem = filteredProblems[selectedIdx] || filteredProblems[0] || null;
  const activeCode = activeProblem ? (codeMap[activeProblem.id] ?? activeProblem.starter_code ?? '') : '';

  const handleSelectProblem = (idx) => {
    setSelectedIdx(idx);
    setTestResult(null);
  };

  const handleCodeChange = (val) => {
    if (!activeProblem) return;
    setCodeMap((prev) => ({ ...prev, [activeProblem.id]: val }));
  };

  const handleReset = () => {
    if (!activeProblem) return;
    setCodeMap((prev) => ({ ...prev, [activeProblem.id]: activeProblem.starter_code || '' }));
    setTestResult(null);
  };

  const handleRun = async (submit = false) => {
    if (!activeProblem) return;
    setRunning(true);
    try {
      const res = await api.runCodingPractice({
        problem_id: activeProblem.id,
        code: activeCode,
        submit,
      });
      setTestResult({ ...res, isSubmit: submit });
      if (submit && res.passed && !activeProblem.solved) {
        setProblems((prev) =>
          prev.map((p) => (p.id === activeProblem.id ? { ...p, solved: true } : p))
        );
        setSolvedCount((prev) => prev + 1);
      }
    } catch (e) {
      setTestResult({
        passed: false,
        passed_count: 0,
        total_count: 0,
        results: [],
        error: e.message || 'Execution failed',
        isSubmit: submit,
      });
    } finally {
      setRunning(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-primary">
        <Loader2 size={48} className="animate-spin mb-4" />
        <p className="font-semibold text-lg text-main-text">Loading Coding Practice...</p>
      </div>
    );
  }

  return (
    <div className={`${isOpen ? 'max-w-6xl xl:max-w-7xl' : 'max-w-[1680px] w-full px-2 sm:px-4'} mx-auto py-6 space-y-6 transition-all duration-300`}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary/10 rounded-xl">
            <Code2 className="text-primary" size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-main-text">Coding Practice</h1>
            <p className="text-sm text-secondary-text">
              Solve Python coding challenges across the curriculum — no topic hints, pure problem solving.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-white border border-slate-200 rounded-xl shadow-2xs text-xs font-bold text-main-text">
            Solved: <span className="text-emerald-600">{solvedCount}</span> / {problems.length}
          </div>
        </div>
      </div>

      {error && (
        <Card className="p-5 border border-rose-200 bg-rose-50 text-rose-800 flex items-center justify-between gap-4 rounded-2xl">
          <div className="flex items-center gap-3">
            <AlertCircle size={20} className="text-rose-600 shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </div>
          <Button size="sm" onClick={loadProblems} className="bg-rose-600 hover:bg-rose-700 text-white font-bold">
            Retry
          </Button>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar: Problem Selector List (NO topic names) */}
        <div className="lg:col-span-4 space-y-3">
          <Card className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-3">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setSelectedIdx(0); }}
                placeholder="Search questions..."
                className="w-full pl-8 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-[11px] font-bold">
              {[
                { id: 'all', label: 'All' },
                { id: 'unsolved', label: 'Unsolved' },
                { id: 'solved', label: 'Solved' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => { setStatusFilter(t.id); setSelectedIdx(0); }}
                  className={`flex-1 py-1.5 rounded-lg transition-colors ${
                    statusFilter === t.id ? 'bg-white text-primary shadow-2xs' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              {['all', 'EASY', 'MEDIUM'].map((d) => (
                <button
                  key={d}
                  onClick={() => { setDifficultyFilter(d); setSelectedIdx(0); }}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors ${
                    difficultyFilter === d
                      ? 'bg-primary text-white border-primary'
                      : 'bg-white text-secondary-text border-slate-200 hover:border-primary/40'
                  }`}
                >
                  {d === 'all' ? 'All Levels' : d}
                </button>
              ))}
            </div>

            {/* Problem List */}
            <div className="max-h-[540px] overflow-y-auto space-y-1.5 pr-1">
              {filteredProblems.length === 0 ? (
                <p className="text-xs text-secondary-text text-center py-8">No questions match this filter.</p>
              ) : (
                filteredProblems.map((p, idx) => {
                  const isActive = activeProblem?.id === p.id;
                  const firstLine = p.question_text.split('\n')[0];
                  return (
                    <button
                      key={p.id}
                      onClick={() => handleSelectProblem(idx)}
                      className={`w-full text-left p-3 rounded-xl border transition-all flex items-start justify-between gap-2 ${
                        isActive
                          ? 'bg-primary/10 border-primary/40 ring-1 ring-primary/20'
                          : 'bg-white border-slate-200 hover:border-primary/30 hover:bg-slate-50'
                      }`}
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-extrabold ${isActive ? 'text-primary' : 'text-main-text'}`}>
                            Problem {p.number}
                          </span>
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                            p.difficulty === 'MEDIUM'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-emerald-100 text-emerald-700'
                          }`}>
                            {p.difficulty}
                          </span>
                        </div>
                        <p className="text-[11px] text-secondary-text line-clamp-2 leading-snug">
                          {firstLine}
                        </p>
                      </div>
                      {p.solved && (
                        <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </Card>
        </div>

        {/* Right Workspace: Active Question + Code Editor + Output */}
        <div className="lg:col-span-8 space-y-4">
          {activeProblem ? (
            <Card className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-5">
              {/* Problem Header (NO topic name) */}
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="text-sm font-extrabold bg-primary/10 text-primary px-3 py-1 rounded-lg">
                    Problem {activeProblem.number}
                  </span>
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    activeProblem.difficulty === 'MEDIUM'
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {activeProblem.difficulty}
                  </span>
                  {activeProblem.solved && (
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <CheckCircle2 size={12} /> Solved
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleSelectProblem(Math.max(0, selectedIdx - 1))}
                    disabled={selectedIdx === 0}
                    className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
                    title="Previous Problem"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() => handleSelectProblem(Math.min(filteredProblems.length - 1, selectedIdx + 1))}
                    disabled={selectedIdx >= filteredProblems.length - 1}
                    className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
                    title="Next Problem"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              {/* Question Statement */}
              <div className="text-sm sm:text-base text-main-text font-medium leading-relaxed whitespace-pre-wrap">
                {activeProblem.question_text}
              </div>

              {/* Sample Test Cases */}
              {activeProblem.sample_tests && activeProblem.sample_tests.length > 0 && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
                  <p className="text-xs font-bold text-slate-600 uppercase tracking-wider">Sample Test Cases</p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {activeProblem.sample_tests.map((st, idx) => (
                      <div key={idx} className="bg-white border border-slate-200 rounded-lg p-2.5 font-mono text-xs space-y-1">
                        <div className="text-slate-600"><span className="text-slate-400">Call:</span> {st.call}</div>
                        <div className="text-emerald-700 font-semibold"><span className="text-slate-400 font-normal">Expected:</span> {st.expected}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Python Editor */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-secondary-text">
                  <span className="flex items-center gap-1.5"><Terminal size={14} className="text-primary" /> Python 3 Editor</span>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 font-semibold"
                  >
                    <RotateCcw size={12} /> Reset Starter Code
                  </button>
                </div>

                <textarea
                  value={activeCode}
                  onChange={(e) => handleCodeChange(e.target.value)}
                  onKeyDown={(e) => handlePythonEditorKeyDown(e, activeCode, handleCodeChange)}
                  rows={12}
                  spellCheck={false}
                  className="w-full bg-slate-900 text-emerald-300 font-mono text-sm p-4 rounded-xl border border-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/40 leading-relaxed resize-y shadow-inner"
                  placeholder="# Write your Python solution here..."
                />

                <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleRun(false)}
                    disabled={running}
                    className="border-indigo-300 text-indigo-700 hover:bg-indigo-50 font-bold flex items-center gap-1.5"
                  >
                    {running ? <Loader2 size={14} className="animate-spin" /> : <Play size={14} />}
                    Run Sample Tests
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleRun(true)}
                    disabled={running}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center gap-1.5 shadow-sm"
                  >
                    {running ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                    Submit Solution
                  </Button>
                </div>
              </div>

              {/* Test Output */}
              {testResult && (
                <div className={`p-4 rounded-xl border space-y-2.5 ${
                  testResult.passed
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-1.5">
                      {testResult.passed
                        ? <CheckCircle2 size={16} className="text-emerald-600" />
                        : <XCircle size={16} className="text-rose-600" />}
                      {testResult.isSubmit
                        ? (testResult.passed ? 'All Hidden & Sample Tests Passed! Solved!' : 'Some Test Cases Failed')
                        : 'Sample Test Results'}
                    </span>
                    <span>{testResult.passed_count} / {testResult.total_count} Passed</span>
                  </div>

                  {testResult.error && (
                    <pre className="text-xs font-mono bg-white/80 p-2.5 rounded-lg border border-rose-200 text-rose-800 whitespace-pre-wrap">
                      {testResult.error}
                    </pre>
                  )}

                  {testResult.results?.map((r, rIdx) => (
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

                  {testResult.isSubmit && testResult.explanation && (
                    <div className="text-xs text-slate-700 bg-white/80 p-2.5 rounded-lg border border-slate-200">
                      <strong>Explanation:</strong> {testResult.explanation}
                    </div>
                  )}
                </div>
              )}
            </Card>
          ) : (
            <Card className="p-10 text-center text-secondary-text bg-white border border-slate-200 rounded-2xl">
              Select a coding problem to start practicing.
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default CodingPractice;
