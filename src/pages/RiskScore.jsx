import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ShieldCheck } from 'lucide-react';
import '../styles/RiskScore.css';
import caseService from '../services/CaseService';

const RiskScore = () => {
    const navigate = useNavigate();
    const caseData = caseService.getCaseData();

    // Map risk levels
    const getRiskColor = (level) => {
        const l = level?.toLowerCase();
        if (l === 'low') return 'low';
        if (l === 'high') return 'critical';
        return 'moderate';
    };

    const risks = [
        { name: 'Biological Risk', status: caseData.riskLevel || 'Low', score: parseInt(caseData.riskScore || 12) + 15, color: getRiskColor(caseData.riskLevel), fill: caseData.riskLevel === 'Low' ? 'fill-green' : 'fill-amber' },
        { name: 'Lifestyle Risk', status: 'Low', score: 15, color: 'low', fill: 'fill-green' },
        { name: 'Genetic Risk', status: 'Low', score: 10, color: 'low', fill: 'fill-green' }
    ];

    return (
        <div className="risk-score-root">
            <header className="step-header">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ChevronLeft size={24} />
                </button>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>AI Prediction</h3>
            </header>

            <main className="risk-scroll-content">
                <div className="risk-main">
                    <h1 className="risk-title">Composite Risk Score</h1>

                    <div className="risk-indicator-circle">
                        <ShieldCheck color="#22C55E" size={48} />
                    </div>

                    <h2 className="risk-status">{caseData.riskLevel || 'Low'} Risk</h2>
                    <p className="risk-score-label">Score: {caseData.riskScore || '12'}/100</p>

                    <div className="risk-details-card">
                        {risks.map((risk, index) => (
                            <div key={index} className="risk-detail-item">
                                <div className="risk-detail-header">
                                    <span className="risk-detail-name">{risk.name}</span>
                                    <span className={`risk-detail-value ${risk.color}`}>{risk.status}</span>
                                </div>
                                <div className="risk-progress-bar">
                                    <div
                                        className={`risk-progress-fill ${risk.fill}`}
                                        style={{ width: `${risk.score}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        className="analyze-factors-btn"
                        onClick={() => navigate('/risk-factors')}
                    >
                        Analyze Risk Factors
                    </button>
                </div>
            </main>
        </div>
    );
};

export default RiskScore;
