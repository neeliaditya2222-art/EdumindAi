import React from 'react';

const Card = ({ children, className = '', padded = true, glass = false }) => {
  const baseClasses = "rounded-2xl";
  const paddingClasses = padded ? "p-6" : "";
  const styleClasses = glass ? "glass-card" : "bg-card border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)]";
  
  return (
    <div className={`${baseClasses} ${paddingClasses} ${styleClasses} ${className}`}>
      {children}
    </div>
  );
};

export default Card;
