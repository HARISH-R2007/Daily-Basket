import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PageHeading from '../components/PageHeading';

export default function Register() {
  const { registerUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const updateField = event => setForm(old => ({ ...old, [event.target.name]: event.target.value }));
  const register = event => {
    event.preventDefault();
    if (form.password.length < 6) { setError('Choose a password with at least 6 characters.'); return; }
    if (registerUser(form)) navigate('/profile');
    else setError('An account with this email already exists. Please sign in instead.');
  };
  return <section className="shop-section auth-section"><PageHeading title="A little more personal" description="Create an account for a friendlier everyday shop." eyebrow="JOIN THE BASKET" />
    <form className="form-card" onSubmit={register}><label>Your name<input name="name" autoComplete="name" value={form.name} onChange={updateField} required /></label><label>Email<input name="email" type="email" autoComplete="email" value={form.email} onChange={updateField} required /></label><label>Password<input name="password" type="password" autoComplete="new-password" minLength="6" value={form.password} onChange={updateField} required /></label>{error && <p className="form-error">{error}</p>}<button className="checkout" type="submit">Create account</button><p className="form-note">Already have an account? <Link to="/login">Sign in</Link></p></form>
  </section>;
}
