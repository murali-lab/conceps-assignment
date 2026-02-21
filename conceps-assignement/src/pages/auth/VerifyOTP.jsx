import { Mail, Moon, Sun } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import { useTheme } from '../../context/ThemeContext';

export default function VerifyOTP() {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || '';

  const [digits, setDigits] = useState(Array(6).fill(''));
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const handleDigit = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...digits];
    next[i] = val;
    setDigits(next);
    setError('');
    if (val && i < 5) inputRefs.current[i + 1]?.focus();
  };

  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) {
      inputRefs.current[i - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length === 6) {
      setDigits(pasted.split(''));
      inputRefs.current[5]?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const code = digits.join('');
    if (code.length < 6) { setError('Enter the complete 6-digit code'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    navigate('/signin');
  };

  const handleResend = () => {
    setDigits(Array(6).fill(''));
    setCountdown(30);
    setSuccess('Code resent successfully!');
    setTimeout(() => setSuccess(''), 3000);
    inputRefs.current[0]?.focus();
  };

  return (
    <div className="auth-page">
      <div className="auth-bg-blob auth-blob-1" />
      <div className="auth-bg-blob auth-blob-2" />
      <div className="auth-bg-blob auth-blob-3" />

      <button className="auth-theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
        {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
      </button>

      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-brand-icon">CM</div>
          <span className="auth-brand-name">Conceps Media Works</span>
        </div>

        <div className="otp-icon-wrapper">
          <Mail size={28} />
        </div>

        <h1 className="auth-heading" style={{ textAlign: 'center' }}>Check your email</h1>
        <p className="auth-subheading" style={{ textAlign: 'center' }}>
          We sent a 6-digit code to <strong>{email || 'your email'}</strong>
        </p>

        <form onSubmit={handleSubmit}>
          <div className="otp-inputs-row">
            {digits.map((d, i) => (
              <input
                key={i}
                ref={el => inputRefs.current[i] = el}
                className={`otp-digit ${d ? 'filled' : ''} ${error ? 'error' : ''}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={d}
                onChange={ev => handleDigit(i, ev.target.value)}
                onKeyDown={ev => handleKeyDown(i, ev)}
                onPaste={i === 0 ? handlePaste : undefined}
                autoFocus={i === 0}
              />
            ))}
          </div>

          {error && <p style={{ textAlign: 'center', color: 'var(--status-danger)', fontSize: '0.82rem', marginBottom: 'var(--space-4)' }}>{error}</p>}
          {success && <p style={{ textAlign: 'center', color: 'var(--status-success)', fontSize: '0.82rem', marginBottom: 'var(--space-4)' }}>{success}</p>}

          <Button type="submit" full loading={loading} size="lg">
            Verify Code
          </Button>
        </form>

        <div className="otp-resend-row">
          {countdown > 0 ? (
            <>Resend code in <strong>{countdown}s</strong></>
          ) : (
            <button
              onClick={handleResend}
              style={{ color: 'var(--brand)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem' }}
            >
              Resend Code
            </button>
          )}
        </div>

        <p className="auth-footer">
          <Link to="/forgot-password">← Back</Link>
        </p>
      </div>
    </div>
  );
}
