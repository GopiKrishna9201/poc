import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios'; // import the axios instance
import './css/Login.css';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // ✅ Send login request to backend through gateway
      const response = await api.post('/auth/login', {
        username,
        password,
      });

      const { token, role } = response.data;

      // ✅ Store token, role, and expiry in localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
      localStorage.setItem('username', username);

      // ✅ Set expiry (24 hours from now)
      const expiryTime = new Date().getTime() + 24 * 60 * 60 * 1000;
      localStorage.setItem('tokenExpiry', expiryTime);

      console.log('Login success — Role:', role);

      // ✅ Redirect based on role
      if (role === 'ADMIN') {
        navigate('/dashboard');
      } else if (role === 'DOCTOR') {
        navigate('/dashboard');
      } else if (role === 'PATIENT') {
        navigate('/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Login failed:', error);
      alert('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-form-container">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />

          <button type="submit">Login</button>
          <p>
            Don't have an account? <a href="/register">Register</a>
          </p>
        </form>
      </div>
    </div>
  );
}
