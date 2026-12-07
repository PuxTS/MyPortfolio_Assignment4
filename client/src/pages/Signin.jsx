import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import './Auth.css';
export default function Signin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); setError(''); try { const result = await api('/auth/signin', { method: 'POST', body: JSON.stringify(form) }); localStorage.setItem('portfolio_token', result.token); localStorage.setItem('portfolio_user', JSON.stringify(result.user)); window.dispatchEvent(new Event('authchange')); navigate(result.user.role === 'admin' ? '/admin' : '/'); } catch (err) { setError(err.message); } };
  return <section className="auth-container"><h2>Sign In</h2><form onSubmit={submit} className="auth-form"><label>Email<input name="email" type="email" value={form.email} onChange={change} required /></label><label>Password<input name="password" type="password" value={form.password} onChange={change} required /></label>{error && <p className="form-error">{error}</p>}<button type="submit">Sign In</button></form><p>Don't have an account? <Link to="/signup">Sign up</Link></p></section>;
}
