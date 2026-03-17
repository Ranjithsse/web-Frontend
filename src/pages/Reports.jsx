import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, History, BarChart3, ChevronRight, FileText } from 'lucide-react';
import Layout from '../components/Layout';
import '../styles/Reports.css';

const Reports = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    const recentReports = [
        { id: 'R-782', name: 'Cardiac Assessment', date: 'Mar 04, 2026', patient: 'John Doe', status: 'Final' },
        { id: 'R-781', name: 'Neurological Scan', date: 'Mar 03, 2026', patient: 'Jane Smith', status: 'Pending' },
        { id: 'R-780', name: 'General Health Check', date: 'Mar 02, 2026', patient: 'Robert Wilson', status: 'Final' },
        { id: 'R-779', name: 'Risk Factor Analysis', date: 'Feb 28, 2026', patient: 'Michael Brown', status: 'Final' }
    ];

    const filteredReports = recentReports.filter(report =>
        report.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.id.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <Layout>
            <div className="reports-container">
                <header className="reports-header">
                    <h2 className="header-title">Reports</h2>
                </header>

                <div className="reports-content">
                    <div className="reports-hub-header">
                        <h1 className="hub-title">Reports Hub</h1>
                        <button className="new-report-btn" onClick={() => navigate('/new-case')}>
                            <Plus size={20} />
                            <span>New</span>
                        </button>
                    </div>

                    <div className="search-row">
                        <div className="search-bar-inner">
                            <Search size={20} className="search-icon-gray" />
                            <input
                                type="text"
                                className="search-input"
                                placeholder="Search reports..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="reports-grid">
                        <div className="hub-card history-card" onClick={() => navigate('/cases')}>
                            <div className="card-icon-container history-bg">
                                <History size={32} className="card-icon" />
                            </div>
                            <div className="card-info">
                                <h3 className="card-label">History</h3>
                                <p className="card-subtext">View past cases</p>
                            </div>
                        </div>

                        <div className="hub-card analytics-card" onClick={() => navigate('/statistics')}>
                            <div className="card-icon-container analytics-bg">
                                <BarChart3 size={32} className="card-icon" />
                            </div>
                            <div className="card-info">
                                <h3 className="card-label">Analytics</h3>
                                <p className="card-subtext">Report insights</p>
                            </div>
                        </div>
                    </div>

                    <div className="recent-section">
                        <h2 className="section-title">Recent Reports</h2>
                        <div className="reports-list">
                            {filteredReports.length > 0 ? (
                                filteredReports.map(report => (
                                    <div key={report.id} className="report-item-card" onClick={() => navigate(`/report/${report.id.split('-')[1]}`)}>
                                        <div className="report-icon-box">
                                            <FileText size={24} className="report-type-icon" />
                                        </div>
                                        <div className="report-info">
                                            <h3 className="report-name">{report.name}</h3>
                                            <p className="report-meta">{report.id} • {report.date} • {report.patient}</p>
                                        </div>
                                        <div className={`status-badge ${report.status.toLowerCase()}`}>
                                            {report.status}
                                        </div>
                                        <ChevronRight size={18} className="chevron-gray" />
                                    </div>
                                ))
                            ) : (
                                <div className="no-results">
                                    <p>No reports found</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Reports;
