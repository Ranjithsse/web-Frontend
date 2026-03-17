import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, AlertCircle } from 'lucide-react';
import '../styles/ClinicalRecommendations.css';

const ClinicalRecommendations = () => {
    const navigate = useNavigate();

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
                        <h2 className="section-header-title">Contraindications</h2>
                    </div>

                    <div className="reco-card warning">
                        <h3 className="reco-card-title">Smoking Advisory</h3>
                        <p className="reco-card-desc">
                            Patient must cease smoking to maintain predicted health outcomes.
                        </p>
                    </div>

                    <div className="reco-card standard">
                        <h3 className="reco-card-title">Drug Interactions</h3>
                        <p className="reco-card-desc">
                            Potential interaction with current blood pressure medication. Monitor potassium levels.
                        </p>
                    </div>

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
