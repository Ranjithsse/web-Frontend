import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Lock, FileText } from 'lucide-react';
import Layout from '../components/Layout';
import '../styles/Legal.css';

const Legal = () => {
    const navigate = useNavigate();

    return (
        <Layout>
            <div className="legal-container">
                <header className="legal-header">
                    <button className="back-btn" onClick={() => navigate('/profile')}>
                        <ArrowLeft size={24} />
                    </button>
                    <h2>Legal & Privacy</h2>
                </header>

                <div className="legal-content">
                    <h1>Legal & Ethics</h1>

                    {/* Liability Statement */}
                    <div className="legal-section">
                        <div className="legal-icon-container">
                            <ShieldCheck size={32} />
                        </div>
                        <div className="section-info">
                            <h3>Liability Statement</h3>
                            <p>
                                Health Monitor Prediction is a support tool. The treating clinician
                                maintains full responsibility for all medical decisions and outcomes.
                            </p>
                        </div>
                    </div>

                    {/* Data Privacy */}
                    <div className="legal-section">
                        <div className="legal-icon-container">
                            <Lock size={32} />
                        </div>
                        <div className="section-info">
                            <h3>Data Privacy</h3>
                            <p>
                                Patient data is processed using end-to-end encryption and stored
                                in HIPAA-compliant servers. Data is retained for 7 years.
                            </p>
                        </div>
                    </div>

                    {/* Algorithm Transparency */}
                    <div className="legal-section">
                        <div className="legal-icon-container">
                            <FileText size={32} />
                        </div>
                        <div className="section-info">
                            <h3>Algorithm Transparency</h3>
                            <p>
                                The prediction model (v2.4) was trained on a dataset of 54,000 cases
                                with a verified accuracy of 96.5% (AUC 0.94).
                            </p>
                        </div>
                    </div>

                    <button
                        className="back-footer-btn"
                        onClick={() => navigate('/profile')}
                    >
                        Back
                    </button>
                </div>
            </div>
        </Layout>
    );
};

export default Legal;
