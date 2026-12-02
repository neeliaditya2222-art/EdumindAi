import React from 'react';

const ProgressBar = ({ progress, className = '', colorClass = 'bg-primary', size = 'md' }) => {
  const sizes = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-4"
  };

  return (
    <div className={`w-full bg-gray-100 rounded-full overflow-hidden ${sizes[size]} ${className}`}>
      <div 
        className={`${colorClass} h-full rounded-full transition-all duration-1000 ease-out`}
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      />
    </div>
  );
};

export default ProgressBar;
