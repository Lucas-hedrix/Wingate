import React from 'react';

const GlassButton = ({ 
  children, 
  variant = 'primary', // 'primary', 'secondary', 'danger', 'ghost'
  className = '', 
  style = {},
  icon,
  ...props 
}) => {
  let background = 'rgba(26, 143, 156, 0.8)';
  let hoverBg = 'rgba(43, 192, 209, 0.9)';
  
  if (variant === 'secondary') {
    background = 'rgba(125, 194, 66, 0.8)';
    hoverBg = 'rgba(158, 220, 100, 0.9)';
  } else if (variant === 'danger') {
    background = 'rgba(239, 68, 68, 0.8)';
    hoverBg = 'rgba(248, 113, 113, 0.9)';
  } else if (variant === 'ghost') {
    background = 'transparent';
    hoverBg = 'rgba(255, 255, 255, 0.1)';
  }

  return (
    <button
      className={`glass-button ${className}`}
      style={{
        background,
        color: 'white',
        padding: '12px 24px',
        borderRadius: '8px',
        fontWeight: 600,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        backdropFilter: 'blur(4px)',
        border: variant === 'ghost' ? '1px solid transparent' : '1px solid rgba(255,255,255,0.2)',
        boxShadow: variant !== 'ghost' ? '0 4px 12px rgba(0,0,0,0.1)' : 'none',
        ...style
      }}
      onMouseEnter={(e) => e.currentTarget.style.background = hoverBg}
      onMouseLeave={(e) => e.currentTarget.style.background = background}
      {...props}
    >
      {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
      {children}
    </button>
  );
};

export default GlassButton;
