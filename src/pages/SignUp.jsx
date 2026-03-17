import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/Auth.css';

const SignUp = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSignUp = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.username || !formData.email || !formData.password) {
            setError('All fields are required');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        // Simulation of API call
        setTimeout(() => {
            setLoading(false);
            navigate('/login');
        }, 1000);
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="logo-container">
                    <img src="/assets/logo.png" alt="HealthPredict" className="auth-logo" />
                </div>

                <h1 className="auth-title">Create Account</h1>
                <p className="auth-subtitle">Sign up to get started with HealthPredict</p>

                <form onSubmit={handleSignUp} className="auth-form">
                    <div className="form-group">
                        <label className="input-label">Full Name</label>
                        <input
                            name="username"
                            type="text"
                            className="auth-input"
                            placeholder="Enter your full name"
                            value={formData.username}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="input-label">Email Address</label>
                        <input
                            name="email"
                            type="email"
                            className="auth-input"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="input-label">Password</label>
                        <input
                            name="password"
                            type="password"
                            className="auth-input"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="input-label">Confirm Password</label>
                        <input
                            name="confirmPassword"
                            type="password"
                            className="auth-input"
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                        />
                    </div>

                    {error && <p className="error-message">{error}</p>}

                    <button type="submit" className="auth-button" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>

                <div className="auth-footer">
                    <span>Already have an account? </span>
                    <Link to="/login" style={{ color: '#2563EB', fontWeight: 'bold' }}>
                        Sign In
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
