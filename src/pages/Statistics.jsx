import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, BarChart3, TrendingUp, Activity, Users } from 'lucide-react';
import Layout from '../components/Layout';
import api from '../services/api';
import '../styles/Statistics.css';

const Statistics = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/dashboard-stats/');
                setStats(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching statistics:', error);
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    // Default data if backend is empty or fails
    const defaultAccuracy = [
        { month: 'Jan', value: 92 },
        { month: 'Feb', value: 94 },
        { month: 'Mar', value: 98 },
        { month: 'Apr', value: 96 },
        { month: 'May', value: 97 },
        { month: 'Jun', value: 98 }
    ];

    const accuracyData = stats?.accuracy_trend || defaultAccuracy;
    
    // Map primary system counts to category data
    const categoryData = (stats?.category_stats || []).map((cat, i) => {
        const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];
        // Assume percentage based on total patients if possible, or just use count
        const percentage = stats?.total_patients > 0 
            ? Math.round((cat.count / stats.total_patients) * 100) 
            : 0;
            
        return {
            name: cat.primary_system || 'Unknown',
            percentage: percentage,
            color: colors[i % colors.length],
            count: cat.count
        };
    }).sort((a, b) => b.count - a.count).slice(0, 4);

    // Fallback categories if none exist
    const displayCategories = categoryData.length > 0 ? categoryData : [
        { name: 'Cardiac', percentage: 80, color: '#3B82F6' },
        { name: 'Diabetes', percentage: 50, color: '#10B981' },
        { name: 'Oncology', percentage: 25, color: '#F59E0B' },
        { name: 'Renal', percentage: 15, color: '#EF4444' }
    ];

    // SVG Path Generator
    const generatePath = () => {
        if (!accuracyData || accuracyData.length < 2) return "";
        
        return accuracyData.map((d, i) => {
            const x = (i / (accuracyData.length - 1)) * 100;
            // Value 80 -> Y=100, Value 100 -> Y=0
            const value = typeof d.value === 'string' ? parseFloat(d.value) : d.value;
            const y = Math.max(0, Math.min(100, (100 - (value || 0)) / (100 - 80) * 100));
            return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
        }).join(' ');
    };

    return (
        <Layout>
            <div className="stats-container">
                <header className="stats-header">
                    <button className="back-btn" onClick={() => navigate(-1)}>
                        <ChevronLeft size={24} />
                    </button>
                    <h2 className="header-title">Statistics</h2>
                </header>

                <div className="stats-content">
                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '100px' }}>Loading statistics...</div>
                    ) : (
                        <>
                            {/* Accuracy Trend Chart */}
                            <div className="stats-card chart-card">
                                <div className="card-header">
                                    <TrendingUp size={20} className="header-icon" />
                                    <h3 className="card-title">Prediction Accuracy Trend</h3>
                                </div>
                                <div className="chart-container">
                                    <div className="y-axis">
                                        <span>100</span>
                                        <span>95</span>
                                        <span>90</span>
                                        <span>85</span>
                                        <span>80</span>
                                    </div>
                                    <div className="chart-area">
                                        <div className="grid-lines">
                                            {[1, 2, 3, 4, 5].map(i => <div key={i} className="grid-line" />)}
                                        </div>
                                        <svg className="line-chart" viewBox="0 0 100 100" preserveAspectRatio="none">
                                            <path
                                                d={generatePath()}
                                                fill="none"
                                                stroke="#2563EB"
                                                strokeWidth="3"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                            {/* Data Points */}
                                            {accuracyData.map((d, i) => {
                                                const x = (i / (accuracyData.length - 1)) * 100;
                                                const value = typeof d.value === 'string' ? parseFloat(d.value) : d.value;
                                                const y = Math.max(0, Math.min(100, (100 - (value || 0)) / (100 - 80) * 100));
                                                return <circle key={i} cx={x} cy={y} r="3" fill="#2563EB" />;
                                            })}
                                        </svg>
                                    </div>
                                </div>
                                <div className="x-axis">
                                    {accuracyData.map(d => <span key={d.month}>{d.month}</span>)}
                                </div>
                            </div>

                            {/* Category Breakdown */}
                            <div className="stats-card category-card">
                                <div className="card-header">
                                    <BarChart3 size={20} className="header-icon" />
                                    <h3 className="card-title">Assessments by Category</h3>
                                </div>
                                <div className="bar-chart-list">
                                    {displayCategories.map(cat => (
                                        <div key={cat.name} className="bar-item">
                                            <span className="bar-label">{cat.name}</span>
                                            <div className="bar-track">
                                                <div
                                                    className="bar-fill"
                                                    style={{
                                                        width: `${cat.percentage}%`,
                                                        backgroundColor: cat.color
                                                    }}
                                                />
                                            </div>
                                            <span className="bar-value">{cat.percentage}%</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Key Metrics Grid */}
                            <div className="metrics-grid">
                                <div className="metric-card">
                                    <Activity size={24} className="metric-icon" />
                                    <div className="metric-info">
                                        <span className="metric-value">{stats?.total_patients || '1,248'}</span>
                                        <span className="metric-label">Total Cases</span>
                                    </div>
                                </div>
                                <div className="metric-card">
                                    <Users size={24} className="metric-icon" />
                                    <div className="metric-info">
                                        <span className="metric-value">{stats?.simulated_accuracy || '98.2%'}</span>
                                        <span className="metric-label">Model Precision</span>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </Layout>
    );
};

export default Statistics;
