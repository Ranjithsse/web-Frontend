import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import '../styles/ExportShare.css';

const ExportShare = () => {
    const navigate = useNavigate();

    const handleBack = () => navigate(-1);
    const handleDownloadPdf = () => navigate('/download-report');

    return (
        <div className="export-share-root">
            <header className="export-header">
                <button className="back-btn" onClick={handleBack}>
                    <ArrowLeft size={24} />
                </button>
                <h3 className="header-title">Reports</h3>
            </header>

            <main className="export-main">
                <h1 className="page-title">Export Options</h1>

                <div className="export-card" onClick={handleDownloadPdf}>
                    <div className="export-icon-box red-bg">
                        <FileText size={28} color="#DC2626" />
                    </div>
                    <div className="export-info">
                        <h4 className="export-title">Download PDF</h4>
                        <p className="export-subtitle">High-res for printing</p>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ExportShare;
