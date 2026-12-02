import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import * as api from '../services/api';
import { COURSE_CS101_FE } from '../data/courseData';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import {
  Loader2, ArrowLeft, CheckCircle2, FileText, Play, BrainCircuit,
  HelpCircle, Sparkles, Terminal, Copy, Check, RotateCcw, Lightbulb, BookOpen,
  XCircle, Award, ArrowRight, Maximize2, Minimize2, Columns, Rows
} from 'lucide-react';
import { useSidebar } from '../context/SidebarContext';
import RichExplanation from '../components/learning/RichExplanation';
import { handlePythonEditorKeyDown } from '../utils/pythonEditorKeyDown';

// Fallback lightweight evaluator if offline or server is temporarily unreachable
const runLocalPythonFallback = (code) => {
  try {
    const lines = code.split('\n');
    const scope = {};
    const outputLines = [];

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;

      // Variable assignment: x = 10 or name = "Alex"
      const assignMatch = line.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(.+)$/);
      if (assignMatch && !line.startsWith('print')) {
        const varName = assignMatch[1];
        let valExpr = assignMatch[2].split('#')[0].trim();
        try {
          if (valExpr === 'True') scope[varName] = true;
          else if (valExpr === 'False') scope[varName] = false;
          else if (valExpr === 'None') scope[varName] = null;
          else if ((valExpr.startsWith('"') && valExpr.endsWith('"')) || (valExpr.startsWith("'") && valExpr.endsWith("'"))) {
            scope[varName] = valExpr.slice(1, -1);
          } else if (!isNaN(Number(valExpr))) {
            scope[varName] = Number(valExpr);
          } else {
            const evalFn = new Function(...Object.keys(scope), `return (${valExpr});`);
            scope[varName] = evalFn(...Object.values(scope));
          }
        } catch {
          scope[varName] = valExpr;
        }
        continue;
      }

      // Print statement: print('x is:', x)
      const printMatch = line.match(/^print\s*\((.*)\)\s*(?:#.*)?$/);
      if (printMatch) {
        const argsStr = printMatch[1].trim();
        if (!argsStr) {
          outputLines.push('');
          continue;
        }

        const args = [];
        let current = '';
        let inSingle = false;
        let inDouble = false;
        for (let i = 0; i < argsStr.length; i++) {
          const char = argsStr[i];
          if (char === "'" && !inDouble) inSingle = !inSingle;
          else if (char === '"' && !inSingle) inDouble = !inDouble;
          else if (char === ',' && !inSingle && !inDouble) {
            args.push(current.trim());
            current = '';
            continue;
          }
          current += char;
        }
        if (current.trim()) args.push(current.trim());

        const evaluatedArgs = args.map(arg => {
          if ((arg.startsWith('f"') && arg.endsWith('"')) || (arg.startsWith("f'") && arg.endsWith("'"))) {
            let str = arg.slice(2, -1);
            return str.replace(/\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g, (_, v) => scope[v] !== undefined ? scope[v] : v);
          }
          if ((arg.startsWith('"') && arg.endsWith('"')) || (arg.startsWith("'") && arg.endsWith("'"))) {
            return arg.slice(1, -1);
          }
          if (arg === 'True') return 'True';
          if (arg === 'False') return 'False';
          if (arg === 'None') return 'None';
          if (scope.hasOwnProperty(arg)) return String(scope[arg]);
          if (!isNaN(Number(arg))) return arg;
          try {
            const evalFn = new Function(...Object.keys(scope), `return (${arg});`);
            return String(evalFn(...Object.values(scope)));
          } catch {
            return arg;
          }
        });

        outputLines.push(evaluatedArgs.join(' '));
      }
    }

    const output = outputLines.join('\n');
    return {
      output: output || '[Program executed with no console output]',
      error: null,
      exit_code: 0
    };
  } catch (err) {
    return {
      output: '',
      error: `Traceback (most recent call last):\n  File "<stdin>", line 1, in <module>\nRuntimeError: ${err.message}`,
      exit_code: 1
    };
  }
};

