import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Calendar } from 'lucide-react';
import '../styles/PatientOutcome.css';

const PatientOutcome = () => {
    const navigate = useNavigate();
    const [healthStatus, setHealthStatus] = useState('Successful Recovery');
    const [followUpDate, setFollowUpDate] = useState('');
    const [complications, setComplications] = useState('');

    const handleBack = () => navigate(-1);
    const handleSave = () => {
        // Save to localStorage for demo persistence
        localStorage.setItem(`patient_outcome_1022`, healthStatus);

        console.log('Outcome Saved:', { healthStatus, followUpDate, complications });
        navigate('/cases');
    };

    return (
        <div className="outcome-root">
            <header className="outcome-header">
                <button className="back-btn" onClick={handleBack}>
                    <ArrowLeft size={24} />
                </button>
                <h3 className="header-title">Reports</h3>
            </header>

            <main className="outcome-main">
                <div className="outcome-content">
                    <h1 className="page-title">Patient Outcome</h1>
                    <p className="page-subtitle">Record actual clinical outcome for AI training.</p>

                    <div className="outcome-card">
                        <div className="card-header">
                            <h3 className="patient-info-header">Patient #P-1022 (Michael Brown)</h3>
                        </div>

                        <div className="divider" />

                        <div className="form-group">
                            <label className="input-label">Health Status</label>
                            <div className="dropdown-container">
                                <select
                                    className="status-select"
                                    value={healthStatus}
                                    onChange={(e) => setHealthStatus(e.target.value)}
                                >
                                    <option value="Successful Recovery">Successful Recovery</option>
                                    <option value="Stable Condition">Stable Condition</option>
                                    <option value="Condition Declined">Condition Declined</option>
                                    <option value="Complications Arising">Complications Arising</option>
                                </select>
                                <ChevronDown size={20} className="dropdown-icon" />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="input-label">Follow-up Date</label>
                            <div className="date-input-container">
                                <input
                                    type="date"
                                    className="date-input"
                                    value={followUpDate}
                                    onChange={(e) => setFollowUpDate(e.target.value)}
                                />
                                <Calendar size={20} className="calendar-icon" />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="input-label">Complications</label>
                            <textarea
                                className="complications-input"
                                placeholder="None observed..."
                                value={complications}
                                onChange={(e) => setComplications(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </main>

            <footer className="outcome-footer">
                <button className="save-btn" onClick={handleSave}>
                    Save Outcome
                </button>
            </footer>
        </div>
    );
};

export default PatientOutcome;
