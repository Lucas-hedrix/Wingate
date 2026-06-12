import React from 'react';
import { Bell, User } from 'lucide-react';

const Header = ({ userName, title }) => {
  return (
    <div style={{
      height: '80px',
      padding: '0 40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: 'rgba(15, 23, 42, 0.4)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>{title}</h2>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <button style={{ 
          background: 'rgba(255,255,255,0.05)', 
          border: '1px solid rgba(255,255,255,0.1)',
          color: 'var(--text-color)',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}>
          <Bell size={20} />
          <span style={{
            position: 'absolute',
            top: '8px',
            right: '10px',
            width: '8px',
            height: '8px',
            background: '#ef4444',
            borderRadius: '50%'
          }}></span>
        </button>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'var(--color-teal)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}>
            <User size={20} />
          </div>
          <span style={{ fontWeight: 500 }}>{userName}</span>
        </div>
      </div>
    </div>
  );
};

export default Header;
