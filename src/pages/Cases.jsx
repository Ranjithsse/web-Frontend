import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronRight } from 'lucide-react';
import Layout from '../components/Layout';
import '../styles/Cases.css';

const Cases = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    const allCases = [
        { id: '1024', name: 'Robert Wilson', date: 'Jan 24', status: 'Completed', risk: 'Low' },
        { id: '1025', name: 'John Doe', date: 'Mar 02', status: 'In Progress', risk: 'High' },
        { id: '1026', name: 'Jane Smith', date: 'Mar 01', status: 'Completed', risk: 'Low' },
        { id: '1022', name: 'Michael Brown', date: 'Feb 25', status: localStorage.getItem('patient_outcome_1022') || 'Completed', risk: 'High' },
        { id: '1028', name: 'Emily Davis', date: 'Feb 22', status: 'In Progress', risk: 'Low' },
        { id: '1029', name: 'Sarah Miller', date: 'Feb 20', status: 'Completed', risk: 'Medium' },
        { id: '1030', name: 'David Wilson', date: 'Feb 18', status: 'Completed', risk: 'Low' }
    ];

    const filteredCases = allCases.filter(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.id.includes(searchQuery)
    );

    return (
        <Layout>
            <div className="cases-container">
                <header className="cases-header">
                    <h2 className="header-title">Cases</h2>
                </header>

                <div className="cases-content">
                    <div className="search-row">
                        <div className="search-bar-inner">
                            <Search size={20} className="search-icon-gray" />
                            <input
                                type="text"
                                className="search-input"
                                placeholder="Search patients..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="case-list">
                        {filteredCases.length > 0 ? (
                            filteredCases.map(caseItem => (
                                <div key={caseItem.id} className="case-item-card" onClick={() => navigate('/patient-outcome')}>
                                    <div className="case-info">
                                        <h3 className="patient-name">{caseItem.name}</h3>
                                        <p className="patient-detail">P-{caseItem.id} • {caseItem.date}</p>
                                    </div>
                                    <div className={`status-badge ${caseItem.status.toLowerCase().replace(' ', '-')}`}>
                                        {caseItem.status}
                                    </div>
                                    <ChevronRight size={18} className="chevron-gray" />
                                </div>
                            ))
                        ) : (
                            <div className="no-results">
                                <p>No patients found</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Cases;
