import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, FileText } from 'lucide-react';
import '../styles/DownloadReport.css';

const DownloadReport = () => {
    const navigate = useNavigate();

    const handleBack = () => navigate(-1);
    const handleDownload = () => {
        // Simulate PDF download by creating a dummy blob
        const reportContent = "HealthPredict Assessment Report\nPatient: Robert Wilson (#1024)\nDate: Jan 24, 2025\n\nAI Risk Analysis: Low (98.2% Stability)\nClinical Plan: ACE Inhibitors, Non-Invasive intervention.";
        const blob = new Blob([reportContent], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'Robert_Wilson_Assessment_P1024.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        // Then navigate to complete screen
        navigate('/download-complete');
    };

    return (
        <div className="download-report-root">
            <header className="download-header">
                <button className="back-btn" onClick={handleBack}>
                    <ArrowLeft size={24} />
                </button>
                <h3 className="header-title">Reports</h3>
            </header>

            <main className="download-main">
                <div className="download-icon-container">
                    <div className="circle-bg">
                        <Download size={44} color="#2563EB" />
                    </div>
                </div>

                <h1 className="page-title">Download Report</h1>
                <p className="patient-subtitle">Patient #1024 - Robert Wilson</p>

                <div className="pdf-card">
                    <div className="pdf-icon-box">
                        <FileText size={30} color="#DC2626" />
                    </div>
                    <div className="pdf-info">
                        <h4 className="pdf-filename">Full Assessment.pdf</h4>
                        <p className="pdf-meta">2.4 MB • PDF Document</p>
                    </div>
                </div>

                <div className="includes-card">
                    <p className="includes-label">This report includes:</p>
                    <ul className="includes-list">
                        <li>Patient Demographics</li>
                        <li>Medical & Dental History</li>
                        <li>AI Risk Analysis & Score</li>
                        <li>Treatment Recommendations</li>
                        <li>Imaging Summary</li>
                    </ul>
                </div>

                <div className="download-actions">
                    <button className="primary-download-btn" onClick={handleDownload}>
                        Download PDF
                    </button>
                    <button className="cancel-btn" onClick={handleBack}>
                        Cancel
                    </button>
                </div>
            </main>
        </div>
    );
};

export default DownloadReport;
