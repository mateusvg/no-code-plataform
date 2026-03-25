import React, { useState } from 'react';
import axios from 'axios';

export const Login = ({ onLogin }: { onLogin: (token: string) => void }) => {
  const [email, setEmail] = useState('admin@admin.com');
  const [password, setPassword] = useState('admin');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3000/auth/login', { email, password });
      onLogin(response.data.access_token);
    } catch (err) {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="login-card">
      <h1 style={{ textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.5rem' }}>NoCode Platform</h1>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Email</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="email@example.com"
          />
        </div>
        <div className="input-group">
          <label>Password</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="••••••••"
          />
        </div>
        {error && <p style={{ color: '#ef4444', fontSize: '0.875rem', marginBottom: '1rem' }}>{error}</p>}
        <button type="submit" className="btn">Login</button>
      </form>
      <div style={{ marginTop: '1.5rem', textAlign: 'center', color: '#71717a', fontSize: '0.875rem' }}>
        <p>Or continue with</p>
        <button 
          type="button" 
          className="btn" 
          style={{ background: '#27272a', marginTop: '0.5rem' }}
          disabled
        >
          Google (Coming Soon)
        </button>
      </div>
    </div>
  );
};
