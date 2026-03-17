import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Database } from 'lucide-react';
import '../styles/PredictionAccuracy.css';

const PredictionAccuracy = () => {
    const navigate = useNavigate();

    return (
        <div className="accuracy-root">
            <header className="step-header">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ChevronLeft size={24} />
                </button>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>AI Prediction</h3>
            </header>

            <main className="accuracy-scroll-content">
                <div className="accuracy-main">
                    <h1 className="accuracy-title">Model Confidence</h1>

                    <div className="accuracy-card">
                        <div className="accuracy-icon-container">
                            <Database color="#1D4ED8" size={40} />
                        </div>

                        <h2 className="accuracy-percentage">96.5%</h2>
                        <p className="accuracy-label">Prediction Accuracy</p>

                        <div className="dataset-info-box">
                            <p className="dataset-info-text">
                                Based on a dataset of 15,420 similar clinical cases.
                            </p>
                        </div>
                    </div>

                    <button
                        className="recommendations-btn"
                        onClick={() => navigate('/clinical-recommendations')}
                    >
                        View Clinical Recommendations
                    </button>
                </div>
            </main>
        </div>
    );
};

export default PredictionAccuracy;
