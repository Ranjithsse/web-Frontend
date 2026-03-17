import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, BarChart3, TrendingUp, Activity, Users } from 'lucide-react';
import Layout from '../components/Layout';
import '../styles/Statistics.css';

const Statistics = () => {
    const navigate = useNavigate();

    const accuracyData = [
        { month: 'Jan', value: 92 },
        { month: 'Feb', value: 94 },
        { month: 'Mar', value: 98 },
        { month: 'Apr', value: 96 },
        { month: 'May', value: 97 },
        { month: 'Jun', value: 98 }
    ];

    const categoryData = [
        { name: 'Cardiac', percentage: 80, color: '#3B82F6' },
        { name: 'Diabetes', percentage: 50, color: '#10B981' },
        { name: 'Oncology', percentage: 25, color: '#F59E0B' },
        { name: 'Renal', percentage: 15, color: '#EF4444' }
    ];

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
                                        d="M 0,80 L 20,70 L 40,40 L 60,60 L 80,50 L 100,40"
                                        fill="none"
                                        stroke="#2563EB"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    {/* Data Points */}
                                    {[0, 20, 40, 60, 80, 100].map((x, i) => {
                                        const y = [80, 70, 40, 60, 50, 40][i];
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
                            {categoryData.map(cat => (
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
                                <span className="metric-value">1,248</span>
                                <span className="metric-label">Total Cases</span>
                            </div>
                        </div>
                        <div className="metric-card">
                            <Users size={24} className="metric-icon" />
                            <div className="metric-info">
                                <span className="metric-value">98.2%</span>
                                <span className="metric-label">Model Precision</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Statistics;
