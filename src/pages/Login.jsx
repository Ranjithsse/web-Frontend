import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/Auth.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        if (!email) {
            setError('Email is required');
            return;
        }
        if (!password) {
            setError('Password is required');
            return;
        }

        setLoading(true);
        // Simulation of API call
        setTimeout(() => {
            setLoading(false);
            // For now, just navigate to home
            navigate('/home');
        }, 1000);
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="logo-container">
                    <img src="/assets/logo.png" alt="HealthPredict" className="auth-logo" />
                </div>

                <h1 className="auth-title">Welcome Back</h1>
                <p className="auth-subtitle">Sign in to continue to HealthPredict</p>

                <form onSubmit={handleLogin} className="auth-form">
                    <div className="form-group">
                        <label className="input-label">Email Address</label>
                        <input
                            type="email"
                            className="auth-input"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label className="input-label">Password</label>
                        <input
                            type="password"
                            className="auth-input"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="auth-helper">
                        <Link to="/forgot-password" style={{ color: '#3B82F6', fontWeight: 'bold' }}>
                            Forgot Password?
                        </Link>
                    </div>

                    {error && <p className="error-message">{error}</p>}

                    <button type="submit" className="auth-button" disabled={loading}>
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <div className="auth-footer">
                    <span>Don't have an account? </span>
                    <Link to="/signup" style={{ color: '#2563EB', fontWeight: 'bold' }}>
                        Sign Up
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
