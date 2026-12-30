import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PageHeading from '../components/PageHeading';

export default function Login() {
  const { loginUser } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const login = event => {
    event.preventDefault();
    if (loginUser(email, password)) navigate('/profile');
    else setError('Email or password is incorrect. Register first if you do not have an account.');
  };
  return <section className="shop-section auth-section"><PageHeading title="Welcome back" description="Sign in to pick up where you left off." eyebrow="YOUR DAILY BASKET" />
    <form className="form-card" onSubmit={login}><label>Email<input type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} required /></label><label>Password<input type="password" autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} required /></label>{error && <p className="form-error">{error}</p>}<button className="checkout" type="submit">Sign in</button><p className="form-note">New to Daily Basket? <Link to="/register">Create an account</Link></p></form>
  </section>;
}