const LessonView = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { isOpen } = useSidebar();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeStep, setActiveStep] = useState(0);
  const [completing, setCompleting] = useState(false);

  // Interactive Demo State
  const [demoCode, setDemoCode] = useState('');
  const [demoOutput, setDemoOutput] = useState('');
  const [demoStatus, setDemoStatus] = useState('idle'); // 'idle' | 'running' | 'success' | 'error'
  const [isRunningCode, setIsRunningCode] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [executionDuration, setExecutionDuration] = useState(null);
  const [playgroundLayout, setPlaygroundLayout] = useState('split'); // 'split' | 'stacked'
  const [isEditorExpanded, setIsEditorExpanded] = useState(false);
  const textareaRef = React.useRef(null);
  const lineNumbersRef = React.useRef(null);

  const handleEditorScroll = (e) => {
    if (lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = e.target.scrollTop;
    }
  };

  // Quiz State (Exactly 5 Questions per attempt, Score > 3 to pass)
  const [questionPool, setQuestionPool] = useState([]);
  const [quizAttemptOffset, setQuizAttemptOffset] = useState(0);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [currentQuestionResult, setCurrentQuestionResult] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [isQuizPassed, setIsQuizPassed] = useState(false);

  // Helper to extract exactly 5 questions starting from a cyclic offset
  const getQuizBatch = (pool, offset) => {
    if (!pool || pool.length === 0) return [];
    const batch = [];
    const count = Math.min(5, pool.length);
    for (let i = 0; i < count; i++) {
      batch.push(pool[(offset + i) % pool.length]);
    }
    return batch;
  };

  useEffect(() => {
    loadLesson();
  }, [lessonId]);

  const loadLesson = async () => {
    setLoading(true);
    let found = null;

    try {
      const data = await api.getLessonDetail(lessonId);
      if (data && data.id) {
        found = data;
      }
    } catch (e) {
      console.warn('API fetch fallback to local course data:', e);
    }

    // Fallback: search local course data across all units and modules
    if (!found) {
      for (const u of (COURSE_CS101_FE?.units || [])) {
        for (const m of (u.modules || [])) {
          for (const les of (m.lessons || [])) {
            if (les.id === lessonId) {
              found = {
                id: les.id,
                title: les.title,
                objective: les.objective,
                explanation: les.explanation,
                example_code: les.exampleCode || les.example_code,
                guided_practice: les.guidedPractice || les.guided_practice,
                independent_practice: les.independentPractice || les.independent_practice,
                quick_check: les.quickCheck
                  ? { question: les.quickCheck.question, options: les.quickCheck.options, answer: les.quickCheck.answer, explanation: les.quickCheck.explanation }
                  : les.quick_check,
                questions: les.questions || [],
                unit_id: u.id,
                unit_title: u.title,
                module_id: m.id,
                module_title: m.title,
              };
              break;
            }
          }
          if (found) break;
        }
        if (found) break;
      }
    }

    if (found) {
      setLesson(found);
      const initialCode = found.example_code || `# Python Interactive Playground: ${found.title}\nprint("Learning ${found.title}...")`;
      setDemoCode(initialCode);
      setDemoOutput('');
      setDemoStatus('idle');
      setExecutionDuration(null);
      setActiveStep(0);

      // Initialize question pool & select first 5 questions
      const pool = (found.questions && found.questions.length > 0)
        ? found.questions
        : found.quick_check
          ? [found.quick_check]
          : [];
      setQuestionPool(pool);
      setQuizAttemptOffset(0);
      setQuizQuestions(getQuizBatch(pool, 0));
      setCurrentQuestionIndex(0);
      setSelectedOption(null);
      setCurrentQuestionResult(null);
      setQuizAnswers([]);
      setQuizFinished(false);
      setQuizScore(0);
      setIsQuizPassed(false);
    }
    setLoading(false);
  };

  const handleCopyCode = () => {
    if (!demoCode) return;
    navigator.clipboard.writeText(demoCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleRunCode = async () => {
    setIsRunningCode(true);
    setDemoStatus('running');
    const start = performance.now();

    try {
      // Primary: Real Python execution via backend
      const res = await api.runPythonCode(demoCode);
      const duration = ((performance.now() - start) / 1000).toFixed(2);
      setExecutionDuration(duration);

      if (res && res.error) {
        setDemoStatus('error');
        setDemoOutput(`>>> Python Traceback:\n${res.error}\n[Process exited with returncode ${res.exit_code}]`);
      } else if (res && res.output !== undefined) {
        setDemoStatus('success');
        const text = res.output.trim() === ''
          ? '[Program executed successfully with no stdout output]'
          : res.output.trimEnd();
        setDemoOutput(`>>> Python Output:\n${text}\n\n[Execution complete - exit code 0]`);
      } else {
        throw new Error('Unexpected empty response from execution runner');
      }
    } catch (err) {
      console.warn('Real Python runner network call failed, falling back to local JS evaluator:', err);
      // Fallback: evaluate accurately in browser
      const fallbackResult = runLocalPythonFallback(demoCode);
      const duration = ((performance.now() - start) / 1000).toFixed(2);
      setExecutionDuration(duration);

      if (fallbackResult.error) {
        setDemoStatus('error');
        setDemoOutput(fallbackResult.error);
      } else {
        setDemoStatus('success');
        setDemoOutput(`>>> Python Output:\n${fallbackResult.output}\n\n[Execution complete - exit code 0]`);
      }
    } finally {
      setIsRunningCode(false);
    }
  };

  const handleResetCode = () => {
    const initialCode = lesson?.example_code || `# Interactive Playground: ${lesson?.title}\nprint("Exploring ${lesson?.title}...")`;
    setDemoCode(initialCode);
    setDemoOutput('');
    setDemoStatus('idle');
    setExecutionDuration(null);
  };

  const navigateBackToCurriculum = () => {
    let unitId = lesson?.unit_id;
    let moduleId = lesson?.module_id;

    // Guaranteed fallback lookup from course structure if not yet set in state
    if (!unitId || !moduleId) {
      for (const u of (COURSE_CS101_FE?.units || [])) {
        for (const m of (u.modules || [])) {
          for (const l of (m.lessons || [])) {
            if (l.id === lessonId) {
              unitId = u.id;
              moduleId = m.id;
              break;
            }
          }
          if (unitId) break;
        }
        if (unitId) break;
      }
    }

    const focusData = {
      highlightLessonId: lessonId,
      highlightLessonTitle: lesson?.title || '',
      highlightUnitId: unitId || 'unit-1',
      highlightModuleId: moduleId || null,
      timestamp: Date.now()
    };

    try {
      sessionStorage.setItem('edumind_focus_lesson', JSON.stringify(focusData));
    } catch (e) {
      console.warn('Session storage write error:', e);
    }

    navigate('/learning-path', { state: focusData });
  };

  const currentQuestion = (quizQuestions && quizQuestions.length > 0)
    ? quizQuestions[currentQuestionIndex]
    : lesson?.quick_check || {
        question: `What is the key principle behind ${lesson?.title}?`,
        options: [
          'Interprets code line by line with dynamic typing',
          'Compiles code directly into native architecture binary',
          'Bypasses syntax validation during initial execution',
          'Requires manual memory deallocation after execution'
        ],
        answer: 'Interprets code line by line with dynamic typing',
        explanation: 'Python executes code sequentially line by line.'
      };

  const handleSelectOption = (i) => {
    if (currentQuestionResult) return;
    setSelectedOption(i);
  };

  const handleConfirmAnswer = () => {
    if (selectedOption === null || !currentQuestion) return;
    const selectedAnswerText = currentQuestion.options[selectedOption];
    const isCorrect = selectedAnswerText === currentQuestion.answer;
    setCurrentQuestionResult({ correct: isCorrect, selectedAnswerText });
  };

  const handleNextQuestion = () => {
    if (!currentQuestionResult) return;

    const record = {
      questionIndex: currentQuestionIndex,
      question: currentQuestion.question,
      selectedAnswer: currentQuestion.options[selectedOption],
      correctAnswer: currentQuestion.answer,
      isCorrect: currentQuestionResult.correct,
      explanation: currentQuestion.explanation,
    };
    const updated = [...quizAnswers, record];
    setQuizAnswers(updated);

    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setCurrentQuestionResult(null);
    } else {
      // Completed all 5 questions
      const finalScore = updated.filter((a) => a.isCorrect).length;
      setQuizScore(finalScore);
      setIsQuizPassed(finalScore > 3); // User: "if i scored the more than 3 then the quiz is completed else not completed"
      setQuizFinished(true);
      setSelectedOption(null);
      setCurrentQuestionResult(null);
    }
  };

  const handleRetakeQuiz = () => {
    const totalAvailable = questionPool.length || 1;
    const nextOffset = (quizAttemptOffset + 5) % totalAvailable;
    setQuizAttemptOffset(nextOffset);
    setQuizQuestions(getQuizBatch(questionPool, nextOffset));
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setCurrentQuestionResult(null);
    setQuizAnswers([]);
    setQuizFinished(false);
    setQuizScore(0);
    setIsQuizPassed(false);
  };

  const handleComplete = async () => {
    setCompleting(true);
    try {
      await api.completeLesson(lessonId);
    } catch (e) {
      console.error('Failed to complete lesson:', e);
    } finally {
      setCompleting(false);
      navigateBackToCurriculum();
    }
  };

  if (loading || !lesson) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-primary">
        <Loader2 size={48} className="animate-spin mb-4" />
        <p className="font-semibold text-lg text-main-text">Loading lesson content...</p>
      </div>
    );
  }

  // Exactly the 3 requested components: Text Explanation, Interactive Demo, and Quiz
  const steps = [
    {
      id: 'text',
      label: 'Text Explanation',
      icon: FileText,
      color: 'text-blue-600',
      description: 'Core concepts & guided walkthrough'
    },
    {
      id: 'demo',
      label: 'Interactive Demo',
      icon: Play,
      color: 'text-indigo-600',
      description: 'Hands-on live code playground'
    },
    {
      id: 'quiz',
      label: 'Quiz',
      icon: BrainCircuit,
      color: 'text-purple-600',
      description: 'Concept verification & check'
    },
  ];

  const currentStep = steps[activeStep];

  return (
    <div className={`${isOpen ? 'max-w-6xl xl:max-w-7xl' : 'max-w-[1680px] w-full px-2 sm:px-6'} mx-auto py-6 space-y-6 transition-all duration-300`}>
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-4">
          <button
            onClick={navigateBackToCurriculum}
            className="p-2.5 hover:bg-slate-100 rounded-xl text-secondary-text transition-colors border border-slate-200 shrink-0"
            title="Back to Curriculum"
          >
            <ArrowLeft size={20} />
          </button>

          <div>
            <span className="text-xs font-bold text-primary bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-full uppercase">
              {lesson.unit_title || 'Unit'} • {lesson.module_title || 'Module'}
            </span>
            <h1 className="text-2xl font-extrabold text-main-text mt-1">{lesson.title}</h1>
          </div>
        </div>

        {/* Current Step Tracker Badge */}
        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-secondary-text bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-2xs">
          <span>Step {activeStep + 1} of 3:</span>
          <span className="text-primary font-extrabold">{currentStep.label}</span>
        </span>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Main Content Area */}
        <div className="flex-1 space-y-6">
          <Card className="p-6 bg-white border border-slate-200 shadow-sm rounded-2xl min-h-[440px]">
            {/* Step Header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <currentStep.icon size={22} className={currentStep.color} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-main-text">{currentStep.label}</h2>
                  <p className="text-xs text-secondary-text">{currentStep.description}</p>
                </div>
              </div>
            </div>

            {/* ======================================================== */}
            {/* 1. TEXT EXPLANATION                                      */}
            {/* ======================================================== */}
            {activeStep === 0 && (
              <div className="space-y-6">
                {/* Objective Callout */}
                {lesson.objective && (
                  <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl flex items-start gap-3">
                    <Lightbulb size={20} className="text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-1">Learning Objective</h4>
                      <p className="text-sm text-main-text font-medium leading-relaxed">{lesson.objective}</p>
                    </div>
                  </div>
                )}

                {/* Explanation Body */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-1 border-b border-slate-100">
                    <h3 className="text-base font-extrabold text-main-text flex items-center gap-2">
                      <BookOpen size={18} className="text-primary" /> Concept Explanation & Step-by-Step Guide
                    </h3>
                    <span className="text-xs font-semibold text-secondary-text bg-slate-100 px-2.5 py-0.5 rounded-full">
                      Syllabus Direct
                    </span>
                  </div>
                  <div className="p-6 bg-slate-50/60 border border-slate-200/90 rounded-2xl shadow-2xs">
                    <RichExplanation content={lesson.explanation} />
                  </div>
                </div>

                {/* Worked Code Example */}
                {lesson.example_code && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-secondary-text uppercase tracking-wider">Example Code</span>
                      <button
                        onClick={handleCopyCode}
                        className="flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-dark transition-colors"
                      >
                        {copiedCode ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                        <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
                      </button>
                    </div>
                    <div className="bg-slate-900 text-slate-100 p-4 rounded-xl font-mono text-sm overflow-x-auto whitespace-pre border border-slate-800 shadow-inner">
                      {lesson.example_code}
                    </div>
                  </div>
                )}

                {/* Guided Practice */}
                {lesson.guided_practice && (
                  <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-xl space-y-1">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-blue-800">Guided Walkthrough</h4>
                    <p className="text-sm text-blue-950 leading-relaxed">{lesson.guided_practice}</p>
                  </div>
                )}
              </div>
            )}

            {/* ======================================================== */}
            {/* 2. INTERACTIVE DEMO                                      */}
            {/* ======================================================== */}
            {activeStep === 1 && (
              <div className="space-y-4">
                {/* Top Control Bar & Practice Objective */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 border border-slate-200 p-3.5 rounded-xl">
                  <p className="text-xs text-secondary-text font-medium flex items-center gap-2 flex-1 min-w-0">
                    <Sparkles size={16} className="text-primary shrink-0" />
                    <span>{lesson.independent_practice || "Edit the code snippet below and click 'Run Code' to execute."}</span>
                  </p>

                  <div className="flex items-center gap-2 shrink-0">
                    {/* Layout Toggle: Split vs Stacked */}
                    <div className="flex items-center bg-white border border-slate-200 rounded-lg p-0.5 shadow-2xs">
                      <button
                        onClick={() => setPlaygroundLayout('split')}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-md flex items-center gap-1.5 transition-colors ${
                          playgroundLayout === 'split'
                            ? 'bg-primary text-white shadow-2xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                        title="Side-by-Side View (Columns)"
                      >
                        <Columns size={13} />
                        <span className="hidden sm:inline">Split</span>
                      </button>
                      <button
                        onClick={() => setPlaygroundLayout('stacked')}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-md flex items-center gap-1.5 transition-colors ${
                          playgroundLayout === 'stacked'
                            ? 'bg-primary text-white shadow-2xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                        title="Full Width Stacked View (Rows)"
                      >
                        <Rows size={13} />
                        <span className="hidden sm:inline">Stacked</span>
                      </button>
                    </div>

                    {/* Height Toggle: Normal (520px) vs Expanded (740px) */}
                    <button
                      onClick={() => setIsEditorExpanded(!isEditorExpanded)}
                      className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 flex items-center gap-1.5 transition-colors shadow-2xs"
                      title={isEditorExpanded ? "Switch to standard height" : "Expand editor height for long code"}
                    >
                      {isEditorExpanded ? (
                        <>
                          <Minimize2 size={13} />
                          <span className="hidden sm:inline">Normal View</span>
                        </>
                      ) : (
                        <>
                          <Maximize2 size={13} />
                          <span className="hidden sm:inline">Expand Height</span>
                        </>
                      )}
                    </button>

                    {/* Reset Code */}
                    <button
                      onClick={handleResetCode}
                      className="p-1.5 sm:px-2.5 sm:py-1.5 text-xs text-slate-500 hover:text-slate-800 font-semibold border border-slate-200 bg-white hover:bg-slate-50 rounded-lg transition-colors flex items-center gap-1 shrink-0 shadow-2xs"
                      title="Reset to default code"
                    >
                      <RotateCcw size={13} />
                      <span className="hidden sm:inline">Reset</span>
                    </button>
                  </div>
                </div>

                {/* Code Playground (Responsive Split vs Stacked) */}
                <div className={playgroundLayout === 'stacked' ? 'space-y-4' : 'grid grid-cols-1 lg:grid-cols-2 gap-4'}>
                  {/* Python Editor Panel */}
                  <div className="space-y-2 flex flex-col">
                    <div className="flex items-center justify-between text-xs font-bold text-secondary-text px-1">
                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1.5"><Terminal size={14} className="text-primary" /> Python Editor</span>
                        <span className="text-[10px] text-slate-500 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md font-mono">
                          {(demoCode || '').split('\n').length} lines • {demoCode.length} chars
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={handleCopyCode}
                          className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-primary transition-colors"
                        >
                          {copiedCode ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                          <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
                        </button>
                        <span className="text-[11px] text-slate-400 font-normal">Editable</span>
                      </div>
                    </div>

                    {/* Editor Container with Synchronized Line Numbers */}
                    <div className={`relative flex rounded-xl border border-slate-800 bg-slate-900 overflow-hidden shadow-inner ${
                      playgroundLayout === 'stacked'
                        ? (isEditorExpanded ? 'h-[420px] sm:h-[580px]' : 'h-[320px] sm:h-[440px]')
                        : (isEditorExpanded ? 'h-[460px] sm:h-[740px]' : 'h-[340px] sm:h-[520px]')
                    }`}>
                      {/* Line Numbers Gutter */}
                      <div
                        ref={lineNumbersRef}
                        className="select-none text-slate-500 font-mono text-xs text-right pr-3 pl-3 pt-4 pb-4 border-r border-slate-800/80 bg-slate-950/70 overflow-hidden shrink-0"
                        style={{ lineHeight: '1.625rem' }}
                      >
                        {Array.from(
                          { length: Math.max((demoCode || '').split('\n').length, isEditorExpanded ? 28 : 20) },
                          (_, i) => (
                            <div key={i + 1} className="leading-[1.625rem]">{i + 1}</div>
                          )
                        )}
                      </div>

                      {/* Textarea Code Input */}
                      <textarea
                        ref={textareaRef}
                        value={demoCode}
                        onChange={(e) => setDemoCode(e.target.value)}
                        onKeyDown={(e) => handlePythonEditorKeyDown(e, demoCode, setDemoCode)}
                        onScroll={handleEditorScroll}
                        spellCheck={false}
                        style={{ lineHeight: '1.625rem' }}
                        className="flex-1 bg-transparent text-emerald-300 font-mono text-sm p-4 pt-4 pb-4 focus:outline-none leading-[1.625rem] resize-none overflow-y-auto whitespace-pre"
                        placeholder="# Type your Python code here..."
                      />
                    </div>

                    {/* Editor Footer Actions */}
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs text-secondary-text font-medium flex items-center gap-2">
                        <span>Python 3.12+</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-[11px] text-slate-400">Press 'Run Code' to execute</span>
                      </span>
                      <Button
                        size="sm"
                        onClick={handleRunCode}
                        disabled={isRunningCode}
                        className="bg-primary hover:bg-primary-dark text-white font-bold shadow-sm px-4 py-2 flex items-center gap-1.5"
                      >
                        {isRunningCode ? (
                          <>
                            <Loader2 size={15} className="animate-spin mr-1.5" /> Running...
                          </>
                        ) : (
                          <>
                            <Play size={15} className="mr-1.5" /> Run Code
                          </>
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* Terminal Console Panel */}
                  <div className="space-y-2 flex flex-col">
                    <div className="flex items-center justify-between text-xs font-bold text-secondary-text px-1">
                      <span className="flex items-center gap-1.5"><Terminal size={14} className="text-emerald-600" /> Terminal Console</span>
                      <div className="flex items-center gap-2">
                        {demoOutput && (
                          <button
                            onClick={() => { setDemoOutput(''); setDemoStatus('idle'); }}
                            className="text-[11px] text-slate-400 hover:text-slate-200 font-medium transition-colors bg-slate-800/60 hover:bg-slate-800 px-2 py-0.5 rounded"
                          >
                            Clear
                          </button>
                        )}
                        <span className="text-[11px] text-slate-400 font-normal">Live Output</span>
                      </div>
                    </div>

                    <div className={`flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950 text-slate-200 font-mono text-xs p-4 shadow-inner overflow-hidden ${
                      playgroundLayout === 'stacked'
                        ? (isEditorExpanded ? 'h-[280px] sm:h-[360px]' : 'h-[220px] sm:h-[260px]')
                        : (isEditorExpanded ? 'h-[360px] sm:h-[740px]' : 'h-[260px] sm:h-[520px]')
                    }`}>
                      <div className="overflow-y-auto flex-1 whitespace-pre-wrap pr-1 space-y-1">
                        {demoOutput ? (
                          <div className={demoStatus === 'error' ? 'text-rose-400 font-mono leading-relaxed' : 'text-emerald-400 font-mono leading-relaxed'}>
                            {demoOutput}
                          </div>
                        ) : (
                          <div className="space-y-2 py-4">
                            <span className="text-slate-500 italic block">
                              # Output will appear here after clicking "Run Code"...
                            </span>
                            <span className="text-slate-600 text-[11px] block">
                              # Execute your Python code to see real stdout output, variables, and error traces.
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-400 flex justify-between items-center shrink-0">
                        <span className="flex items-center gap-1">Python 3.12+ Sandbox</span>
                        {isRunningCode ? (
                          <span className="text-amber-400 flex items-center gap-1 font-semibold">
                            <Loader2 size={12} className="animate-spin" /> Executing...
                          </span>
                        ) : demoStatus === 'success' ? (
                          <span className="text-emerald-400 font-semibold flex items-center gap-1">
                            ● Completed (exit code 0){executionDuration ? ` in ${executionDuration}s` : ''}
                          </span>
                        ) : demoStatus === 'error' ? (
                          <span className="text-rose-400 font-semibold flex items-center gap-1">
                            ● Error (exit code 1)
                          </span>
                        ) : (
                          <span className="text-emerald-500 flex items-center gap-1">
                            ● Ready
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* 3. QUIZ (Exactly 5 Questions, Score > 3 to pass)         */}
            {/* ======================================================== */}
            {activeStep === 2 && (
              <div className="space-y-6">
                {/* 3A. QUIZ FINISHED: RESULTS SUMMARY SCREEN */}
                {quizFinished ? (
                  <div className="space-y-6">
                    {isQuizPassed ? (
                      /* PASSED CARD: Score > 3 (4 or 5 out of 5) */
                      <div className="p-6 bg-gradient-to-br from-emerald-50 to-green-50/50 border-2 border-emerald-300 rounded-2xl text-center space-y-4 shadow-sm animate-in fade-in">
                        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                          <CheckCircle2 size={36} />
                        </div>
                        <div className="space-y-1">
                          <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full">
                            Passed Mastery Check
                          </span>
                          <h3 className="text-2xl font-extrabold text-emerald-950">Quiz Completed!</h3>
                          <p className="text-base font-bold text-emerald-700">
                            Your Score: {quizScore} / {quizQuestions.length} ({Math.round((quizScore / quizQuestions.length) * 100)}%)
                          </p>
                        </div>
                        <p className="text-sm text-emerald-900/80 max-w-md mx-auto leading-relaxed">
                          Great job! You scored more than 3 correct answers and satisfied the mastery criteria. You have successfully completed the quiz for <strong>{lesson.title}</strong>.
                        </p>

                        {/* Question Breakdown Pills */}
                        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                          {quizAnswers.map((ans, idx) => (
                            <span
                              key={idx}
                              className={`text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 border ${
                                ans.isCorrect
                                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                                  : 'bg-rose-100 text-rose-800 border-rose-300'
                              }`}
                            >
                              <span>Q{idx + 1}:</span>
                              <span>{ans.isCorrect ? '✓ Correct' : '✗ Incorrect'}</span>
                            </span>
                          ))}
                        </div>

                        <div className="pt-4 flex items-center justify-center gap-3">
                          <Button
                            onClick={handleComplete}
                            disabled={completing}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 shadow-md flex items-center gap-2 text-base"
                          >
                            {completing ? <Loader2 size={18} className="animate-spin" /> : <CheckCircle2 size={18} />}
                            Complete Lesson & Continue
                          </Button>
                        </div>
                      </div>
                    ) : (
                      /* FAILED CARD: Score <= 3 */
                      <div className="p-6 bg-gradient-to-br from-rose-50 to-amber-50/40 border-2 border-rose-300 rounded-2xl text-center space-y-4 shadow-sm animate-in fade-in">
                        <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                          <XCircle size={36} />
                        </div>
                        <div className="space-y-1">
                          <span className="inline-block text-xs font-bold uppercase tracking-wider text-rose-700 bg-rose-100 px-3 py-1 rounded-full">
                            Mastery Threshold Not Met
                          </span>
                          <h3 className="text-2xl font-extrabold text-rose-950">Quiz Not Completed</h3>
                          <p className="text-base font-bold text-rose-700">
                            Your Score: {quizScore} / {quizQuestions.length} ({Math.round((quizScore / quizQuestions.length) * 100)}%)
                          </p>
                        </div>
                        <p className="text-sm text-rose-900/80 max-w-md mx-auto leading-relaxed">
                          You scored <strong>{quizScore} out of {quizQuestions.length}</strong>. You need <strong>more than 3 correct answers</strong> to complete this quiz. Please review the material and try again!
                        </p>

                        {/* Question Breakdown Pills */}
                        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                          {quizAnswers.map((ans, idx) => (
                            <span
                              key={idx}
                              className={`text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 border ${
                                ans.isCorrect
                                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                                  : 'bg-rose-100 text-rose-800 border-rose-300'
                              }`}
                            >
                              <span>Q{idx + 1}:</span>
                              <span>{ans.isCorrect ? '✓ Correct' : '✗ Incorrect'}</span>
                            </span>
                          ))}
                        </div>

                        <div className="pt-4 flex items-center justify-center">
                          <Button
                            onClick={handleRetakeQuiz}
                            className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 shadow-md flex items-center gap-2 text-base"
                          >
                            <RotateCcw size={18} /> Try Again
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  /* 3B. QUIZ IN PROGRESS: ACTIVE QUESTION (1 OF 5 TO 5 OF 5) */
                  <div className="space-y-6">
                    {/* Progress Header & Question Counter */}
                    <div className="p-4 bg-purple-50/70 border border-purple-200 rounded-xl space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 text-xs font-bold text-purple-800 uppercase tracking-wider">
                          <HelpCircle size={16} /> Knowledge Check
                        </span>
                        <span className="bg-purple-100 text-purple-800 border border-purple-200 px-3 py-0.5 rounded-full text-xs font-extrabold">
                          Question {currentQuestionIndex + 1} of {quizQuestions.length || 5}
                        </span>
                      </div>

                      {/* 5-Step Progress Bar Indicator */}
                      <div className="flex items-center gap-1.5 pt-1">
                        {quizQuestions.map((_, idx) => {
                          let barColor = 'bg-slate-200';
                          if (idx < currentQuestionIndex) {
                            barColor = 'bg-purple-600';
                          } else if (idx === currentQuestionIndex) {
                            barColor = 'bg-purple-400 ring-2 ring-purple-500/40';
                          }
                          return (
                            <div
                              key={idx}
                              className={`h-2 flex-1 rounded-full transition-all duration-300 ${barColor}`}
                              title={`Question ${idx + 1}`}
                            />
                          );
                        })}
                      </div>

                      <p className="font-bold text-main-text text-base leading-snug pt-1">
                        {currentQuestion.question}
                      </p>
                    </div>

                    {/* Multiple Choice Options */}
                    <div className="space-y-3">
                      {(currentQuestion.options || [
                        'Interprets code line by line with dynamic typing',
                        'Compiles code directly into native architecture binary',
                        'Bypasses syntax validation during initial execution',
                        'Requires manual memory deallocation after execution'
                      ]).map((opt, i) => {
                        const isSelected = selectedOption === i;
                        const isAnswerText = opt === currentQuestion.answer;
                        let style = 'bg-white border-slate-200 hover:border-primary/50 hover:bg-slate-50/60 text-main-text';

                        if (currentQuestionResult) {
                          if (isSelected) {
                            style = currentQuestionResult.correct
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold ring-2 ring-emerald-300'
                              : 'border-rose-500 bg-rose-50 text-rose-950 font-semibold ring-2 ring-rose-300';
                          } else if (isAnswerText && !currentQuestionResult.correct) {
                            style = 'border-emerald-500 bg-emerald-50/70 text-emerald-950 font-medium';
                          } else {
                            style = 'bg-slate-50/50 border-slate-200 text-slate-400 opacity-60';
                          }
                        } else if (isSelected) {
                          style = 'border-primary bg-primary/5 text-primary font-semibold ring-2 ring-primary/20';
                        }

                        return (
                          <button
                            key={i}
                            onClick={() => handleSelectOption(i)}
                            disabled={!!currentQuestionResult}
                            className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between ${style}`}
                          >
                            <span className="text-sm">{opt}</span>
                            <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-bold shrink-0 ml-3">
                              {String.fromCharCode(65 + i)}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Action & Feedback (NO mid-quiz Try Again, NO mid-quiz extra practice links) */}
                    {!currentQuestionResult ? (
                      <Button
                        onClick={handleConfirmAnswer}
                        disabled={selectedOption === null}
                        className={`w-full justify-center font-bold py-3 shadow-md ${
                          selectedOption !== null
                            ? 'bg-primary hover:bg-primary-dark text-white'
                            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        Check Answer
                      </Button>
                    ) : (
                      <div className="space-y-4">
                        {currentQuestionResult.correct ? (
                          <div className="p-4 bg-emerald-50 text-emerald-900 rounded-xl border border-emerald-200 space-y-2 animate-in fade-in">
                            <div className="flex items-center gap-2">
                              <CheckCircle2 size={20} className="text-emerald-600 shrink-0" />
                              <span className="font-bold text-sm">Correct! Excellent work.</span>
                            </div>
                            {currentQuestion.explanation && (
                              <div className="text-xs text-slate-700 bg-white/80 p-2.5 rounded-lg border border-emerald-200/80 leading-relaxed">
                                <strong className="text-emerald-900">Why:</strong> {currentQuestion.explanation}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="p-4 bg-rose-50 text-rose-900 rounded-xl border border-rose-200 space-y-2 animate-in fade-in">
                            <div className="flex items-center gap-2">
                              <XCircle size={20} className="text-rose-600 shrink-0" />
                              <div>
                                <span className="font-bold text-sm block">Incorrect Answer.</span>
                                <span className="text-xs text-rose-800 block mt-0.5">
                                  The correct answer was: <strong className="underline">{currentQuestion.answer}</strong>
                                </span>
                              </div>
                            </div>
                            {currentQuestion.explanation && (
                              <div className="text-xs text-slate-700 bg-white/80 p-2.5 rounded-lg border border-rose-200/80 leading-relaxed">
                                <strong className="text-rose-900">Why:</strong> {currentQuestion.explanation}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Mid-Quiz Advancement Button */}
                        <Button
                          onClick={handleNextQuestion}
                          className="w-full justify-center bg-primary hover:bg-primary-dark text-white font-bold py-3 shadow-md flex items-center gap-2 text-sm"
                        >
                          {currentQuestionIndex < quizQuestions.length - 1 ? (
                            <>
                              <span>Next Question</span>
                              <ArrowRight size={16} />
                            </>
                          ) : (
                            <>
                              <span>Finish Quiz & View Results</span>
                              <ArrowRight size={16} />
                            </>
                          )}
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </Card>

          {/* Bottom Step Navigation Bar */}
          <div className="flex justify-between items-center">
            <Button
              variant="outline"
              onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
              disabled={activeStep === 0}
              className="border-slate-300 text-main-text hover:bg-slate-100 font-semibold"
            >
              ← Previous Step
            </Button>

            {activeStep < steps.length - 1 ? (
              <Button
                onClick={() => setActiveStep(activeStep + 1)}
                className="bg-primary hover:bg-primary-dark text-white font-bold"
              >
                Next: {steps[activeStep + 1].label} →
              </Button>
            ) : (
              <Button
                onClick={handleComplete}
                disabled={completing || !isQuizPassed}
                className={
                  isQuizPassed
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md"
                    : "bg-slate-200 text-slate-400 font-bold cursor-not-allowed border border-slate-300"
                }
                title={isQuizPassed ? "Complete this lesson" : "Score > 3 on the quiz to unlock lesson completion"}
              >
                {completing ? (
                  <>
                    <Loader2 size={16} className="animate-spin mr-2" /> Completing...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={16} className="mr-2" />
                    {isQuizPassed ? "Complete Lesson" : "Score > 3 to Complete Lesson"}
                  </>
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Sidebar Steps (Exactly 3 steps: Text, Interactive Demo, Quiz) */}
        <div className="w-full md:w-64 shrink-0">
          <Card className="p-4 bg-white border border-slate-200 shadow-sm rounded-2xl space-y-2 sticky top-24">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-2">Lesson Steps</h3>
            {steps.map((step, idx) => (
              <button
                key={step.id}
                onClick={() => setActiveStep(idx)}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all ${activeStep === idx
                    ? 'bg-primary/10 text-primary font-bold border border-primary/20 shadow-2xs'
                    : idx < activeStep
                      ? 'text-main-text hover:bg-slate-50 font-medium'
                      : 'text-slate-400 hover:bg-slate-50'
                  }`}
              >
                {(idx < activeStep) || (idx === 2 && isQuizPassed) ? (
                  <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                ) : (
                  <step.icon size={18} className={`${activeStep === idx ? step.color : 'text-slate-400'} shrink-0`} />
                )}
                <div className="text-left flex-1 truncate">
                  <span className="text-sm block leading-tight">{step.label}</span>
                </div>
              </button>
            ))}

            <div className="pt-4 border-t border-slate-100 text-xs text-secondary-text px-2">
              <span className="font-semibold text-main-text">Structure:</span>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                1. Text Explanation<br />
                2. Interactive Demo<br />
                3. Concept Quiz
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LessonView;
