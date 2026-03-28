import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, ChevronRight, ClipboardList } from 'lucide-react';
import Layout from '../components/Layout';
import '../styles/Home.css';
import api from '../services/api';
import CaseService from '../services/CaseService';

const Home = () => {
    const [greeting, setGreeting] = useState('');
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || '{}'));
    const [stats, setStats] = useState([
        { label: 'ACCURACY', value: '98%', color: '#3B82F6' },
        { label: 'TOTAL PATIENTS', value: '0', color: '#10B981' },
        { label: 'THIS MONTH', value: '0', color: '#F59E0B' }
    ]);
    const [recentPatients, setRecentPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting('Good Morning');
        else if (hour < 17) setGreeting('Good Afternoon');
        else setGreeting('Good Evening');

        const fetchData = async () => {
            try {
                setLoading(true);
                // Fetch Stats
                const statsRes = await api.get('/dashboard-stats/');
                setStats([
                    { label: 'ACCURACY', value: `${statsRes.data.accuracy || 98}%`, color: '#3B82F6' },
                    { label: 'TOTAL PATIENTS', value: statsRes.data.total_patients || 0, color: '#10B981' },
                    { label: 'THIS MONTH', value: statsRes.data.cases_this_month || 0, color: '#F59E0B' }
                ]);

                // Fetch Recent Cases
                const cases = await CaseService.fetchCases();
                setRecentPatients(cases.slice(0, 3).map(c => ({
                    id: c.id,
                    name: c.patientName || 'Anonymous',
                    age: c.age || 'N/A',
                    date: new Date(c.date).toLocaleDateString() || 'N/A',
                    risk: c.riskLevel || 'Low'
                })));
                setLoading(false);
            } catch (error) {
                console.error('Error fetching home data:', error);
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <Layout>
            <div className="home-container">
                <h2 className="greeting-text">{greeting}, Dr. {user.full_name || user.username || user.email || 'Doctor'}</h2>

                <div className="search-container" onClick={() => navigate('/search')}>
                    <div className="search-bar">
                        <Search size={20} className="search-icon" />
                        <span className="search-hint">Search patients by name or ID...</span>
                    </div>
                </div>

                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <div key={index} className="stat-card">
                            <span className="stat-label">{stat.label}</span>
                            <span className="stat-value" style={{ color: stat.color }}>{stat.value}</span>
                        </div>
                    ))}
                </div>

                <div className="action-card new-assessment" onClick={() => navigate('/new-case')}>
                    <div className="icon-container">
                        <Plus size={24} />
                    </div>
                    <div className="card-content">
                        <h3 className="card-title">New Assessment</h3>
                        <p className="card-subtitle">Start a new patient outcome prediction</p>
                    </div>
                    <ChevronRight size={20} className="chevron" />
                </div>

                <div className="section-header">
                    <div className="section-title-row" onClick={() => navigate('/cases')}>
                        <h3>Cases</h3>
                    </div>
                    <button className="view-all-btn" onClick={() => navigate('/cases')}>View All</button>
                </div>

                <div className="patient-list">
                    {recentPatients.map(patient => (
                        <div key={patient.id} className="patient-item" onClick={() => navigate(`/report/${patient.id}`)}>
                            <div className="patient-info">
                                <span className="patient-name">{patient.name}</span>
                                <span className="patient-meta">Age: {patient.age} • {patient.date}</span>
                            </div>
                            <div className={`risk-badge ${patient.risk.toLowerCase()}`}>
                                {patient.risk}
                            </div>
                            <ChevronRight size={18} className="chevron" />
                        </div>
                    ))}
                </div>
            </div>
        </Layout>
    );
};

export default Home;
