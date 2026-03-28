import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/Auth.css';
import api from '../services/api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setEmailError(false);
        setPasswordError(false);

        // 3. Empty Field Check
        if (!email || !password) {
            setError('Please fill all required fields.');
            if (!email) setEmailError(true);
            if (!password) setPasswordError(true);
            return;
        }

        // 1. Email Address Validation
        if (!email.endsWith('@gmail.com')) {
            setError('Please enter a valid Gmail address (example@gmail.com).');
            setEmailError(true);
            return;
        }

        // 2. Password Validation
        if (password.length < 8) {
            setError('Password must be at least 8 characters.');
            setPasswordError(true);
            return;
        }

        setLoading(true);
        try {
            const response = await api.post('login/', {
                email,
                password
            });
            
            // Store the token
            localStorage.setItem('token', response.data.access);
            localStorage.setItem('user', JSON.stringify(response.data.user || { email }));
            
            setLoading(false);
            // 7. Success
            alert('Login Successful');
            navigate('/home');
        } catch (err) {
            setLoading(false);
            const backendError = err.response?.data?.error;
            
            // 4. Wrong Password Handling & 5. Invalid Login
            if (backendError === 'Incorrect password. Please try again.') {
                setError('Incorrect password. Please try again.');
                setPasswordError(true);
            } else if (backendError === 'Invalid email or password.') {
                setError('Invalid email or password.');
                setEmailError(true);
                setPasswordError(true);
            } else {
                setError(backendError || 'Login failed. Please check your credentials.');
            }
            console.error('Login error:', err);
        }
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
                            className={`auth-input ${emailError ? 'error-input' : ''}`}
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                if (emailError) setEmailError(false);
                            }}
                        />
                    </div>

                    <div className="form-group">
                        <label className="input-label">Password</label>
                        <input
                            type="password"
                            className={`auth-input ${passwordError ? 'error-input' : ''}`}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                if (passwordError) setPasswordError(false);
                            }}
                        />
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
