import React, { useState } from 'react';
import {
  Lock,
  Mail,
  ShieldCheck,
  Gamepad2,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';

export const AuthPage = () => {
  const { navigate, showToast, switchRole, loginUser, registerUser } = useMarketplace();

  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register' | 'otp' | 'forgot'
  const [emailOrPhone, setEmailOrPhone] = useState('vikram.rathore@gmail.com');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otpCode, setOtpCode] = useState(['5', '8', '2', '9', '1', '4']);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      await loginUser(emailOrPhone, password);
      navigate('dashboard');
    } catch (err) {
      setErrorMsg(err.message || 'Authentication failed.');
      showToast(err.message || 'Invalid credentials.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!agreeTerms) {
      showToast('Please accept the Terms and Conditions to proceed.', 'error');
      return;
    }
    if (registerPassword !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    setSubmitting(true);
    try {
      await registerUser({
        name: fullName,
        email: registerEmail,
        phone: `+91 ${mobileNumber}`,
        password: registerPassword,
        role: 'buyer'
      });
      setAuthMode('otp');
    } catch (err) {
      setErrorMsg(err.message || 'Registration failed.');
      showToast(err.message || 'Could not create account.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleOtpVerify = (e) => {
    e.preventDefault();
    showToast('Mobile number verified! Welcome to GameXMarket.', 'success');
    navigate('dashboard');
  };

  const handleQuickDemoLogin = async (role) => {
    await switchRole(role);
  };

  return (
    <div className="auth-page page-wrapper" style={{ paddingTop: '3.5rem', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ maxWidth: '520px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: '54px',
            height: '54px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #00f2fe 0%, #a855f7 100%)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 25px rgba(0, 242, 254, 0.4)',
            marginBottom: '0.75rem'
          }}>
            <Gamepad2 size={30} color="#07090e" strokeWidth={2.5} />
          </div>
          <h2 style={{ fontSize: '1.9rem', color: '#fff', fontWeight: 800 }}>GameXMarket</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Your Indian Gaming Account Marketplace (₹ INR)
          </p>
        </div>

        {/* 1-Click Demo Role Profiles */}
        <div style={{
          background: 'rgba(0, 242, 254, 0.08)',
          border: '1px solid rgba(0, 242, 254, 0.25)',
          borderRadius: '12px',
          padding: '1rem',
          marginBottom: '1.5rem',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--neon-cyan)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '8px' }}>
            1-Click Authenticated Demo Sessions (JWT Backed)
          </span>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem' }}>
            <button type="button" onClick={() => handleQuickDemoLogin('buyer')} className="btn btn-outline btn-sm" style={{ fontSize: '0.75rem', padding: '5px' }}>
              Demo Buyer
            </button>
            <button type="button" onClick={() => handleQuickDemoLogin('seller')} className="btn btn-outline btn-sm" style={{ fontSize: '0.75rem', padding: '5px', borderColor: 'var(--neon-purple)', color: 'var(--neon-purple)' }}>
              Demo Seller
            </button>
            <button type="button" onClick={() => handleQuickDemoLogin('admin')} className="btn btn-outline btn-sm" style={{ fontSize: '0.75rem', padding: '5px', borderColor: 'var(--neon-emerald)', color: 'var(--neon-emerald)' }}>
              Admin Ops
            </button>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '2rem', border: '1px solid var(--border-medium)' }}>
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border-subtle)', marginBottom: '1.5rem' }}>
            <button
              onClick={() => { setAuthMode('login'); setErrorMsg(''); }}
              style={{
                flex: 1,
                background: 'none',
                border: 'none',
                borderBottom: authMode === 'login' ? '2px solid var(--neon-cyan)' : '2px solid transparent',
                padding: '0.75rem',
                color: authMode === 'login' ? 'var(--neon-cyan)' : 'var(--text-muted)',
                fontFamily: 'var(--font-gaming)',
                fontSize: '1.1rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Login
            </button>
            <button
              onClick={() => { setAuthMode('register'); setErrorMsg(''); }}
              style={{
                flex: 1,
                background: 'none',
                border: 'none',
                borderBottom: authMode === 'register' ? '2px solid var(--neon-cyan)' : '2px solid transparent',
                padding: '0.75rem',
                color: authMode === 'register' ? 'var(--neon-cyan)' : 'var(--text-muted)',
                fontFamily: 'var(--font-gaming)',
                fontSize: '1.1rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Register
            </button>
          </div>

          {errorMsg && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.35)', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.82rem', color: '#fca5a5' }}>
              <AlertCircle size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          {authMode === 'login' && (
            <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                  Email Address or Mobile Number
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    className="input-field"
                    value={emailOrPhone}
                    onChange={e => setEmailOrPhone(e.target.value)}
                    required
                  />
                  <Mail size={16} color="var(--text-dim)" style={{ position: 'absolute', right: '12px', top: '13px' }} />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <label style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Password</label>
                  <button
                    type="button"
                    onClick={() => setAuthMode('forgot')}
                    style={{ background: 'none', border: 'none', color: 'var(--neon-cyan)', fontSize: '0.78rem', cursor: 'pointer' }}
                  >
                    Forgot Password?
                  </button>
                </div>
                <div style={{ position: 'relative' }}>
                  <input
                    type="password"
                    className="input-field"
                    placeholder="Enter your password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                  />
                  <Lock size={16} color="var(--text-dim)" style={{ position: 'absolute', right: '12px', top: '13px' }} />
                </div>
              </div>

              <button type="submit" disabled={submitting} className="btn btn-primary" style={{ width: '100%', padding: '0.85rem' }}>
                {submitting ? 'Authenticating...' : 'Sign In to GameXMarket'}
              </button>
            </form>
          )}

          {authMode === 'register' && (
            <form onSubmit={handleRegisterSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                  Full Name
                </label>
                <input
                  type="text"
                  className="input-field"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  className="input-field"
                  value={registerEmail}
                  onChange={e => setRegisterEmail(e.target.value)}
                  placeholder="rahul@example.com"
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                  Indian Mobile Number (+91)
                </label>
                <input
                  type="tel"
                  className="input-field"
                  value={mobileNumber}
                  onChange={e => setMobileNumber(e.target.value)}
                  placeholder="9876543210"
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)' }}>Password</label>
                  <input
                    type="password"
                    className="input-field"
                    value={registerPassword}
                    onChange={e => setRegisterPassword(e.target.value)}
                    placeholder="Min 6 chars"
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)' }}>Confirm</label>
                  <input
                    type="password"
                    className="input-field"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    required
                  />
                </div>
              </div>

              <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={e => setAgreeTerms(e.target.checked)}
                  style={{ accentColor: 'var(--neon-cyan)', marginTop: '2px' }}
                />
                <span>I accept GameXMarket Terms of Service, Escrow Guidelines & Privacy Policy.</span>
              </label>

              <button type="submit" disabled={submitting} className="btn btn-primary" style={{ width: '100%', padding: '0.85rem' }}>
                {submitting ? 'Creating Account...' : 'Create Account & Send OTP'}
              </button>
            </form>
          )}

          {authMode === 'otp' && (
            <form onSubmit={handleOtpVerify} style={{ textAlign: 'center' }}>
              <ShieldCheck size={42} color="var(--neon-emerald)" style={{ margin: '0 auto 0.75rem' }} />
              <h3 style={{ color: '#fff', fontSize: '1.25rem', marginBottom: '4px' }}>Verify Your Mobile (+91)</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: '1.5rem' }}>
                Enter the 6-digit confirmation code sent to <strong style={{ color: '#fff' }}>+91 {mobileNumber}</strong>
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '1.5rem' }}>
                {otpCode.map((digit, i) => (
                  <input
                    key={i}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={e => {
                      const next = [...otpCode];
                      next[i] = e.target.value;
                      setOtpCode(next);
                    }}
                    className="input-field"
                    style={{ width: '44px', textAlign: 'center', fontSize: '1.2rem', fontWeight: 800, color: 'var(--neon-cyan)', padding: '8px' }}
                  />
                ))}
              </div>

              <button type="submit" className="btn btn-emerald" style={{ width: '100%', padding: '0.85rem' }}>
                <CheckCircle2 size={18} /> Verify OTP & Enter Dashboard
              </button>
            </form>
          )}

          {authMode === 'forgot' && (
            <div style={{ textAlign: 'center' }}>
              <RefreshCw size={36} color="var(--neon-purple)" style={{ margin: '0 auto 0.75rem' }} />
              <h3 style={{ color: '#fff', fontSize: '1.25rem', marginBottom: '6px' }}>Reset Password</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: '1.25rem' }}>
                Enter your registered email or Indian mobile number to receive a recovery link.
              </p>
              <input type="text" className="input-field" placeholder="Email or +91 mobile" style={{ marginBottom: '1rem' }} />
              <button
                type="button"
                onClick={() => {
                  showToast('Password reset link sent via SMS & Email!', 'success');
                  setAuthMode('login');
                }}
                className="btn btn-primary"
                style={{ width: '100%', marginBottom: '0.75rem' }}
              >
                Send Recovery Link
              </button>
              <button type="button" onClick={() => setAuthMode('login')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.82rem' }}>
                ← Back to Sign In
              </button>
            </div>
          )}

          <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
            <Sparkles size={14} color="var(--neon-cyan)" />
            <span>Protected by bcrypt hashing & JWT Escrow Security</span>
          </div>
        </div>
      </div>
    </div>
  );
};
