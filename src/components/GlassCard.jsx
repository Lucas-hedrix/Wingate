import React from 'react';

const GlassCard = ({ children, className = '', style = {}, ...props }) => {
  return (
    <div 
      className={`glass-panel ${className}`} 
      style={{ padding: '24px', ...style }}
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassCard;
