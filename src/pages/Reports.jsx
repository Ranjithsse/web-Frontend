import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, History, BarChart3, ChevronRight, FileText } from 'lucide-react';
import Layout from '../components/Layout';
import '../styles/Reports.css';
import CaseService from '../services/CaseService';

const Reports = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadReports = async () => {
            try {
                setLoading(true);
                const data = await CaseService.fetchCases();
                // Map cases to report format
                const mappedReports = data.map(c => ({
                    id: c.patientId || `P-${c.id}`,
                    realId: c.id,
                    name: c.primarySystem ? `${c.primarySystem} Assessment` : 'Health Assessment',
                    date: new Date(c.date).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
                    patient: c.patientName || 'Anonymous',
                    status: c.status || 'Final'
                }));
                setReports(mappedReports);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching reports:', error);
                setLoading(false);
            }
        };
        loadReports();
    }, []);

    const filteredReports = reports.filter(report =>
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
                            {loading ? (
                                <p style={{ textAlign: 'center', color: '#64748B' }}>Loading reports...</p>
                            ) : filteredReports.length > 0 ? (
                                filteredReports.map(report => (
                                    <div key={report.realId} className="report-item-card" onClick={() => navigate(`/report/${report.realId}`)}>
                                        <div className="report-icon-box">
                                            <FileText size={24} className="report-type-icon" />
                                        </div>
                                        <div className="report-info">
                                            <h3 className="report-name">{report.name}</h3>
                                            <p className="report-meta">{report.id} • {report.date} • {report.patient}</p>
                                        </div>
                                        <div className={`status-badge ${(report.status || 'Final').toLowerCase().replace(/\s+/g, '-')}`}>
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
