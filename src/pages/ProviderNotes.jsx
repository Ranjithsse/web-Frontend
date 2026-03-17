import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import caseService from '../services/CaseService';
import '../styles/ProviderNotes.css';

const ProviderNotes = () => {
    const navigate = useNavigate();
    const [notes, setNotes] = useState('');

    const handleGenerateReport = () => {
        caseService.update({ providerNotes: notes });
        navigate('/report/current');
    };

    return (
        <div className="provider-notes-root">
            <header className="step-header">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ChevronLeft size={24} />
                </button>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>Recommendations</h3>
            </header>

            <main className="provider-notes-scroll-content">
                <div className="provider-notes-main">
                    <h1 className="provider-notes-title">Provider Notes</h1>
                    <p className="provider-notes-subtitle">
                        Add final observations before report generation.
                    </p>

                    <div className="notes-card">
                        <textarea
                            className="notes-input"
                            placeholder="Enter clinical decisions, patient consent n..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                        />
                    </div>

                    <button
                        className="generate-report-btn"
                        onClick={handleGenerateReport}
                    >
                        Generate Final Report
                    </button>
                </div>
            </main>
        </div>
    );
};

export default ProviderNotes;
