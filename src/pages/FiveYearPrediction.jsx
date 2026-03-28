import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import '../styles/FiveYearPrediction.css';
import caseService from '../services/CaseService';

const FiveYearPrediction = () => {
    const navigate = useNavigate();
    const caseData = caseService.getCaseData();

    const getProb = (val) => {
        if (!val) return 91.8;
        const num = parseFloat(val.toString().replace('%', ''));
        return isNaN(num) ? 91.8 : num;
    };

    const probability = getProb(caseData.fiveYearPrediction);
    const strokeDasharray = (probability / 100) * (2 * Math.PI * 90); // radius is 90

    return (
        <div className="five-year-prediction-root">
            <header className="step-header">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ChevronLeft size={24} />
                </button>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>AI Prediction</h3>
            </header>

            <main className="outlook-scroll-content">
                <div className="outlook-main">
                    <div className="prediction-badge">AI PREDICTION</div>

                    <h1 className="outlook-title">5-Year Prognosis</h1>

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

                    <div className="outlook-details-card">
                        <h2 className="outlook-card-title">Long-Term Outlook</h2>
                        <p className="outlook-card-description">
                            {caseData.fiveYearInsight || "Long-term stability remains good. Regular maintenance is crucial based on patient profile."}
                        </p>
                    </div>

                    <div className="prediction-footer-row">
                        <button className="footer-btn-back" onClick={() => navigate(-1)}>
                            Back
                        </button>
                        <button className="footer-btn-next" onClick={() => navigate('/risk-score')}>
                            View Risk Analysis
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default FiveYearPrediction;
