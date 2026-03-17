import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User as UserIcon, Settings as SettingsIcon, CheckCircle, Trash2 } from 'lucide-react';
import Layout from '../components/Layout';
import '../styles/ProfileSettings.css';

const ProfileSettings = () => {
    const navigate = useNavigate();

    // State management for form items
    const [settings, setSettings] = useState({
        emailNotifications: true,
        predictionSensitivity: 'Standard (Balanced)',
        showConfidenceIntervals: true,
        includeExperimentalModels: false
    });

    const handleCheckboxChange = (e) => {
        const { name, checked } = e.target;
        setSettings(prev => ({
            ...prev,
            [name]: checked
        }));
    };

    const handleSelectChange = (e) => {
        const { name, value } = e.target;
        setSettings(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleDeleteAccount = () => {
        navigate('/delete-account');
    };

    return (
        <Layout>
            <div className="profile-settings-container">
                <header className="settings-header">
                    <button className="back-btn" onClick={() => navigate('/profile')}>
                        <ArrowLeft size={20} />
                    </button>
                    <h2>Settings</h2>
                </header>

                {/* Account & Practice */}
                <section className="settings-section">
                    <div className="section-header">
                        <UserIcon className="section-header-icon" size={24} />
                        <h3>Account & Practice</h3>
                    </div>
                    <div className="section-content">
                        <div className="setting-item">
                            <div className="setting-info">
                                <span className="setting-title">Email Notifications</span>
                                <span className="setting-description">Daily summaries & high risk alerts</span>
                            </div>
                            <input
                                type="checkbox"
                                name="emailNotifications"
                                className="custom-checkbox"
                                checked={settings.emailNotifications}
                                onChange={handleCheckboxChange}
                            />
                        </div>
                    </div>
                </section>

                {/* AI Model Configuration */}
                <section className="settings-section">
                    <div className="section-header">
                        <SettingsIcon className="section-header-icon" size={24} />
                        <h3>AI Model Configuration</h3>
                    </div>
                    <div className="section-content">
                        <div className="form-group">
                            <label>Prediction Sensitivity</label>
                            <select
                                name="predictionSensitivity"
                                className="form-select"
                                value={settings.predictionSensitivity}
                                onChange={handleSelectChange}
                            >
                                <option>Standard (Balanced)</option>
                                <option>High Sensitivity (Lower False Negatives)</option>
                                <option>High Specificity (Lower False Positives)</option>
                            </select>
                            <span className="form-hint">Adjusts the threshold for risk categorization.</span>
                        </div>

                        <div className="setting-item">
                            <div className="setting-info">
                                <span className="setting-title">Show Confidence Intervals</span>
                            </div>
                            <input
                                type="checkbox"
                                name="showConfidenceIntervals"
                                className="custom-checkbox"
                                checked={settings.showConfidenceIntervals}
                                onChange={handleCheckboxChange}
                            />
                        </div>

                        <div className="setting-item">
                            <div className="setting-info">
                                <span className="setting-title">Include Experimental Models</span>
                            </div>
                            <input
                                type="checkbox"
                                name="includeExperimentalModels"
                                className="custom-checkbox"
                                checked={settings.includeExperimentalModels}
                                onChange={handleCheckboxChange}
                            />
                        </div>
                    </div>
                </section>

                {/* Security Zone */}
                <section className="settings-section">
                    <div className="section-header">
                        <CheckCircle className="section-header-icon" size={24} />
                        <h3>Security Zone</h3>
                    </div>
                    <div className="section-content">
                        <span className="security-hint">Manage your account security and data retention policies.</span>
                        <button className="delete-account-btn" onClick={handleDeleteAccount}>
                            <Trash2 size={18} />
                            Delete Account
                        </button>
                    </div>
                </section>
            </div>
        </Layout>
    );
};

export default ProfileSettings;
