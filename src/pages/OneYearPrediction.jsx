import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, CheckCircle } from 'lucide-react';
import '../styles/OneYearPrediction.css';
import caseService from '../services/CaseService';

const OneYearPrediction = () => {
    const navigate = useNavigate();
    const caseData = caseService.getCaseData();
    
    // Parse percentage string (e.g., "98.2%") or use default
    const getProb = (val) => {
        if (!val) return 98.2;
        const num = parseFloat(val.toString().replace('%', ''));
        return isNaN(num) ? 98.2 : num;
    };

    const probability = getProb(caseData.oneYearPrediction);
    const strokeDasharray = (probability / 100) * (2 * Math.PI * 90); // radius is 90

    return (
        <div className="one-year-prediction-root">
            <header className="step-header">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ChevronLeft size={24} />
                </button>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>AI Prediction</h3>
            </header>

            <main className="outlook-scroll-content">
                <div className="outlook-main">
                    <div className="prediction-badge">AI PREDICTION</div>

                    <h1 className="outlook-title">1-Year Health Outlook</h1>

                    <div className="circular-progress-container">
                        <svg className="progress-svg" width="220" height="220" viewBox="0 0 200 200">
                            <circle
                                className="progress-circle-bg"
                                cx="100"
                                cy="100"
                                r="90"
                            />
                            <circle
                                className="progress-circle-fill"
                                cx="100"
                                cy="100"
                                r="90"
                                strokeDasharray={`${strokeDasharray} 565`}
                            />
                        </svg>
                        <div className="progress-labels">
                            <span className="probability-text">{probability}%</span>
                            <span className="probability-label">STABILITY PROBABILITY</span>
                        </div>
                    </div>

                    <div className="prognosis-card">
                        <div className="prognosis-icon-wrapper">
                            <CheckCircle color="#10B981" size={28} />
                        </div>
                        <div className="prognosis-info">
                            <h2 className="prognosis-status">
                                {caseData.oneYearRisk === 'Low' ? 'Excellent Prognosis' : (caseData.oneYearRisk === 'High' ? 'Critical Outlook' : 'Stable Prognosis')}
                            </h2>
                            <p className="prognosis-description">
                                {caseData.oneYearInsight || "Short-term stability probability is high based on current vitals and patient health."}
                            </p>
                        </div>
                    </div>

                    <button className="view-prognosis-btn" onClick={() => navigate('/three-year-prediction')}>
                        View 3-Year Prognosis
                    </button>
                </div>
            </main>
        </div>
    );
};

export default OneYearPrediction;
