import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, ShieldAlert } from 'lucide-react';
import '../styles/Recommendations.css';

const Recommendations = () => {
    const navigate = useNavigate();

    const handleBack = () => navigate(-1);
    const handleAddNotes = () => navigate('/provider-notes');

    return (
        <div className="recommendations-root">
            <header className="recommendations-header">
                <button className="back-btn" onClick={handleBack}>
                    <ArrowLeft size={24} />
                </button>
                <h3 className="header-title">Recommendations</h3>
            </header>

            <main className="recommendations-main">
                <div className="recommendations-content">
                    <div className="section-header-row red">
                        <AlertTriangle size={24} className="section-icon" />
                        <h2 className="section-title">Contraindications</h2>
                    </div>

                    <div className="advisory-card critical">
                        <div className="advisory-body">
                            <h4 className="advisory-title">Smoking Advisory</h4>
                            <p className="advisory-text">
                                Patient must cease smoking to maintain predicted health outcomes.
                            </p>
                        </div>
                    </div>

                    <div className="advisory-card standard">
                        <div className="advisory-body">
                            <h4 className="advisory-title">Drug Interactions</h4>
                            <p className="advisory-text">
                                Potential interaction with current blood pressure medication. Monitor potassium levels.
                            </p>
                        </div>
                    </div>

                    <div className="action-container">
                        <button className="add-notes-btn" onClick={handleAddNotes}>
                            Add Clinical Notes
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Recommendations;
