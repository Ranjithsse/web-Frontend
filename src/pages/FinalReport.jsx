import React, { useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Download, Share2, Printer, CheckCircle } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import Layout from '../components/Layout';
import caseService from '../services/CaseService';
import '../styles/Report.css';

const FinalReport = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const caseData = caseService.getCaseData();
    const reportRef = useRef();
    const [displayData, setDisplayData] = React.useState(caseService.getCaseData());
    const [loading, setLoading] = React.useState(false);

    React.useEffect(() => {
        const loadCase = async () => {
            if (id && id !== 'current') {
                try {
                    setLoading(true);
                    const data = await caseService.fetchCaseById(id);
                    setDisplayData(data);
                    setLoading(false);
                } catch (error) {
                    console.error('Error fetching report:', error);
                    setLoading(false);
                }
            } else {
                setDisplayData(caseService.getCaseData());
            }
        };
        loadCase();
    }, [id]);

    const handleDownload = async () => {
        const element = reportRef.current;
        if (!element) return;

        try {
            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                logging: false,
                backgroundColor: '#ffffff'
            });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });

            const imgProps = pdf.getImageProperties(imgData);
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            const fileName = `${displayData.patientName || 'Report'}_${displayData.patientId || id || 'Details'}.pdf`.replace(/\s+/g, '_');
            pdf.save(fileName);
        } catch (error) {
            console.error('Error generating PDF:', error);
        }
    };

    const handleExportAndShare = async () => {
        await handleDownload();
        navigate('/download-complete');
    };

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
                            <button className="icon-btn-muted" onClick={handleDownload} title="Download PDF">
                                <Download size={24} />
                            </button>
                        </div>
                    </div>

                    <div className="report-card" ref={reportRef}>
                        <div className="card-header">
                            <div className="hospital-brand">
                                <div className="mini-logo-card">HP</div>
                                <span className="brand-name">Health Monitor</span>
                            </div>
                            <div className="report-meta">
                                <span className="patient-id">PATIENT #{displayData.patientId || id || '1024'}</span>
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
                                    <span className="probability">{displayData.oneYearPrediction || '98.2%'} Stability Probability</span>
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
                                    <span className="plan-value">{displayData.monitoringLevel || 'Standard Monitoring'}</span>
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
                        <button className="gen-report-btn primary" onClick={handleExportAndShare}>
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
