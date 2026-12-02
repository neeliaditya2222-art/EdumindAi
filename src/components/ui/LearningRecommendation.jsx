import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from './Card';
import Button from './Button';
import { Target, Play, CheckCircle2, Clock } from 'lucide-react';

const LearningRecommendation = ({ weakTopic = "Python Loops", accuracy = 35 }) => {
  const navigate = useNavigate();

  return (
    <Card className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white border-none shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mt-20 -mr-20 blur-3xl pointer-events-none"></div>
      
      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-white/10 px-3 py-1 rounded-full text-purple-200">
            <Target size={14} className="text-purple-300" /> Today's Learning Recommendation
          </span>
          <span className="text-xs text-purple-200 flex items-center gap-1">
            <Clock size={12} /> 10 min session
          </span>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-1">Focus Area: {weakTopic}</h2>
          <p className="text-purple-200 text-sm">
            Your recent answer patterns show difficulty tracing loop variable state. Accuracy is currently at {accuracy}%.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 bg-white/10 p-3 rounded-xl text-xs font-medium text-purple-100">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 size={14} className="text-success" /> 5-min concept review
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 size={14} className="text-success" /> 3 easy questions
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 size={14} className="text-success" /> 2 medium questions
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <Button 
            variant="secondary"
            onClick={() => navigate('/assessment')}
            className="w-full sm:w-auto shadow-md"
          >
            <Play size={16} className="mr-2 fill-current" /> Start Today's Practice
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default LearningRecommendation;
