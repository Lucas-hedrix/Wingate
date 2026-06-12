import React from 'react';

const GlassInput = ({ label, id, type = 'text', error, className = '', ...props }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }} className={className}>
      {label && (
        <label htmlFor={id} style={{ fontWeight: 500, fontSize: '0.9rem', color: 'var(--color-slate-100)' }}>
          {label}
        </label>
      )}
      <input 
        id={id}
        type={type}
        style={{
          border: error ? '1px solid #ef4444' : undefined,
          ...props.style
        }}
        {...props}
      />
      {error && (
        <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '-4px' }}>
          {error}
        </span>
      )}
    </div>
  );
};

export default GlassInput;
