import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useStudentLearning } from '../context/StudentLearningContext';
import * as api from '../services/api';
import { BrainCircuit, Send, User, Sparkles, Loader2, Zap, Copy, Check, RefreshCw, AlertCircle } from 'lucide-react';

const AITutor = () => {
  const location = useLocation();
  const lessonState = location.state || {};

  const initialGreeting = lessonState.lessonTitle
    ? `Welcome! I see you are working on **${lessonState.lessonTitle}** (${lessonState.unitTitle || 'Python CS101'}). Objective: "${lessonState.objective || 'Master lesson concept'}". How can I help you understand this?`
    : "Hi there! I'm your EduMind AI Tutor. What would you like to learn about Python today?";

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      message: initialGreeting,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggested_actions: ["Explain simply", "Give me a code example", "Give me a practice question"]
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [loadingStep, setLoadingStep] = useState("EduMind AI is thinking...");
  const [copiedIndex, setCopiedIndex] = useState(null);
  const messagesEndRef = useRef(null);
  
  const { weakTopics, overallMastery } = useStudentLearning();

  const actionButtons = [
    { label: "Explain Simply", action: "simplify" },
    { label: "Give Example", action: "example" },
    { label: "Give Hint", action: "hint" },
    { label: "Practice Question", action: "practice" },
    { label: "Challenge Me", action: "challenge" }
  ];

  const currentFocusTopic = weakTopics.length > 0 ? weakTopics[0].topic : "Python Fundamentals";

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (text = input, action = null) => {
    if ((!text.trim() && !action) || isTyping) return;

    const queryText = text || (action ? `Request: ${action}` : "");

    const newUserMsg = {
      sender: "student",
      message: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newUserMsg]);
    setInput('');
    setIsTyping(true);
    setLoadingStep("EduMind AI is analyzing learning profile...");

    const timer = setTimeout(() => {
      setLoadingStep("Preparing a personalized response...");
    }, 1000);

    try {
      const response = await api.sendTutorMessage({
        message: queryText,
        action: action,
        context_source: "ai_tutor",
        student_context: {
          weak_topics: weakTopics.map(w => w.topic),
          overall_mastery: overallMastery
        }
      });

      clearTimeout(timer);

      const newAIMsg = {
        sender: "ai",
        isError: false,
        message: response.message || "Let's work through this concept step-by-step.",
        concept: response.concept || currentFocusTopic,
        difficulty: response.difficulty || "beginner",
        suggested_actions: response.suggested_actions || ["Give me an example", "Give me a practice question", "Explain simply"],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, newAIMsg]);
    } catch (error) {
      clearTimeout(timer);
      console.error("Tutor API Error:", error);
      const errorMsg = {
        sender: "ai",
        isError: true,
        message: `AI Tutor Service Error: ${error.message || 'Unable to connect to Gemini API'}. Please check your GEMINI_API_KEY configuration in backend/.env.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleCopyCode = (codeText, idx) => {
    navigator.clipboard.writeText(codeText);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const renderFormattedMessage = (msgText, msgIdx) => {
    if (!msgText.includes("```")) {
      return <p className="leading-relaxed whitespace-pre-wrap">{msgText}</p>;
    }

    const parts = msgText.split(/```(?:python)?/);
    return (
      <div className="space-y-3">
        {parts.map((part, pIdx) => {
          if (pIdx % 2 === 0) {
            return part.trim() ? <p key={pIdx} className="leading-relaxed whitespace-pre-wrap">{part.trim()}</p> : null;
          } else {
            const codeContent = part.trim();
            const copyKey = `${msgIdx}-${pIdx}`;
            return (
              <div key={pIdx} className="relative bg-gray-900 text-purple-200 p-4 rounded-xl font-mono text-xs my-2 border border-gray-800 group">
                <button
                  onClick={() => handleCopyCode(codeContent, copyKey)}
                  className="absolute top-2 right-2 px-2.5 py-1 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded text-[10px] font-bold flex items-center gap-1 transition-colors"
                >
                  {copiedIndex === copyKey ? <Check size={12} className="text-success" /> : <Copy size={12} />}
                  {copiedIndex === copyKey ? 'Copied!' : 'Copy Code'}
                </button>
                <pre className="overflow-x-auto whitespace-pre-wrap">{codeContent}</pre>
              </div>
            );
          }
        })}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col py-4">
      {/* Context Header */}
      <div className="mb-4 flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
            <BrainCircuit size={24} />
          </div>
          <div>
            <h1 className="font-bold text-main-text text-lg">EduMind AI Tutor</h1>
            <p className="text-xs text-secondary-text flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-success"></span>
              Active Focus: <strong className="text-primary">{currentFocusTopic}</strong> (Mastery: {overallMastery}%)
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 bg-purple-50 px-3 py-1.5 rounded-xl border border-purple-100 text-xs font-semibold text-purple-800">
          <Sparkles size={14} className="text-purple-600" /> Adaptive Learning Mode
        </div>
      </div>

      {/* Chat Area */}
      <Card className="flex-1 flex flex-col overflow-hidden !p-0 shadow-md">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-4 ${msg.sender === 'student' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1
                ${msg.isError ? 'bg-error text-white' : msg.sender === 'ai' ? 'bg-primary text-white shadow-sm' : 'bg-gray-200 text-gray-600'}`}>
                {msg.isError ? <AlertCircle size={16} /> : msg.sender === 'ai' ? <BrainCircuit size={16} /> : <User size={16} />}
              </div>
              
              <div className={`max-w-[80%] ${msg.sender === 'student' ? 'text-right' : ''}`}>
                <div className={`inline-block p-4 rounded-2xl text-left text-sm
                  ${msg.isError
                    ? 'bg-red-50 text-red-900 border border-red-200 rounded-tl-sm'
                    : msg.sender === 'student' 
                      ? 'bg-primary text-white rounded-tr-sm shadow-sm' 
                      : 'bg-gray-100 text-main-text rounded-tl-sm border border-gray-200/60'}`}>
                  {renderFormattedMessage(msg.message, idx)}
                </div>

                {/* AI Response Footer Actions */}
                {msg.sender === 'ai' && !msg.isError && idx > 0 && (
                  <div className="flex items-center gap-2 mt-2 ml-1">
                    <button
                      onClick={() => handleSend("Explain this concept using a completely different approach.", "explain_differently")}
                      className="text-[11px] text-purple-700 bg-purple-50 hover:bg-purple-100 px-2.5 py-1 rounded-md font-semibold flex items-center gap-1 border border-purple-200 transition-colors"
                    >
                      <RefreshCw size={12} /> Explain Differently
                    </button>
                    <span className="text-[10px] text-gray-400">{msg.timestamp}</span>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 bg-primary text-white">
                <BrainCircuit size={16} />
              </div>
              <div className="max-w-[75%]">
                <div className="inline-block p-4 rounded-2xl text-left bg-purple-50 text-purple-900 rounded-tl-sm border border-purple-100 flex items-center gap-3">
                  <Loader2 size={18} className="animate-spin text-primary shrink-0" />
                  <span className="text-sm font-medium">{loadingStep}</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 space-y-3">
          {/* Quick Action Control Buttons */}
          <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
            {actionButtons.map((btn, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(btn.label, btn.action)}
                className="whitespace-nowrap px-3 py-1.5 bg-purple-50 border border-purple-200 rounded-lg text-xs font-semibold text-purple-700 hover:bg-purple-100 transition-colors shrink-0 flex items-center gap-1 shadow-sm"
              >
                <Zap size={12} className="text-purple-600" />
                {btn.label}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              disabled={isTyping}
              placeholder="Ask your EduMind AI Tutor anything about Python..."
              className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:bg-gray-50 disabled:text-gray-400 text-sm"
            />
            <Button onClick={() => handleSend()} disabled={isTyping} className="px-6 rounded-xl shadow-md">
              <Send size={18} />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AITutor;
