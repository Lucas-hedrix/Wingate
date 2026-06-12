import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LogOut, X } from 'lucide-react';
import wingateLogo from '../assets/wingate.png';

const Sidebar = ({ links, userRole, isOpen, onClose }) => {
  const location = useLocation();

  return (
    <div 
      className={`sidebar-drawer ${isOpen ? 'open' : ''}`}
      style={{
        width: '280px',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        background: 'rgba(15, 23, 42, 0.7)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderRight: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 0',
        zIndex: 50
      }}
    >
      <div style={{ padding: '0 24px', marginBottom: '40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img src={wingateLogo} alt="Wingate Logo" style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '50%', background: 'white' }} onError={(e) => { e.target.style.display = 'none' }} />
          <div>
            <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--color-slate-100)', textTransform: 'capitalize' }}>{userRole} Portal</span>
          </div>
        </div>
        <button 
          className="mobile-only" 
          onClick={onClose}
          style={{ background: 'transparent', border: 'none', color: 'white', display: 'none' }}
        >
          <X size={24} />
        </button>
      </div>

      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', padding: '0 16px' }}>
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '8px',
                color: isActive ? 'white' : 'var(--color-slate-400)',
                background: isActive ? 'rgba(26, 143, 156, 0.2)' : 'transparent',
                fontWeight: isActive ? 600 : 500,
                transition: 'all 0.2s',
                textDecoration: 'none',
                borderLeft: isActive ? '4px solid var(--color-teal)' : '4px solid transparent'
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.background = 'transparent';
              }}
            >
              <link.icon size={20} color={isActive ? 'var(--color-teal-light)' : 'currentColor'} />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div style={{ padding: '24px 16px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <Link 
          to="/login"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            borderRadius: '8px',
            color: '#ef4444',
            fontWeight: 500,
            transition: 'all 0.2s',
            textDecoration: 'none'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
        >
          <LogOut size={20} />
          Logout
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
