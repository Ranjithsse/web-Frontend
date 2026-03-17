import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, AlertTriangle, Check } from 'lucide-react';
import '../styles/RiskFactors.css';

const RiskFactors = () => {
    const navigate = useNavigate();

    const factors = [
        {
            id: 'smoking',
            name: 'Smoking History',
            description: 'Patient is a light smoker. Increases cardiovascular risk.',
            status: 'warning'
        },
        {
            id: 'bmi',
            name: 'BMI (24.5)',
            description: 'Healthy weight range reduces metabolic risk.',
            status: 'success'
        },
        {
            id: 'bp',
            name: 'Blood Pressure',
            description: 'Stage 1 hypertension is managed with medication.',
            status: 'success'
        }
    ];

    return (
        <div className="risk-factors-root">
            <header className="step-header">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ChevronLeft size={24} />
                </button>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>AI Prediction</h3>
            </header>

            <main className="factors-scroll-content">
                <div className="factors-main">
                    <h1 className="factors-title">Key Risk Factors</h1>
                    <p className="factors-subtitle">Contributors to risk score</p>

                    {factors.map((factor) => (
                        <div key={factor.id} className="factor-card">
                            <div className="factor-icon-wrapper">
                                {factor.status === 'warning' ? (
                                    <AlertTriangle color="#D97706" size={24} />
                                ) : (
                                    <Check color="#22C55E" size={24} />
                                )}
                            </div>
                            <div className="factor-info">
                                <h2 className="factor-name">{factor.name}</h2>
                                <p className="factor-desc">{factor.description}</p>
                            </div>
                        </div>
                    ))}

                    <button
                        className="explain-btn"
                        onClick={() => navigate('/model-confidence')}
                    >
                        View AI Explainability
                    </button>
                </div>
            </main>
        </div>
    );
};

export default RiskFactors;
