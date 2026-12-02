import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import { compareStudents } from '../services/api';
import { BrainCircuit, Sparkles, ArrowRight, CheckCircle2, AlertTriangle, BookOpen, Target, Loader2, PlayCircle, HelpCircle } from 'lucide-react';

const PersonalizationDemo = () => {
  const navigate = useNavigate();
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const demoPayload = {
    question: "What will this Python code output?\n\nfor i in range(3):\n    total = 0\n    total += i\nprint(total)",
    correct_answer: "2",
    student_a: {
      answer: "3",
      history: "Low accuracy in Python Loops (35%). Frequently misinterprets variable state reset inside loop bodies.",
      weak_topics: ["Loops", "Variable Scope"]
    },
    student_b: {
      answer: "3",
      history: "High accuracy in Python Loops (82%). Made a minor off-by-one or trace distraction error.",
      weak_topics: ["Functions"]
    }
  };

  const handleRunDemo = async () => {
    setAnalyzing(true);
    setResult(null);

    // Simulate animated processing delay for presentation impact
    await new Promise(r => setTimeout(r, 1200));

    try {
      const res = await compareStudents(demoPayload);
      setResult(res);
    } catch (e) {
      console.warn("Using fallback demo analysis", e);
      setResult({
        student_a: {
          misconception: "CONCEPTUAL_GAP",
          explanation: "Alex is resetting total = 0 inside the loop body on every iteration. Because Alex struggles with loop scoping, they didn't notice total is re-initialized on each step, resulting in total holding only the final iteration value (2) rather than 3.",
          recommendation: "RETEACH_CONCEPT: Review how a loop executes step by step."
        },
        student_b: {
          misconception: "SYNTAX_CONFUSION / CARELESS_ERROR",
          explanation: "Sam understands loop execution and scope well (82% mastery). Sam correctly tracked the loop logic but made a quick addition calculation error at the final step (1+2=3 instead of range 0,1,2).",
          recommendation: "REINFORCE_CONCEPT: You understand loop execution. Let's reinforce the syntax."
        }
      });
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 space-y-8 pb-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold uppercase tracking-wider">
          <Sparkles size={14} /> EduMind AI — Personalization Demo
        </div>
        <h1 className="text-4xl font-extrabold text-main-text tracking-tight">
          Same Question. <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">Different Learning Paths.</span>
        </h1>
        <p className="text-secondary-text max-w-2xl mx-auto text-base">
          See how the same question creates completely different learning experiences for different students based on their knowledge profiles.
        </p>
      </div>

      {/* STEP 1: Select Student Profiles */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-secondary-text mb-3 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-primary text-white text-xs flex items-center justify-center font-bold">1</span>
          STEP 1: STUDENT KNOWLEDGE PROFILES
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Student A Profile */}
          <Card className="border-l-4 border-l-amber-500">
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="text-xs font-bold uppercase px-2 py-0.5 bg-amber-100 text-amber-800 rounded">Student A</span>
                <h3 className="text-xl font-bold mt-1">Alex</h3>
              </div>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-1 rounded border border-amber-200">
                Loops Mastery: 35%
              </span>
            </div>
            <p className="text-xs text-secondary-text mb-3">Common Issue: <strong>Conceptual Gaps</strong> (Variable scoping inside loop body)</p>
            <ProgressBar progress={35} colorClass="bg-amber-500" />
          </Card>

          {/* Student B Profile */}
          <Card className="border-l-4 border-l-blue-500">
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="text-xs font-bold uppercase px-2 py-0.5 bg-blue-100 text-blue-800 rounded">Student B</span>
                <h3 className="text-xl font-bold mt-1">Sam</h3>
              </div>
              <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-1 rounded border border-blue-200">
                Loops Mastery: 82%
              </span>
            </div>
            <p className="text-xs text-secondary-text mb-3">Common Issue: <strong>Syntax / Careless Errors</strong> (Usually understands concepts)</p>
            <ProgressBar progress={82} colorClass="bg-blue-600" />
          </Card>
        </div>
      </div>

      {/* STEP 2: Identical Question */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-secondary-text mb-3 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-primary text-white text-xs flex items-center justify-center font-bold">2</span>
          STEP 2: IDENTICAL QUESTION & INCORRECT RESPONSE
        </h2>

        <Card className="bg-gray-900 text-white p-6 border-none shadow-xl">
          <pre className="font-mono text-sm leading-relaxed text-purple-200 bg-gray-950 p-4 rounded-xl border border-gray-800 mb-4 whitespace-pre-wrap">
            {demoPayload.question}
          </pre>
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-gray-800">
            <div className="text-xs font-mono">
              <span className="text-gray-400">Both Students Submit Answer:</span> <strong className="text-error">3 (Incorrect)</strong>
            </div>

            <Button 
              size="lg" 
              onClick={handleRunDemo} 
              disabled={analyzing} 
              className="w-full sm:w-auto shadow-lg shadow-primary/25"
            >
              {analyzing ? (
                <>
                  <Loader2 size={18} className="animate-spin mr-2" />
                  EduMind AI is analyzing learning profiles...
                </>
              ) : (
                'Submit Same Answer'
              )}
            </Button>
          </div>
        </Card>
      </div>

      {/* STEP 3 & 4: Animated Results & Side-by-side Contrast */}
      {analyzing && (
        <Card className="p-8 text-center bg-purple-50 border border-purple-200">
          <Loader2 size={36} className="animate-spin text-purple-600 mx-auto mb-3" />
          <h3 className="font-bold text-purple-900 text-lg">EduMind AI is analyzing both learning profiles...</h3>
          <p className="text-xs text-purple-700 mt-1">Extracting historical performance, misconception patterns, and difficulty curves.</p>
        </Card>
      )}

      {result && !analyzing && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-secondary-text flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-primary text-white text-xs flex items-center justify-center font-bold">3</span>
            STEP 3: PERSONALIZED DIAGNOSIS & BRANCHING PATHS
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Student A Results */}
            <Card className="border-2 border-amber-200 bg-amber-50/20 space-y-4">
              <div className="flex justify-between items-center border-b border-amber-100 pb-3">
                <h3 className="font-bold text-amber-900 text-lg">Student A (Alex)</h3>
                <span className="px-2.5 py-1 bg-amber-200 text-amber-900 text-xs font-extrabold rounded uppercase">
                  RETEACH CONCEPT
                </span>
              </div>

              <div>
                <p className="text-xs font-bold text-secondary-text uppercase mb-1">Likely Issue:</p>
                <p className="text-sm font-bold text-amber-800 bg-white p-2.5 rounded-lg border border-amber-200">
                  {result.student_a.misconception}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold text-secondary-text uppercase mb-1">AI Explanation:</p>
                <p className="text-xs text-main-text bg-white p-3 rounded-lg border border-amber-100 leading-relaxed">
                  "{result.student_a.explanation}"
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-white p-2.5 rounded-lg border border-amber-100">
                  <span className="text-gray-400 block font-semibold">Next Difficulty:</span>
                  <strong className="text-amber-800 font-bold">Easy</strong>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-amber-100">
                  <span className="text-gray-400 block font-semibold">Next Practice:</span>
                  <strong className="text-amber-800 font-bold">Loop Tracing</strong>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-secondary-text uppercase mb-2">Personalized Learning Path:</p>
                <div className="space-y-1.5 font-mono text-xs text-amber-900">
                  <div className="bg-white p-2 rounded border border-amber-200">1. Review Loops</div>
                  <div className="bg-white p-2 rounded border border-amber-200">2. Practice Easy Questions</div>
                  <div className="bg-white p-2 rounded border border-amber-200">3. Reassess</div>
                  <div className="bg-white p-2 rounded border border-amber-200">4. Functions</div>
                </div>
              </div>
            </Card>

            {/* Student B Results */}
            <Card className="border-2 border-blue-200 bg-blue-50/20 space-y-4">
              <div className="flex justify-between items-center border-b border-blue-100 pb-3">
                <h3 className="font-bold text-blue-900 text-lg">Student B (Sam)</h3>
                <span className="px-2.5 py-1 bg-blue-200 text-blue-900 text-xs font-extrabold rounded uppercase">
                  REINFORCE CONCEPT
                </span>
              </div>

              <div>
                <p className="text-xs font-bold text-secondary-text uppercase mb-1">Likely Issue:</p>
                <p className="text-sm font-bold text-blue-800 bg-white p-2.5 rounded-lg border border-blue-200">
                  {result.student_b.misconception}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold text-secondary-text uppercase mb-1">AI Explanation:</p>
                <p className="text-xs text-main-text bg-white p-3 rounded-lg border border-blue-100 leading-relaxed">
                  "{result.student_b.explanation}"
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-white p-2.5 rounded-lg border border-blue-100">
                  <span className="text-gray-400 block font-semibold">Next Difficulty:</span>
                  <strong className="text-blue-800 font-bold">Medium</strong>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-blue-100">
                  <span className="text-gray-400 block font-semibold">Next Practice:</span>
                  <strong className="text-blue-800 font-bold">Medium Coding</strong>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-secondary-text uppercase mb-2">Personalized Learning Path:</p>
                <div className="space-y-1.5 font-mono text-xs text-blue-900">
                  <div className="bg-white p-2 rounded border border-blue-200">1. Practice Loops</div>
                  <div className="bg-white p-2 rounded border border-blue-200">2. Functions</div>
                  <div className="bg-white p-2 rounded border border-blue-200">3. Challenge Question</div>
                </div>
              </div>
            </Card>

          </div>
        </div>
      )}

      {/* Why are the recommendations different? Explanation Callout */}
      <Card className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white p-8 border-none shadow-2xl">
        <div className="flex gap-4 items-start">
          <div className="p-3 bg-white/10 rounded-xl shrink-0 text-purple-300">
            <HelpCircle size={28} />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold">Why are the recommendations different?</h3>
            <p className="text-purple-200 text-sm leading-relaxed">
              EduMind AI considers each student's knowledge profile, previous performance, and misconception history—not just whether the current answer is correct.
            </p>
            <div className="pt-3">
              <Button size="lg" onClick={() => navigate('/assessment')} className="bg-white text-purple-900 font-bold hover:bg-gray-100 shadow-md border-0">
                <PlayCircle size={18} className="mr-2 fill-current" /> Try Live Assessment
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default PersonalizationDemo;
