import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useToast } from '../../contexts/ToastContext';
import GlassCard from '../../components/GlassCard';
import GlassInput from '../../components/GlassInput';
import GlassButton from '../../components/GlassButton';
import { LogIn } from 'lucide-react';
import { getUserByCredentials, setSessionUser } from '../../utils/dataStore';
import wingateLogo from '../../assets/wingate.png';
import bg1 from '../../assets/bg1.jpg';
import bg2 from '../../assets/bg2.jpg';
import bg3 from '../../assets/bg3.jpg';
import bg4 from '../../assets/bg4.jpg';
import bg5 from '../../assets/BG-1.jpeg';

const bgImages = [bg1, bg2, bg3, bg4, bg5];

const Login = () => {
  const [bgIndices, setBgIndices] = useState({ current: 0, prev: 0 });
  const [role, setRole] = useState('student');
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { addToast } = useToast();

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndices(({ current }) => ({
        prev: current,
        current: (current + 1) % bgImages.length
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!userId || !password) {
      addToast('Please enter both User ID and Password', 'error');
      return;
    }
    
    const user = getUserByCredentials(userId.toUpperCase(), password, role);
    if (user) {
      setSessionUser(user);
      addToast(`Logged in successfully as ${role}`, 'success');
      navigate(`/${role}`);
    } else {
      addToast('Invalid User ID or Password for the selected role', 'error');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden',
      backgroundColor: '#000'
    }}>
      {/* Background Carousel */}
      {bgImages.map((img, idx) => {
        const isCurrent = bgIndices.current === idx;
        const isPrev = bgIndices.prev === idx;
        
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage: `url(${img})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: (isCurrent || isPrev) ? 1 : 0,
              zIndex: isCurrent ? 1 : 0,
              transition: isCurrent ? 'opacity 2s ease-in-out' : 'none'
            }}
          />
        );
      })}
      
      <GlassCard className="animate-fade-in" style={{ 
        width: '100%', 
        maxWidth: '450px', 
        zIndex: 2,
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(30px) saturate(150%)',
        WebkitBackdropFilter: 'blur(30px) saturate(150%)',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 2px rgba(255, 255, 255, 0.2)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <img src={wingateLogo} alt="Wingate Logo" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '50%', marginBottom: '16px', background: 'white' }} onError={(e) => { e.target.style.display = 'none' }} />
          <p style={{ color: 'var(--color-slate-400)', marginTop: '8px' }}>Sign in to continue</p>
        </div>

        <form onSubmit={handleLogin}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
            {['admin', 'teacher', 'student', 'parent'].map(r => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                style={{
                  flex: '1 1 calc(50% - 4px)',
                  padding: '8px',
                  background: role === r ? 'rgba(26, 143, 156, 0.3)' : 'rgba(15, 23, 42, 0.4)',
                  border: role === r ? '1px solid var(--color-teal)' : '1px solid rgba(255,255,255,0.1)',
                  color: 'white',
                  borderRadius: '6px',
                  textTransform: 'capitalize',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  transition: 'all 0.2s'
                }}
              >
                {r}
              </button>
            ))}
          </div>

          <GlassInput 
            label="User ID" 
            id="userId" 
            placeholder={`Enter your ${role} ID`}
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
          
          <GlassInput 
            label="Password" 
            id="password" 
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', fontSize: '0.85rem' }}>
            <span>Don't have an account? <Link to="/signup" style={{ color: 'var(--color-teal-light)' }}>Sign Up</Link></span>
            <Link to="/reset-password">Forgot password?</Link>
          </div>

          <GlassButton 
            type="submit" 
            style={{ width: '100%' }}
            icon={<LogIn size={20} />}
          >
            Sign In
          </GlassButton>
        </form>
      </GlassCard>
    </div>
  );
};

export default Login;
