import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../contexts/ToastContext';
import GlassCard from '../../components/GlassCard';
import GlassInput from '../../components/GlassInput';
import GlassButton from '../../components/GlassButton';
import { KeyRound, ArrowLeft } from 'lucide-react';

const ResetPassword = () => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleReset = (e) => {
    e.preventDefault();
    if (!email) {
      addToast('Please enter your email address', 'error');
      return;
    }
    
    addToast('Password reset link sent to your email', 'success');
    setTimeout(() => navigate('/login'), 2000);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <GlassCard className="animate-fade-in" style={{ width: '100%', maxWidth: '450px' }}>
        <button 
          onClick={() => navigate('/login')}
          style={{ 
            display: 'flex', alignItems: 'center', gap: '8px', 
            background: 'transparent', color: 'var(--color-slate-400)',
            marginBottom: '24px', fontSize: '0.9rem'
          }}
        >
          <ArrowLeft size={16} /> Back to login
        </button>

        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ 
            width: '64px', height: '64px', borderRadius: '50%', 
            background: 'rgba(26, 143, 156, 0.2)', margin: '0 auto 16px',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <KeyRound size={32} color="var(--color-teal)" />
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Reset Password</h1>
          <p style={{ color: 'var(--color-slate-400)', marginTop: '8px', fontSize: '0.9rem' }}>
            Enter your registered email and we'll send you instructions to reset your password.
          </p>
        </div>

        <form onSubmit={handleReset}>
          <GlassInput 
            label="Email Address" 
            id="email" 
            type="email"
            placeholder="e.g. user@wingate.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <GlassButton 
            type="submit" 
            style={{ width: '100%', marginTop: '16px' }}
          >
            Send Reset Link
          </GlassButton>
        </form>
      </GlassCard>
    </div>
  );
};

export default ResetPassword;
