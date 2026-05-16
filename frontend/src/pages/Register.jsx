import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../axios';
import './Register.css';

function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('user/register', formData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Name</label>
            <input 
            className="inputt" 
            type="text" 
            value={formData.name} 
            onChange={e => setFormData({...formData, name: e.target.value})}
             required
              />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
             className="inputt"
              type="email" 
              value={formData.email}
               onChange={e => setFormData({...formData, email: e.target.value})} 
               required
                />
          </div>
          <div 
          className="form-group">
            <label>Password</label>
            <input 
            className="inputt"
             type="password" 
             value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
               required
               
               />
          </div>
          <button
           type="submit" 
           className="btn success"
           >Register
           </button>
        </form>
        <p 
        className="muted">
          Already have an account? 
          <Link
           to="/login">
            Login here
            </Link></p>
      </div>
    </div>
  );
}
export default Register