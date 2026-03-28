import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Award, Star, Zap, Shield, TrendingUp, BarChart2, Lock } from 'lucide-react';
import Layout from '../components/Layout';
import '../styles/Achievements.css';
import api from '../services/api';

const Achievements = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || '{}'));
    const [userAchievements, setUserAchievements] = useState([]);
    const [loading, setLoading] = useState(true);

    const levelData = {
        level: user.level || 1,
        title: user.level >= 10 ? "Master Provider" : user.level >= 5 ? "Expert Provider" : "Resident Provider",
        currentXP: user.xp_points || 0,
        nextLevelXP: ((user.level || 1) * 100),
        progress: user.xp_in_level || 0
    };

    const iconMap = {
        'ic_first_analysis': <Zap size={28} />,
        'ic_high_accuracy': <TrendingUp size={28} />,
        'ic_power_user': <Star size={28} />,
        'ic_risk_guardian': <Shield size={28} />,
        'ic_star_badge': <Award size={28} />
    };

    const colorMap = {
        'ic_first_analysis': '#3B82F6', // Blue
        'ic_high_accuracy': '#10B981', // Green
        'ic_power_user': '#8B5CF6',    // Purple
        'ic_risk_guardian': '#F59E0B', // Amber
        'ic_star_badge': '#EC4899'     // Pink
    };

    const bgMap = {
        'ic_first_analysis': '#E0EFFE', 
        'ic_high_accuracy': '#E1F9EB', 
        'ic_power_user': '#F5F3FF',    
        'ic_risk_guardian': '#FFFBEB', 
        'ic_star_badge': '#FDF2F8'     
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                // Refresh user data for latest XP
                const statsRes = await api.get('/dashboard-stats/');
                // The dashboard-stats might already contain some user info or just stats
                const profileRes = await api.get('/settings/');
                const updatedUser = profileRes.data;
                setUser(updatedUser);
                localStorage.setItem('user', JSON.stringify(updatedUser));

                // Fetch Achievements - use 'my-achievements/' as per backend urls.py
                const achievementsRes = await api.get('/my-achievements/');
                setUserAchievements(achievementsRes.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching achievements:', error);
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <Layout>
            <div className="achievements-container">
                <header className="achievements-header">
                    <button className="back-btn" onClick={() => navigate('/profile')}>
                        <ArrowLeft size={24} />
                    </button>
                    <h2>Achievements</h2>
                </header>

                <div className="achievements-content">
                    {/* Main Achievement Card */}
                    <div className="main-achievement-card">
                        <div className="achievement-icon-main">
                            <Award size={80} color="white" strokeWidth={1.5} />
                        </div>
                        <h1>My Achievements</h1>
                        <p className="level-info">Level {levelData.level} • {levelData.title}</p>

                        <div className="xp-progress-container">
                            <div className="xp-labels">
                                <span className="xp-progress-label">Next Level</span>
                                <span className="xp-progress-label">{levelData.currentXP}/{levelData.nextLevelXP} XP</span>
                            </div>
                            <div className="progress-bar-bg">
                                <div
                                    className="progress-bar-fill"
                                    style={{ width: `${Math.min(100, (levelData.currentXP / levelData.nextLevelXP) * 100)}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>

                    <div className="section-title-row">
                        <BarChart2 size={20} color="#2563EB" />
                        <h3>Recent Badges</h3>
                    </div>

                    {/* Badge List */}
                    <div className="badge-list">
                        {loading ? (
                            <p style={{ textAlign: 'center', color: '#64748B' }}>Loading badges...</p>
                        ) : userAchievements.length > 0 ? (
                            userAchievements.map((item) => (
                                <div key={item.id} className={`badge-item ${!item.is_unlocked ? 'locked' : ''}`}>
                                    <div 
                                        className="badge-icon-container"
                                        style={{ 
                                            backgroundColor: item.is_unlocked ? (bgMap[item.achievement_details.icon_slug] || '#FEF9C3') : '#F1F5F9',
                                            color: item.is_unlocked ? (colorMap[item.achievement_details.icon_slug] || '#CA8A04') : '#94A3B8'
                                        }}
                                    >
                                        {item.is_unlocked ? 
                                            (iconMap[item.achievement_details.icon_slug] || <Award size={28} />) : 
                                            <Lock size={28} />
                                        }
                                    </div>
                                    <div className="badge-content">
                                        <span className="badge-title">{item.achievement_details.title}</span>
                                        <span className="badge-desc">{item.achievement_details.description}</span>
                                        <span className="badge-date">{item.is_unlocked ? 
                                            new Date(item.date_earned).toLocaleDateString() : 
                                            "LOCKED"}
                                        </span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="no-results-box" style={{ textAlign: 'center', padding: '40px' }}>
                                <p style={{ color: '#94A3B8' }}>No achievements found.</p>
                            </div>
                        )}
                    </div>

                    <button
                        className="back-to-profile-btn"
                        onClick={() => navigate('/profile')}
                    >
                        Back to Profile
                    </button>
                </div>
            </div>
        </Layout>
    );
};

export default Achievements;
