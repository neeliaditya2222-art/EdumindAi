import React from 'react';
import Card from './Card';
import { Lightbulb, TrendingUp, Target, Award } from 'lucide-react';

const PersonalizedInsightCard = ({ insight, index = 0 }) => {
  const icons = [Lightbulb, TrendingUp, Target, Award];
  const IconComponent = icons[index % icons.length];

  return (
    <Card className="bg-gradient-to-br from-primary/5 via-purple-500/5 to-transparent border border-primary/10">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-primary/10 text-primary rounded-xl shrink-0">
          <IconComponent size={20} />
        </div>
        <div className="pt-0.5">
          <p className="text-xs font-bold text-primary uppercase tracking-wider mb-1">AI Insight</p>
          <p className="text-main-text font-medium text-sm leading-relaxed">{insight}</p>
        </div>
      </div>
    </Card>
  );
};

export default PersonalizedInsightCard;
