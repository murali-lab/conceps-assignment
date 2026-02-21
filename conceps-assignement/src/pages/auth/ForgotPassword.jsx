import { KeyRound, Mail, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { useTheme } from '../../context/ThemeContext';

export default function ForgotPassword() {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) { setError('Email is required'); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError('Enter a valid email'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    navigate('/verify-otp', { state: { email, mode: 'reset' } });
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
          <KeyRound size={28} />
        </div>

        <h1 className="auth-heading" style={{ textAlign: 'center' }}>Forgot password?</h1>
        <p className="auth-subheading" style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
          Enter your registered email and we'll send you a reset code.
        </p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <Input
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={e => { setEmail(e.target.value); setError(''); }}
            leftIcon={<Mail size={15} />}
            error={error}
            required
            autoFocus
          />
          <Button type="submit" full loading={loading} size="lg">
            Send Reset Code
          </Button>
        </form>

        <p className="auth-footer">
          <Link to="/signin">← Back to Sign In</Link>
        </p>
      </div>
    </div>
  );
}
