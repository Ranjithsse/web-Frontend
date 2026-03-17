import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Download, Share2, Printer, CheckCircle } from 'lucide-react';
import Layout from '../components/Layout';
import caseService from '../services/CaseService';
import '../styles/Report.css';

const FinalReport = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const caseData = caseService.getCaseData();

    // In a real app, you'd fetch by ID if provided, otherwise use current session data
    const displayData = (id && id !== 'current') ? {
        patientName: id === '1' ? 'John Doe' : id === '2' ? 'Jane Smith' : id === '3' ? 'Robert Wilson' : id === '4' ? 'Michael Brown' : 'Emily Davis',
        age: id === '1' ? '45' : id === '2' ? '32' : id === '3' ? '58' : id === '4' ? '62' : '29',
        gender: (id === '2' || id === '5') ? 'Female' : 'Male',
        bloodGroup: 'A+',
        date: 'Mar 02, 2026',
        providerNotes: "Condition is stable. Recommended standard follow-up. Maintain current protocol.",
        riskScore: 12,
        riskLevel: 'Low',
        accuracy: 96.5,
        primaryMedication: 'ACE Inhibitors',
        interventionType: 'Non-Invasive',
        monitoringSchedule: 'Standard'
    } : caseData;

    return (
        <div className="report-root">
            <header className="step-header" style={{ backgroundColor: '#2563EB', color: 'white' }}>
                <button className="back-btn" onClick={() => navigate(-1)} style={{ color: 'white' }}>
                    <ArrowLeft size={24} />
                </button>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>Reports</h3>
            </header>

            <main className="report-scroll-content">
                <div className="report-content-padding">
                    <div className="report-top-row">
                        <h2 className="report-main-title">Health Report</h2>
                        <div className="report-actions">
                            <button className="icon-btn-muted" onClick={() => navigate('/download-report')}>
                                <Download size={24} />
                            </button>
                        </div>
                    </div>

                    <div className="report-card">
                        <div className="card-header">
                            <div className="hospital-brand">
                                <div className="mini-logo-card">HP</div>
                                <span className="brand-name">Health Monitor</span>
                            </div>
                            <div className="report-meta">
                                <span className="patient-id">PATIENT #{id || '1024'}</span>
                                <span className="report-date">{displayData.date || 'Jan 24, 2025'}</span>
                            </div>
                        </div>

                        <div className="divider"></div>

                        <section className="report-section">
                            <h4 className="section-label">Patient Info</h4>
                            <div className="info-grid">
                                <div className="info-item">
                                    <span className="label">Name:</span>
                                    <span className="value">{displayData.patientName || 'Robert Wilson'}</span>
                                </div>
                                <div className="info-item">
                                    <span className="label">Age:</span>
                                    <span className="value">{displayData.age || '45'}</span>
                                </div>
                                <div className="info-item">
                                    <span className="label">Gender:</span>
                                    <span className="value">{displayData.gender || 'Male'}</span>
                                </div>
                                <div className="info-item">
                                    <span className="label">Blood Group:</span>
                                    <span className="value">{displayData.bloodGroup || 'A+'}</span>
                                </div>
                            </div>
                        </section>

                        <section className="report-section">
                            <h4 className="section-label">AI Prediction</h4>
                            <div className={`prediction-box ${displayData.riskLevel?.toLowerCase() === 'low' ? 'success' : 'warning'}`}>
                                <div className="prediction-main">
                                    <span className="probability">98.2% Stability Probability</span>
                                    <span className="timeframe">(1-Year)</span>
                                </div>
                                <div className="risk-level">Risk Level: {displayData.riskLevel || 'Low'}</div>
                            </div>
                        </section>

                        <section className="report-section">
                            <h4 className="section-label">Clinical Plan</h4>
                            <div className="plan-items">
                                <div className="plan-item">
                                    <span className="plan-text">Protocol: </span>
                                    <span className="plan-value">{displayData.primaryMedication || 'ACE Inhibitors'}</span>
                                </div>
                                <div className="plan-item">
                                    <span className="plan-text">Intervention: </span>
                                    <span className="plan-value">{displayData.interventionType || 'Non-Invasive'}</span>
                                </div>
                                <div className="plan-item">
                                    <span className="plan-text">Monitoring: </span>
                                    <span className="plan-value">{displayData.monitoringSchedule || 'Standard'}</span>
                                </div>
                            </div>
                        </section>

                        <section className="report-section" style={{ marginBottom: 0 }}>
                            <h4 className="section-label">Provider Notes</h4>
                            <p className="provider-notes-text">
                                {displayData.providerNotes || "No provider notes available for this assessment."}
                            </p>
                        </section>
                    </div>

                    <div className="report-footer-actions">
                        <button className="gen-report-btn primary" onClick={() => navigate('/export-share')}>
                            Export & Share
                        </button>
                        <button className="gen-report-btn secondary" onClick={() => navigate('/home')}>
                            Back to Dashboard
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default FinalReport;
