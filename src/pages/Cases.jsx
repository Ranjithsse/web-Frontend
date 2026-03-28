import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronRight, Trash2 } from 'lucide-react';
import Layout from '../components/Layout';
import '../styles/Cases.css';
import CaseService from '../services/CaseService';

const Cases = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [cases, setCases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [contextMenu, setContextMenu] = useState({ visible: false, x: 0, y: 0, caseId: null });

    const loadCases = async () => {
        try {
            setLoading(true);
            const data = await CaseService.fetchCases();
            setCases(data);
            setLoading(false);
        } catch (err) {
            console.error('Failed to load cases:', err);
            setError('Failed to load cases');
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCases();

        const handleClick = () => setContextMenu({ visible: false, x: 0, y: 0, caseId: null });
        window.addEventListener('click', handleClick);
        return () => window.removeEventListener('click', handleClick);
    }, []);

    const handleContextMenu = (e, caseId) => {
        e.preventDefault();
        setContextMenu({
            visible: true,
            x: e.clientX,
            y: e.clientY,
            caseId
        });
    };

    const handleDelete = async (e) => {
        e.stopPropagation();
        if (!contextMenu.caseId) return;
        
        if (window.confirm('Are you sure you want to delete this case?')) {
            try {
                await CaseService.deleteCase(contextMenu.caseId);
                loadCases();
            } catch (err) {
                alert('Failed to delete case');
            }
        }
    };

    const filteredCases = cases.filter(c =>
        (c.patientName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (c.patientId || '').toLowerCase().includes(searchQuery.toLowerCase())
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
                                <div 
                                    key={caseItem.id} 
                                    className="case-item-card" 
                                    onClick={() => navigate(`/report/${caseItem.id}`)}
                                    onContextMenu={(e) => handleContextMenu(e, caseItem.id)}
                                >
                                    <div className="case-info">
                                        <h3 className="patient-name">{caseItem.patientName || 'Anonymous'}</h3>
                                        <p className="patient-detail">{caseItem.patientId || `P-${caseItem.id}`} • {caseItem.date}</p>
                                    </div>
                                    <div className={`status-badge ${(caseItem.status || 'Pending').toLowerCase().replace(/\s+/g, '-')}`}>
                                        {caseItem.status || 'Pending'}
                                    </div>
                                    <ChevronRight size={18} className="chevron-gray" />
                                </div>
                            ))
                        ) : (
                            <div className="no-results">
                                <p>{loading ? 'Loading cases...' : 'No patients found'}</p>
                            </div>
                        )}
                    </div>
                </div>

                {contextMenu.visible && (
                    <div 
                        className="context-menu" 
                        style={{ top: contextMenu.y, left: contextMenu.x }}
                    >
                        <div className="context-menu-item delete" onClick={handleDelete}>
                            <Trash2 size={16} />
                            Delete Case
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default Cases;
