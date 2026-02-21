import { Lock, Mail, Moon, Sun, User } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { useTheme } from '../../context/ThemeContext';

export default function SignUp() {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 8) e.password = 'Minimum 8 characters';
    if (!form.confirm) e.confirm = 'Please confirm password';
    else if (form.confirm !== form.password) e.confirm = 'Passwords do not match';
    return e;
  };

  const handleChange = ({ target: { name, value } }) => {
    setForm(f => ({ ...f, [name]: value }));
    setErrors(e => ({ ...e, [name]: '' }));
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    navigate('/signin');
  };

  return (
    <div className="auth-page">
      <div className="auth-bg-blob auth-blob-1" />
      <div className="auth-bg-blob auth-blob-2" />
      <div className="auth-bg-blob auth-blob-3" />

      <button className="auth-theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
        {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
      </button>

      <div className="auth-card auth-card-wide">
        <div className="auth-brand">
          <div className="auth-brand-icon">CM</div>
          <span className="auth-brand-name">Conceps Media Works</span>
        </div>

        <h1 className="auth-heading">Create account</h1>
        <p className="auth-subheading">Join Conceps Media Works today</p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid-2">
            <Input
              label="Full Name" name="name" placeholder="John Doe"
              value={form.name} onChange={handleChange}
              leftIcon={<User size={15} />} error={errors.name} required
            />
            <Input
              label="Email Address" name="email" type="email" placeholder="you@example.com"
              value={form.email} onChange={handleChange}
              leftIcon={<Mail size={15} />} error={errors.email} required
            />
            <Input
              label="Password" name="password" type="password" placeholder="Min. 8 chars"
              value={form.password} onChange={handleChange}
              leftIcon={<Lock size={15} />} error={errors.password} required
            />
            <Input
              label="Confirm Password" name="confirm" type="password" placeholder="Repeat password"
              value={form.confirm} onChange={handleChange}
              leftIcon={<Lock size={15} />} error={errors.confirm} required
            />
          </div>

          <Button type="submit" full loading={loading} size="lg">
            Create Account
          </Button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/signin">Sign In</Link>
        </p>
      </div>
    </div>
  );
}
