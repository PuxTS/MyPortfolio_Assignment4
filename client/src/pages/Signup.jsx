import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import './Auth.css';
export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' }); const [error, setError] = useState(''); const [success, setSuccess] = useState(''); const navigate = useNavigate();
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); setError(''); setSuccess(''); try { await api('/auth/signup', { method: 'POST', body: JSON.stringify(form) }); setSuccess('Account created. Redirecting to sign in…'); setTimeout(() => navigate('/signin'), 900); } catch (err) { setError(err.message); } };
  return <section className="auth-container"><h2>Create Account</h2><form onSubmit={submit} className="auth-form"><label>Name<input name="name" value={form.name} onChange={change} required /></label><label>Email<input name="email" type="email" value={form.email} onChange={change} required /></label><label>Password<input name="password" type="password" minLength="6" value={form.password} onChange={change} required /></label>{error && <p className="form-error">{error}</p>}{success && <p className="form-success">{success}</p>}<button type="submit">Sign Up</button></form><p>Already registered? <Link to="/signin">Sign in</Link></p></section>;
}
