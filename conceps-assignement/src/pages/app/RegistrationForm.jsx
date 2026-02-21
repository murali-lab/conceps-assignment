import { Briefcase, CheckCircle, MapPin, User } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import PageHeader from '../../components/common/PageHeader';

const STATES = ['Andhra Pradesh', 'Delhi', 'Gujarat', 'Karnataka', 'Kerala', 'Maharashtra',
  'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal'];
const DEPARTMENTS = ['Engineering', 'Design', 'Marketing', 'Sales', 'Finance', 'HR', 'Operations'];
const ROLES = ['Manager', 'Developer', 'Designer', 'Analyst', 'Executive', 'Intern'];

const INIT = {
  firstName: '', lastName: '', email: '', phone: '',
  dob: '', gender: '', address: '', city: '',
  state: '', pincode: '', country: 'India', department: '', role: '',
};

export default function RegistrationForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState(INIT);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const set = (name, val) => {
    setForm(f => ({ ...f, [name]: val }));
    setErrors(e => ({ ...e, [name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'Required';
    if (!form.lastName.trim()) e.lastName = 'Required';
    if (!form.email) e.email = 'Required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.phone) e.phone = 'Required';
    else if (!/^\d{10}$/.test(form.phone)) e.phone = '10 digits required';
    if (!form.dob) e.dob = 'Required';
    if (!form.gender) e.gender = 'Required';
    if (!form.address.trim()) e.address = 'Required';
    if (!form.city.trim()) e.city = 'Required';
    if (!form.state) e.state = 'Required';
    if (!form.pincode) e.pincode = 'Required';
    else if (!/^\d{6}$/.test(form.pincode)) e.pincode = '6 digits required';
    if (!form.department) e.department = 'Required';
    if (!form.role) e.role = 'Required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitted(true);
  };

  if (submitted) return (
    <>
      <PageHeader title="Registration" />
      <div className="success-state">
        <div className="success-icon-wrap">
          <CheckCircle size={32} />
        </div>
        <h2 style={{ marginBottom: 'var(--space-2)' }}>Registration Successful!</h2>
        <p style={{ marginBottom: 'var(--space-6)', color: 'var(--text-secondary)' }}>
          The record has been submitted successfully.
        </p>
        <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'center' }}>
          <Button onClick={() => { setForm(INIT); setSubmitted(false); }}>
            Register Another
          </Button>
          <Button variant="outline" onClick={() => navigate('/list')}>
            View Employee List
          </Button>
        </div>
      </div>
    </>
  );

  return (
    <>
      <PageHeader
        title="Registration Form"
        subtitle="Fill in the details to register a new employee"
      />

      <form className="reg-form-card" onSubmit={handleSubmit} noValidate>

        <div className="form-section">
          <div className="form-section-title">
            <User size={13} /> Personal Information
          </div>
          <div className="form-grid-reg">
            <Input label="First Name" name="firstName" value={form.firstName}
              onChange={e => set('firstName', e.target.value)} error={errors.firstName}
              placeholder="First name" required />

            <Input label="Last Name" name="lastName" value={form.lastName}
              onChange={e => set('lastName', e.target.value)} error={errors.lastName}
              placeholder="Last name" required />

            <Input label="Email Address" name="email" type="email" value={form.email}
              onChange={e => set('email', e.target.value)} error={errors.email}
              placeholder="email@example.com" required />

            <Input label="Phone Number" name="phone" value={form.phone}
              onChange={e => set('phone', e.target.value)} error={errors.phone}
              placeholder="10-digit mobile" required />

            <Input label="Date of Birth" name="dob" type="date" value={form.dob}
              onChange={e => set('dob', e.target.value)} error={errors.dob} required />

            <Input label="Gender" name="gender" as="select" value={form.gender}
              onChange={e => set('gender', e.target.value)} error={errors.gender} required>
              <option value="">Select gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
              <option>Prefer not to say</option>
            </Input>
          </div>
        </div>

        <div className="form-section">
          <div className="form-section-title">
            <MapPin size={13} /> Address Information
          </div>
          <div style={{ marginBottom: 'var(--space-5)' }}>
            <Input label="Street Address" name="address" value={form.address}
              onChange={e => set('address', e.target.value)} error={errors.address}
              placeholder="House no, Street, Area" required />
          </div>
          <div className="form-grid-reg">
            <Input label="City" name="city" value={form.city}
              onChange={e => set('city', e.target.value)} error={errors.city}
              placeholder="City" required />

            <Input label="State" name="state" as="select" value={form.state}
              onChange={e => set('state', e.target.value)} error={errors.state} required>
              <option value="">Select state</option>
              {STATES.map(s => <option key={s}>{s}</option>)}
            </Input>

            <Input label="Pincode" name="pincode" value={form.pincode}
              onChange={e => set('pincode', e.target.value)} error={errors.pincode}
              placeholder="6 digits" required />
          </div>
        </div>

        <div className="form-section">
          <div className="form-section-title">
            <Briefcase size={13} /> Work Details
          </div>
          <div className="form-grid-reg">
            <Input label="Department" name="department" as="select" value={form.department}
              onChange={e => set('department', e.target.value)} error={errors.department} required>
              <option value="">Select department</option>
              {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
            </Input>

            <Input label="Role" name="role" as="select" value={form.role}
              onChange={e => set('role', e.target.value)} error={errors.role} required>
              <option value="">Select role</option>
              {ROLES.map(r => <option key={r}>{r}</option>)}
            </Input>

            <Input label="Country" name="country" value={form.country}
              onChange={e => set('country', e.target.value)}
              placeholder="Country" />
          </div>
        </div>

        <div className="form-actions">
          <Button
            type="button" variant="ghost"
            onClick={() => { setForm(INIT); setErrors({}); }}
          >
            Reset
          </Button>
          <Button type="submit">Submit Registration</Button>
        </div>
      </form>
    </>
  );
}
