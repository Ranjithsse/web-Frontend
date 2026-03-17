import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import '../styles/ModelConfidenceDetails.css';

const ModelConfidenceDetails = () => {
    const navigate = useNavigate();

    const features = [
        { name: 'Blood Pressure', value: 35, type: 'positive' },
        { name: 'Cholesterol', value: 18, type: 'positive' },
        { name: 'Smoking', value: 18, type: 'negative' },
        { name: 'Diabetes', value: 15, type: 'negative' },
        { name: 'Activity', value: 20, type: 'positive' }
    ];

    return (
        <div className="confidence-details-root">
            <header className="step-header">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ChevronLeft size={24} />
                </button>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>AI Prediction</h3>
            </header>

            <main className="confidence-scroll-content">
                <div className="confidence-main">
                    <h1 className="confidence-title">Why this prediction?</h1>
                    <p className="confidence-subtitle">SHAP Feature Importance</p>

                    <div className="feature-card">
                        <div className="feature-card-header">
                            <h2 className="feature-card-title">Feature Contribution</h2>
                        </div>

                        <div className="chart-container">
                            {/* Grid lines */}
                            <div className="chart-grid-axis" />
                            <div className="chart-grid-line" style={{ left: '27%' }} />
                            <div className="chart-grid-line" style={{ left: '63%' }} />
                            <div className="chart-grid-line" style={{ left: '80%' }} />
                            <div className="chart-grid-line" style={{ left: '98%' }} />

                            {features.map((feature, index) => (
                                <div key={index} className="chart-row">
                                    <div className="chart-label">{feature.name}</div>
                                    <div className="chart-bar-area">
                                        <div
                                            className={`chart-bar ${feature.type === 'positive' ? 'bar-positive' : 'bar-negative'}`}
                                            style={{ width: `${feature.value}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <p className="chart-footer-text">
                            Positive values increase health probability. Negative values decrease it.
                        </p>
                    </div>

                    <button
                        className="model-confidence-btn"
                        onClick={() => navigate('/prediction-accuracy')}
                    >
                        Model Confidence
                    </button>
                </div>
            </main>
        </div>
    );
};

export default ModelConfidenceDetails;
