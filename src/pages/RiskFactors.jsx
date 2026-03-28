import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, AlertTriangle, Check } from 'lucide-react';
import '../styles/RiskFactors.css';
import caseService from '../services/CaseService';

const RiskFactors = () => {
    const navigate = useNavigate();
    const caseData = caseService.getCaseData();
    const riskFactors = caseData.explainability?.riskFactors || [];

    const defaultFactors = [
        {
            id: 'smoking',
            name: 'Smoking Status',
            description: `Patient is a ${caseData.smokingStatus || 'non-smoker'}.`,
            status: caseData.smokingStatus?.includes('smoker') && !caseData.smokingStatus?.includes('Non') ? 'warning' : 'success'
        },
        {
            id: 'bmi',
            name: `BMI (${caseData.bmi || '24.5'})`,
            description: parseFloat(caseData.bmi) > 25 ? 'Slightly elevated BMI' : 'Healthy weight range reduces metabolic risk.',
            status: parseFloat(caseData.bmi) > 25 ? 'warning' : 'success'
        },
        {
            id: 'bp',
            name: 'Blood Pressure',
            description: `${caseData.bpCategory || 'Normal'} blood pressure.`,
            status: caseData.bpCategory === 'Normal' ? 'success' : 'warning'
        }
    ];

    const factors = riskFactors.length > 0 ? riskFactors.map((f, i) => ({
        id: `rf-${i}`,
        name: f.title,
        description: f.description,
        status: f.type === 'warning' ? 'warning' : 'success'
    })) : defaultFactors;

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
