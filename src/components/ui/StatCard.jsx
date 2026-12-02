import React from 'react';
import Card from './Card';

const StatCard = ({ title, value, icon: Icon, trend, trendValue }) => {
  return (
    <Card className="flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-primary/10 text-primary rounded-lg">
          <Icon size={24} />
        </div>
        {trend && (
          <span className={`text-sm font-medium ${trend === 'up' ? 'text-success' : 'text-error'}`}>
            {trend === 'up' ? '+' : '-'}{trendValue}%
          </span>
        )}
      </div>
      <div>
        <h3 className="text-secondary-text text-sm font-medium mb-1">{title}</h3>
        <p className="text-2xl font-bold text-main-text">{value}</p>
      </div>
    </Card>
  );
};

export default StatCard;
