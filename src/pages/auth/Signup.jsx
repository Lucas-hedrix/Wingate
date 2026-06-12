import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useToast } from '../../contexts/ToastContext';
import GlassCard from '../../components/GlassCard';
import GlassInput from '../../components/GlassInput';
import GlassButton from '../../components/GlassButton';
import { UserPlus } from 'lucide-react';
import { generateId, saveUser } from '../../utils/dataStore';
import wingateLogo from '../../assets/wingate.png';
import bg1 from '../../assets/bg1.jpg';
import bg2 from '../../assets/bg2.jpg';
import bg3 from '../../assets/bg3.jpg';
import bg4 from '../../assets/bg4.jpg';
import bg5 from '../../assets/BG-1.jpeg';

const bgImages = [bg1, bg2, bg3, bg4, bg5];

const Signup = () => {
  const [bgIndices, setBgIndices] = useState({ current: 0, prev: 0 });
  const [role, setRole] = useState('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Show generated ID modal state
  const [generatedId, setGeneratedId] = useState(null);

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

  const handleSignup = (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      addToast('Please fill out all fields', 'error');
      return;
    }
    
    const newId = generateId(role);
    const userData = {
      id: newId,
      name,
      email,
      role: role.charAt(0).toUpperCase() + role.slice(1),
      password
    };

    saveUser(role, userData);
    setGeneratedId(newId);
    addToast('Account created successfully!', 'success');
  };

  const handleGoToLogin = () => {
    navigate('/login');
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
        {generatedId ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ 
              width: '80px', height: '80px', borderRadius: '50%', background: 'var(--color-teal)', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px',
              color: 'white'
            }}>
              <UserPlus size={40} />
            </div>
            <h2 style={{ marginBottom: '12px', fontSize: '1.5rem' }}>Welcome, {name}!</h2>
            <p style={{ color: 'var(--color-slate-400)', marginBottom: '24px' }}>
              Your account has been created. Please save your auto-generated ID below, you will need it to log in.
            </p>
            <div style={{ 
              background: 'rgba(0,0,0,0.3)', 
              padding: '16px', 
              borderRadius: '8px', 
              fontSize: '1.5rem', 
              letterSpacing: '2px',
              fontWeight: 600,
              color: 'var(--color-teal-light)',
              marginBottom: '32px'
            }}>
              {generatedId}
            </div>
            <GlassButton onClick={handleGoToLogin} style={{ width: '100%' }}>
              Proceed to Login
            </GlassButton>
          </div>
        ) : (
          <>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <img src={wingateLogo} alt="Wingate Logo" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '50%', marginBottom: '16px', background: 'white' }} onError={(e) => { e.target.style.display = 'none' }} />
              <p style={{ color: 'var(--color-slate-400)', marginTop: '8px' }}>Create your account</p>
            </div>

            <form onSubmit={handleSignup}>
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
                label="Full Name" 
                id="name" 
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <GlassInput 
                label="Email" 
                id="email" 
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              
              <GlassInput 
                label="Password" 
                id="password" 
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px', fontSize: '0.85rem' }}>
                <span>Already have an account? <Link to="/login" style={{ color: 'var(--color-teal-light)' }}>Sign In</Link></span>
              </div>

              <GlassButton 
                type="submit" 
                style={{ width: '100%' }}
                icon={<UserPlus size={20} />}
              >
                Sign Up
              </GlassButton>
            </form>
          </>
        )}
      </GlassCard>
    </div>
  );
};

export default Signup;
