import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import '../styles/ModelConfidenceDetails.css';

import caseService from '../services/CaseService';

const ModelConfidenceDetails = () => {
    const navigate = useNavigate();
    const caseData = caseService.getCaseData();
    const featureImportance = caseData.explainability?.featureImportance || {
        'age': 0.25,
        'blood_pressure': 0.35,
        'glucose_level': 0.40,
        'smoking': -0.15,
        'activity': 0.20,
        'tissue_density': 0.18,
        'calcification': -0.12
    };

    const features = Object.entries(featureImportance).map(([name, value]) => ({
        name: name.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
        value: Math.abs(parseFloat(value) * 100),
        type: parseFloat(value) >= 0 ? 'positive' : 'negative'
    })).sort((a, b) => b.value - a.value);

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
