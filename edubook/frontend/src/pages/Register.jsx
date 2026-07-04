import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await API.post('/auth/register', form);
      login(res.data);
      navigate(res.data.role === 'tutor' ? '/tutor-dashboard' : '/tutors');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-logo">📚</div>
        <h2>Create Account</h2>
        <p className="auth-sub">Join EduBook today</p>
        {error && <div className="error-msg">{error}</div>}
        <input name="name" type="text" placeholder="Full Name" value={form.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <div className="role-select">
          <label>I am a:</label>
          <div className="role-buttons">
            <button type="button" className={form.role === 'student' ? 'role-btn active' : 'role-btn'} onClick={() => setForm({ ...form, role: 'student' })}>👨‍🎓 Student</button>
            <button type="button" className={form.role === 'tutor' ? 'role-btn active' : 'role-btn'} onClick={() => setForm({ ...form, role: 'tutor' })}>👨‍🏫 Tutor</button>
          </div>
        </div>
        <button type="submit">Create Account</button>
        <p>Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}
