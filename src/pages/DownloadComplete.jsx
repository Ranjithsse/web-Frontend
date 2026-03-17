import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import '../styles/DownloadComplete.css';

const DownloadComplete = () => {
    const navigate = useNavigate();

    const handleBack = () => navigate(-1);
    const handleViewReport = () => navigate(-2); // Go back to the report page
    const handleBackHome = () => navigate('/home');

    return (
        <div className="download-complete-root">
            <header className="download-header">
                <button className="back-btn" onClick={handleBack}>
                    <ArrowLeft size={24} />
                </button>
                <h3 className="header-title">Reports</h3>
            </header>

            <main className="complete-main">
                <div className="success-icon-container">
                    <div className="circle-bg-success">
                        <CheckCircle size={60} color="#22C55E" />
                    </div>
                </div>

                <h1 className="page-title">Download Complete</h1>
                <p className="complete-subtitle">File saved to your device.</p>

                <div className="complete-actions">
                    <button className="primary-view-btn" onClick={handleViewReport}>
                        View Report
                    </button>
                    <button className="outline-home-btn" onClick={handleBackHome}>
                        Back to Home
                    </button>
                </div>
            </main>
        </div>
    );
};

export default DownloadComplete;
