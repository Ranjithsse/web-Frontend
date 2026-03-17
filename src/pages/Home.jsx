import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, ChevronRight, ClipboardList } from 'lucide-react';
import Layout from '../components/Layout';
import '../styles/Home.css';

const Home = () => {
    const [greeting, setGreeting] = useState('');
    const [doctorName, setDoctorName] = useState('Alex Morgan');
    const navigate = useNavigate();

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting('Good Morning');
        else if (hour < 17) setGreeting('Good Afternoon');
        else setGreeting('Good Evening');
    }, []);

    const stats = [
        { label: 'SIMULATED ACCURACY', value: '98%', color: '#3B82F6' },
        { label: 'TOTAL PATIENTS', value: '1,280', color: '#10B981' },
        { label: 'THIS MONTH', value: '142', color: '#F59E0B' }
    ];

    const recentPatients = [
        { id: 1, name: 'John Doe', age: 45, date: 'Mar 02, 2026', risk: 'High' },
        { id: 2, name: 'Jane Smith', age: 32, date: 'Mar 01, 2026', risk: 'Low' },
        { id: 3, name: 'Robert Wilson', age: 58, date: 'Feb 28, 2026', risk: 'Medium' }
    ];

    return (
        <Layout>
            <div className="home-container">
                <h2 className="greeting-text">{greeting}, Dr. {doctorName}</h2>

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
