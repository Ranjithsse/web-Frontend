import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search as SearchIcon, ChevronRight } from 'lucide-react';
import '../styles/Search.css';

const Search = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    // Mock data for search results
    const allPatients = [
        { id: 1, name: 'John Doe', age: 45, date: 'Mar 02, 2026', risk: 'High' },
        { id: 2, name: 'Jane Smith', age: 32, date: 'Mar 01, 2026', risk: 'Low' },
        { id: 3, name: 'Robert Wilson', age: 58, date: 'Feb 28, 2026', risk: 'Medium' },
        { id: 4, name: 'Michael Brown', age: 62, date: 'Feb 25, 2026', risk: 'High' },
        { id: 5, name: 'Emily Davis', age: 29, date: 'Feb 22, 2026', risk: 'Low' }
    ];

    const filteredPatients = allPatients.filter(patient =>
        patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        patient.id.toString().includes(searchQuery)
    );

    return (
        <div className="search-page-root">
            <header className="search-header">
                <button className="back-btn" onClick={() => navigate('/home')}>
                    <ArrowLeft size={24} />
                </button>
                <h3>Search Patients</h3>
            </header>

            <div className="search-input-area">
                <div className="search-bar-inner">
                    <SearchIcon size={20} className="search-icon-blue" />
                    <input
                        type="text"
                        className="search-input-field"
                        placeholder="Search patient name or ID..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        autoFocus
                    />
                </div>
            </div>

            <main className="search-results-main">
                {filteredPatients.length > 0 ? (
                    <div className="patient-list">
                        {filteredPatients.map(patient => (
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
                ) : (
                    <div className="no-results">
                        <p>No patients found matching your search.</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Search;
