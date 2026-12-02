import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import {
  BrainCircuit, Sparkles, Target, Route, ArrowRight, ShieldCheck,
  Zap, CheckCircle2, Code2, Shield, BookOpen, Terminal, Award, MessageSquare, Clock, Play
} from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const platformModules = [
    {
      title: 'Structured CS101 Curriculum',
      description: '6 Units and 23 Modules covering Fundamentals, Strings, Loops, Data Structures, Functions, OOP, Exceptions & Dates.',
      icon: BookOpen,
      color: 'bg-indigo-100 text-indigo-600',
      cta: 'Open Learning Path',
      path: '/learning-path',
    },
    {
      title: 'Coding Practice Arena',
      description: 'Hands-on Python coding challenges across all 23 topics without topic hints — write code and run real test cases.',
      icon: Code2,
      color: 'bg-emerald-100 text-emerald-600',
      cta: 'Start Coding Practice',
      path: '/coding-practice',
    },
    {
      title: 'Online Examination Portal',
      description: '32 assessments including Module Quizzes, Unit Exams with live Python coding, Mid-Term, Pre-Final, and Final Exam.',
      icon: Shield,
      color: 'bg-amber-100 text-amber-700',
      cta: 'Open Exam Portal',
      path: '/exams',
    },
    {
      title: 'AI Tutor & Academic Record',
      description: 'Real-time AI tutoring with misconception detection plus an official transcript tracking mastery and exam scores.',
      icon: Award,
      color: 'bg-purple-100 text-purple-600',
      cta: 'View Academic Record',
      path: '/academic-record',
    },
  ];

  const capabilities = [
    {
      title: 'Live Python 3 Code Playground',
      description: 'Write and execute real Python code with auto-indentation, synchronized line numbers, split/stacked views, and instant console output.',
      icon: Terminal,
      color: 'bg-primary/10 text-primary',
    },
    {
      title: 'Automated Code & Exam Grading',
      description: 'Test your functions against sample cases in real time and get graded automatically on hidden test suites during exams.',
      icon: ShieldCheck,
      color: 'bg-emerald-100 text-emerald-600',
    },
    {
      title: 'AI-Powered Personalization',
      description: 'Adapts explanations and recommendations to your pace, accuracy, and weak topics in real time.',
      icon: BrainCircuit,
      color: 'bg-purple-100 text-purple-600',
    },
    {
      title: 'Misconception Detection',
      description: 'Distinguishes between syntax typos and conceptual gaps to target the exact blockers holding you back.',
      icon: Zap,
      color: 'bg-amber-100 text-amber-600',
    },
    {
      title: 'Adaptive Difficulty & Quizzes',
      description: '5-question concept checks per lesson with fresh question sets on retakes and progressive mastery tracking.',
      icon: Target,
      color: 'bg-rose-100 text-rose-600',
    },
    {
      title: 'Personalized Learning Paths',
      description: 'Dynamic unit and module progression that unlocks assessments and tracks completion across the entire course.',
      icon: Route,
      color: 'bg-blue-100 text-blue-600',
    },
  ];

  return (
    <div className="min-h-screen bg-background scroll-smooth overflow-x-hidden">
      {/* Navigation Header */}
      <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-primary font-bold text-lg sm:text-2xl cursor-pointer shrink-0" onClick={() => navigate('/')}>
            <BrainCircuit size={24} className="text-primary sm:w-7 sm:h-7" />
            <span>EduMind AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-secondary-text">
            <a href="#modules" className="hover:text-primary transition-colors">Platform</a>
            <a href="#coding-practice" className="hover:text-primary transition-colors">Coding Practice</a>
            <a href="#exam-portal" className="hover:text-primary transition-colors">Exam Portal</a>
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">How It Works</a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {!isAuthenticated ? (
              <>
                <Button size="sm" variant="outline" onClick={() => navigate('/login')} className="sm:px-4 sm:py-2">Sign In</Button>
                <Button size="sm" onClick={() => navigate('/signup')} className="sm:px-4 sm:py-2">Get Started</Button>
              </>
            ) : (
              <Button size="sm" onClick={() => navigate('/dashboard')} className="sm:px-4 sm:py-2">Dashboard</Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-28 sm:pt-36 pb-12 sm:pb-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-semibold mb-5 sm:mb-6">
            <Sparkles size={15} />
            <span>Learning that adapts to you.</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold text-main-text leading-tight mb-5 sm:mb-6 tracking-tight">
            EduMind AI — <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-600 to-indigo-600">Personalized Learning Engine</span>
          </h1>

          <p className="text-base sm:text-xl text-secondary-text mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed font-normal">
            An AI-powered Python learning platform with interactive lessons, a live code playground, hands-on coding challenges, and a complete online examination system.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" onClick={() => navigate('/dashboard')} className="text-lg px-8 py-4 shadow-xl shadow-primary/25">
              Start Learning <ArrowRight size={20} className="ml-2" />
            </Button>
            <Button size="lg" variant="secondary" onClick={() => navigate('/coding-practice')} className="text-lg px-8 py-4 border-2">
              <Code2 size={18} className="mr-2 text-primary" /> Try Coding Practice
            </Button>
            <Button size="lg" variant="secondary" onClick={() => navigate('/demo')} className="text-lg px-8 py-4 border-2">
              <Sparkles size={18} className="mr-2 text-purple-600" /> See How It Works
            </Button>
          </div>

          {/* Live Platform Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14 max-w-3xl mx-auto">
            {[
              { value: '6 Units', label: '23 Structured Modules' },
              { value: '103', label: 'Coding Challenges' },
              { value: '32', label: 'Quizzes & Exams' },
              { value: 'Python 3', label: 'Live Code Sandbox' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-2xs">
                <div className="text-2xl font-extrabold text-primary">{stat.value}</div>
                <div className="text-xs font-semibold text-secondary-text mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Platform Modules */}
      <section id="modules" className="py-16 px-6 bg-slate-50/70 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-main-text mb-3">Everything You Need to Master Python</h2>
            <p className="text-secondary-text max-w-xl mx-auto">
              Jump directly into any part of the CS101 learning ecosystem.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {platformModules.map((mod) => (
              <Card
                key={mod.title}
                onClick={() => navigate(mod.path)}
                className="p-6 bg-white border border-slate-200 rounded-2xl hover:-translate-y-1 hover:border-primary/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${mod.color}`}>
                    <mod.icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-main-text">{mod.title}</h3>
                  <p className="text-xs text-secondary-text leading-relaxed">{mod.description}</p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-primary">
                  <span>{mod.cta}</span>
                  <ArrowRight size={15} />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Coding Practice Preview Section */}
      <section id="coding-practice" className="py-20 px-6 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
              <Code2 size={14} /> CODING PRACTICE ARENA
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-main-text leading-tight">
              Real Python Coding Challenges — Zero Topic Spoilers
            </h2>
            <p className="text-secondary-text text-base leading-relaxed">
              Practice solving problems across all 23 CS101 modules without topic hints. Write real Python in an auto-indenting editor, test against sample cases, and submit for full hidden test-suite grading.
            </p>
            <ul className="space-y-3 text-sm text-main-text font-medium">
              <li className="flex items-center gap-2.5"><CheckCircle2 size={18} className="text-emerald-500 shrink-0" /> 3–5 coding problems per curriculum topic (103 total)</li>
              <li className="flex items-center gap-2.5"><CheckCircle2 size={18} className="text-emerald-500 shrink-0" /> Smart Python auto-indentation & Tab/Shift+Tab support</li>
              <li className="flex items-center gap-2.5"><CheckCircle2 size={18} className="text-emerald-500 shrink-0" /> Instant Sample Test & Hidden Suite verification</li>
            </ul>
            <div className="pt-2">
              <Button size="lg" onClick={() => navigate('/coding-practice')} className="font-bold shadow-lg shadow-primary/20">
                Launch Coding Practice <ArrowRight size={18} className="ml-2" />
              </Button>
            </div>
          </div>

          {/* Visual Mockup of Coding Practice UI */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold bg-primary/10 text-primary px-2.5 py-1 rounded-lg">Problem 14</span>
                <span className="text-[11px] font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">MEDIUM</span>
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                Solved: 18 / 103
              </span>
            </div>

            <div className="text-xs sm:text-sm text-main-text font-medium leading-relaxed">
              Write a function <code className="bg-slate-200/70 px-1.5 py-0.5 rounded font-mono text-xs">unique_sorted(nums)</code> that removes duplicates from <code className="bg-slate-200/70 px-1.5 py-0.5 rounded font-mono text-xs">nums</code> and returns a sorted list.
            </div>

            <div className="bg-slate-900 rounded-xl border border-slate-800 p-4 font-mono text-xs text-emerald-300 space-y-1 shadow-inner">
              <div className="text-slate-500 flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
                <span className="flex items-center gap-1.5"><Terminal size={12} /> Python 3 Editor</span>
                <span>Auto-Indent Ready</span>
              </div>
              <div><span className="text-slate-600 select-none mr-3">1</span><span className="text-purple-400">def</span> <span className="text-blue-300">unique_sorted</span>(nums):</div>
              <div><span className="text-slate-600 select-none mr-3">2</span>    <span className="text-purple-400">return</span> <span className="text-amber-300">sorted</span>(<span className="text-amber-300">set</span>(nums))</div>
              <div><span className="text-slate-600 select-none mr-3">3</span></div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-900">
                <span className="flex items-center gap-1.5"><CheckCircle2 size={15} className="text-emerald-600" /> All Test Cases Passed</span>
                <span>2 / 2 Passed</span>
              </div>
              <div className="text-[11px] font-mono bg-white/90 p-2 rounded border border-emerald-200 flex justify-between text-slate-700">
                <span>unique_sorted([4, 2, 4, 1]) → [1, 2, 4]</span>
                <span className="text-emerald-600 font-bold">✓ PASS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exam Portal Preview Section */}
      <section id="exam-portal" className="py-20 px-6 bg-slate-50/70 border-t border-gray-100">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Visual Mockup of Exam Portal & Live Exam */}
          <div className="order-2 lg:order-1 bg-white border border-slate-200 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Shield size={18} className="text-primary" />
                <span className="text-sm font-extrabold text-main-text">Online Examination Portal</span>
              </div>
              <span className="text-xs font-mono font-bold bg-slate-100 text-main-text px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                <Clock size={13} className="text-primary" /> 28:45
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/40 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold font-mono bg-blue-100 text-blue-700 px-2 py-0.5 rounded">MODULE QUIZ</span>
                  <p className="text-xs font-bold text-main-text mt-1">Module 1.3 Quiz: Calculations & Operators</p>
                </div>
                <span className="text-sm font-extrabold text-emerald-600">90% ✓</span>
              </div>

              <div className="p-3.5 rounded-xl border-2 border-primary/40 bg-primary/5 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold font-mono bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded">UNIT EXAM</span>
                    <span className="text-[10px] font-bold bg-indigo-600 text-white px-2 py-0.5 rounded">15 MCQs + 4 Coding</span>
                  </div>
                  <p className="text-xs font-bold text-main-text mt-1">Unit 1 Exam: Python Fundamentals & Core Data Types</p>
                </div>
                <span className="text-xs font-bold text-primary flex items-center gap-1 shrink-0"><Play size={12} /> Start</span>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold font-mono bg-amber-100 text-amber-800 px-2 py-0.5 rounded">MID-TERM EXAM</span>
                  <p className="text-xs font-bold text-main-text mt-1">Mid-Term Examination (20 MCQs + 5 Coding Problems)</p>
                </div>
                <span className="text-xs font-bold text-slate-500">45 min</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-secondary-text">
              <span>Question Palette • Auto-Save • Instant Review</span>
              <span className="font-bold text-primary">32 Total Assessments</span>
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold">
              <Shield size={14} /> EXAMINATION PORTAL
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-main-text leading-tight">
              Timed Exams with MCQs & Live Python Coding
            </h2>
            <p className="text-secondary-text text-base leading-relaxed">
              From quick 5-question Module Quizzes to Unit Exams, Mid-Term, Pre-Final, and Final Examinations — complete with a live countdown timer, question palette, and question-by-question review.
            </p>
            <ul className="space-y-3 text-sm text-main-text font-medium">
              <li className="flex items-center gap-2.5"><CheckCircle2 size={18} className="text-indigo-600 shrink-0" /> 23 Module Quizzes + 6 Unit Exams (up to 5 attempts)</li>
              <li className="flex items-center gap-2.5"><CheckCircle2 size={18} className="text-indigo-600 shrink-0" /> Unit, Mid-Term, Pre-Final & Final exams include live Python coding</li>
              <li className="flex items-center gap-2.5"><CheckCircle2 size={18} className="text-indigo-600 shrink-0" /> Official Academic Transcript updates automatically on pass</li>
            </ul>
            <div className="pt-2">
              <Button size="lg" onClick={() => navigate('/exams')} className="font-bold shadow-lg shadow-primary/20">
                Open Exam Portal <ArrowRight size={18} className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid: Core Platform Capabilities */}
      <section id="features" className="py-20 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-main-text mb-4">Core Platform Capabilities</h2>
            <p className="text-secondary-text max-w-xl mx-auto">Built for deep understanding, real coding fluency, and adaptive mastery.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {capabilities.map((cap) => (
              <Card key={cap.title} className="hover:-translate-y-1 transition-all duration-300 border-gray-100 bg-background/50">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${cap.color}`}>
                  <cap.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">{cap.title}</h3>
                <p className="text-secondary-text text-sm leading-relaxed">{cap.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Explanation: Traditional vs. EduMind AI */}
      <section id="how-it-works" className="py-20 bg-background border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-main-text mb-3">Why Traditional Learning Fails</h2>
            <p className="text-secondary-text max-w-xl mx-auto">
              Same questions for every student lead to frustration or boredom. EduMind AI diagnoses individual misconceptions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Traditional Learning Card */}
            <Card className="bg-white border-gray-200 p-8 space-y-6 shadow-sm">
              <div className="flex items-center gap-3 text-gray-500 font-bold text-lg border-b border-gray-200 pb-3">
                <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center text-sm font-bold">1</div>
                <span>Traditional One-Size-Fits-All</span>
              </div>

              <div className="space-y-4 font-mono text-sm">
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-center font-semibold text-gray-700">Same Content</div>
                <div className="text-center text-gray-400">↓</div>
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-center font-semibold text-gray-700">Same Test Questions</div>
                <div className="text-center text-gray-400">↓</div>
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-center font-semibold text-gray-700">Same Fixed Curriculum</div>
              </div>
            </Card>

            {/* EduMind AI Card */}
            <Card className="bg-gradient-to-br from-primary/5 via-purple-500/5 to-indigo-500/5 border-2 border-primary/30 p-8 space-y-6 shadow-lg">
              <div className="flex items-center gap-3 text-primary font-bold text-lg border-b border-primary/20 pb-3">
                <BrainCircuit size={24} />
                <span>EduMind AI Personalized Engine</span>
              </div>

              <div className="space-y-3 font-medium text-sm">
                <div className="p-3 bg-white rounded-xl border border-primary/20 text-main-text font-semibold flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-primary shrink-0" /> Student Performance & Live Code Context
                </div>
                <div className="text-center text-primary/60 font-bold">↓</div>
                <div className="p-3 bg-white rounded-xl border border-purple-200 text-purple-900 font-semibold flex items-center gap-2">
                  <Sparkles size={18} className="text-purple-600 shrink-0" /> Real-time Misconception Detection
                </div>
                <div className="text-center text-primary/60 font-bold">↓</div>
                <div className="p-3 bg-primary text-white rounded-xl font-bold flex items-center gap-2 shadow-md">
                  <Route size={18} className="shrink-0" /> Adaptive Learning Path, Coding Practice & Exams
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 px-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-extrabold">Ready to Start Python CS101?</h2>
          <p className="text-slate-300 max-w-xl mx-auto text-sm md:text-base">
            Open your live dashboard, practice Python coding problems, or test your skills in the Examination Portal.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Button size="lg" onClick={() => navigate('/dashboard')} className="bg-primary hover:bg-primary-dark font-bold px-8">
              Open Dashboard <ArrowRight size={18} className="ml-2" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/ai-tutor')} className="bg-white/10 hover:bg-white/20 text-white border-white/20 font-bold px-6">
              <MessageSquare size={18} className="mr-2" /> Ask AI Tutor
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-sm text-secondary-text border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold text-main-text">
            <BrainCircuit size={20} className="text-primary" />
            <span>EduMind AI — Learning that adapts to you.</span>
          </div>
          <div className="flex items-center gap-6 text-xs font-semibold">
            <button onClick={() => navigate('/dashboard')} className="hover:text-primary cursor-pointer">Dashboard</button>
            <button onClick={() => navigate('/learning-path')} className="hover:text-primary cursor-pointer">Learning Path</button>
            <button onClick={() => navigate('/coding-practice')} className="hover:text-primary cursor-pointer">Coding Practice</button>
            <button onClick={() => navigate('/exams')} className="hover:text-primary cursor-pointer">Exam Portal</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
