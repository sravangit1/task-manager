import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../axios';
import './Login.css';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('user/login', formData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      toast.success('Logged in successfully');
      navigate('/dashboard');
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed';
      setError(message);
      toast.error(message);
    }
  };

  return (
    <div
      className="auth-container"
    >
      <div
        className="auth-card"
      >
        <h2>Login</h2>
        {error && <p className="error">{error}</p>}
        <form
          onSubmit={handleSubmit}
          className="auth-form">
          <div
            className="form-group">
            <label>Email</label>
            <input
              className="inputt"
              type="email"
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
              required />
          </div>
          <div
            className="form-group">
            <label>Password</label>
            <input
              className="inputt"
              type="password"
              value={formData.password}
              onChange={e => setFormData({ ...formData, password: e.target.value })}
              required />
          </div>
          <button
            type="submit"
            className="btn primary"
          >Log In</button>
        </form>
        <p
          className="muted"
        >Don't have an account?
          <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}