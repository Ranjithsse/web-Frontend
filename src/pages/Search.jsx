import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search as SearchIcon, ChevronRight } from 'lucide-react';
import '../styles/Search.css';
import CaseService from '../services/CaseService';

const Search = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPatients = async () => {
            try {
                setLoading(true);
                const data = await CaseService.fetchCases();
                setPatients(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching patients:', error);
                setLoading(false);
            }
        };
        loadPatients();
    }, []);

    const filteredPatients = patients.filter(patient =>
        (patient.patientName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (patient.patientId || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (patient.id || '').toString().includes(searchQuery)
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
                                        <span className="patient-name">{patient.patientName || 'Anonymous'}</span>
                                        <span className="patient-meta">Age: {patient.age} • {patient.date}</span>
                                    </div>
                                    <div className={`risk-badge ${(patient.riskLevel || 'Low').toLowerCase()}`}>
                                        {patient.riskLevel || 'Low'}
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
