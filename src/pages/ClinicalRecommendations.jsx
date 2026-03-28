import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, AlertCircle } from 'lucide-react';
import '../styles/ClinicalRecommendations.css';

import caseService from '../services/CaseService';

const ClinicalRecommendations = () => {
    const navigate = useNavigate();
    const caseData = caseService.getCaseData();
    const recommendations = caseData.clinicalRecommendations || [
        "Patient must cease smoking to maintain predicted health outcomes.",
        "Potential interaction with current blood pressure medication. Monitor potassium levels."
    ];

    return (
        <div className="recommendations-root">
            <header className="step-header">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ChevronLeft size={24} />
                </button>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>Recommendations</h3>
            </header>

            <main className="recommendations-scroll-content">
                <div className="recommendations-main">
                    <div className="section-header-warning">
                        <AlertCircle color="#DC2626" size={24} />
                        <h2 className="section-header-title">Clinical Advice</h2>
                    </div>

                    {recommendations.map((reco, index) => (
                        <div key={index} className={`reco-card ${index === 0 ? 'warning' : 'standard'}`}>
                            <h3 className="reco-card-title">Recommendation {index + 1}</h3>
                            <p className="reco-card-desc">{reco}</p>
                        </div>
                    ))}

                    <button
                        className="add-notes-btn"
                        onClick={() => navigate('/provider-notes')}
                    >
                        Add Clinical Notes
                    </button>
                </div>
            </main>
        </div>
    );
};

export default ClinicalRecommendations;
