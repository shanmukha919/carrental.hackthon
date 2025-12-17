import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import './Auth.css';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Simulate backend delay
        setTimeout(() => {
            try {
                const users = JSON.parse(localStorage.getItem('users') || '[]');

                // For testing purposes, add a default admin if not exists (optional, but helpful)
                const adminUser = { email: 'admin@rentcar.com', password: 'admin', role: 'ADMIN', name: 'Admin', id: 'admin1' };
                if (!users.find(u => u.email === adminUser.email)) users.push(adminUser);

                const user = users.find(u => u.email === formData.email && u.password === formData.password);

                if (user) {
                    localStorage.setItem('user', JSON.stringify(user));
                    if (user.role === 'ADMIN') {
                        navigate('/admin/dashboard');
                    } else {
                        navigate('/');
                    }
                } else {
                    setError('Invalid email or password');
                }
            } catch (err) {
                setError('Login failed. Please try again.');
            } finally {
                setLoading(false);
            }
        }, 1500);
    };

    return (
        <div className="auth-container fade-in">
            <div className="auth-card card">
                <div className="text-center">
                    <h2 className="text-primary" style={{ marginBottom: '0.5rem' }}>Welcome Back</h2>
                    <p className="text-muted" style={{ marginBottom: '2rem' }}>Login to your account</p>
                </div>
                {error && <div className="error-message">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                            type="email"
                            className="form-input"
                            placeholder="name@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-input"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                    <div className="text-center mt-2">
                        <span className="text-muted">Don't have an account? </span>
                        <span onClick={() => navigate('/signup')} style={{ cursor: 'pointer', color: 'var(--primary-color)' }}>Sign Up</span>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
