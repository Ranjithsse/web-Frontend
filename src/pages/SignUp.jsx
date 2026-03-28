import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/Auth.css';
import api from '../services/api';

const SignUp = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        hospitalName: '',
        specialization: '',
        email: '',
        password: '',
        agreeToTerms: false
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({ 
            ...formData, 
            [name]: type === 'checkbox' ? checked : value 
        });
    };

    const handleSignUp = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.fullName || !formData.email || !formData.password || !formData.hospitalName || !formData.specialization) {
            setError('All fields are required');
            return;
        }

        if (!/^[a-zA-Z\s]+$/.test(formData.fullName)) {
            setError('Full Name should contain only letters.');
            return;
        }

        const emailPattern = /^[a-zA-Z0-9._%+-]+@(gmail\.com|saveetha\.com)$/;
        if (!emailPattern.test(formData.email)) {
            setError('Please enter a valid Gmail (@gmail.com) or Saveetha (@saveetha.com) address.');
            return;
        }

        if (formData.password.length < 8) {
            setError('Password must be at least 8 characters long');
            return;
        }

        const hasUppercase = /[A-Z]/.test(formData.password);
        const hasNumber = /[0-9]/.test(formData.password);
        const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(formData.password);

        if (!hasUppercase || !hasNumber || !hasSpecial) {
            setError('Password must contain at least one uppercase letter, one number, and one special character');
            return;
        }

        if (!formData.agreeToTerms) {
            setError('Please accept Terms and Conditions.');
            return;
        }

        setLoading(true);
        try {
            // Using email as username as per Django configuration common practice
            await api.post('signup/', {
                username: formData.email,
                email: formData.email,
                password: formData.password,
                full_name: formData.fullName,
                hospital_name: formData.hospitalName,
                specialization: formData.specialization,
                role: 'PROVIDER'
            });
            setLoading(false);
            alert('Signup Successful');
            navigate('/login');
        } catch (err) {
            setLoading(false);
            setError(err.response?.data?.error || 'Registration failed. Please check your details.');
            console.error('Signup error:', err);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="logo-container">
                    <img src="/assets/logo.png" alt="HealthPredict" className="auth-logo" />
                </div>

                <h1 className="auth-title">Create Account</h1>
                <p className="auth-subtitle">Join thousands of healthcare professionals</p>

                <form onSubmit={handleSignUp} className="auth-form">
                    <div className="form-group">
                        <label className="input-label">Full Name</label>
                        <input
                            name="fullName"
                            type="text"
                            className="auth-input"
                            placeholder="Dr. John Doe"
                            value={formData.fullName}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="input-label">Hospital / Medical Center</label>
                        <input
                            name="hospitalName"
                            type="text"
                            className="auth-input"
                            placeholder="City Medical Center"
                            value={formData.hospitalName}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="input-label">Specialization</label>
                        <input
                            name="specialization"
                            type="text"
                            className="auth-input"
                            placeholder="e.g. Cardiology, Internal Medicine"
                            value={formData.specialization}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="input-label">Email Address</label>
                        <input
                            name="email"
                            type="email"
                            className="auth-input"
                            placeholder="provider@hospital.com"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group password-group">
                        <label className="input-label">Password</label>
                        <div className="password-input-wrapper">
                            <input
                                name="password"
                                type={showPassword ? "text" : "password"}
                                className="auth-input"
                                placeholder="Create a password"
                                value={formData.password}
                                onChange={handleChange}
                            />
                            <button 
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? '👁️' : '👁️'} 
                            </button>
                        </div>
                    </div>

                    <div className="checkbox-group">
                        <input
                            name="agreeToTerms"
                            type="checkbox"
                            id="agreeToTerms"
                            className="custom-checkbox"
                            checked={formData.agreeToTerms}
                            onChange={handleChange}
                        />
                        <label htmlFor="agreeToTerms" className="checkbox-label">
                            I agree to the Terms of Service and Privacy Policy. I understand this is a clinical decision support tool.
                        </label>
                    </div>

                    {error && <p className="error-message">{error}</p>}

                    <button type="submit" className="auth-button" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Create Account'}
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
