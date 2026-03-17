import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Award, Star, Zap, Shield, TrendingUp, BarChart2, Lock } from 'lucide-react';
import Layout from '../components/Layout';
import '../styles/Achievements.css';

const Achievements = () => {
    const navigate = useNavigate();

    const levelData = {
        level: 5,
        title: "Expert Provider",
        currentXP: 450,
        nextLevelXP: 500,
        progress: 90
    };

    // Reflecting AchievementManager.java structure
    const achievements = [
        {
            id: "first_analysis",
            title: "First Analysis",
            description: "Completed your first AI-driven patient risk assessment.",
            dateEarned: "JAN 10, 2025",
            isUnlocked: true,
            icon: <Zap size={28} />
        },
        {
            id: "high_accuracy",
            title: "High Accuracy",
            description: "Maintained over 95% prediction accuracy for 10 consecutive cases.",
            dateEarned: "FEB 05, 2025",
            isUnlocked: true,
            icon: <TrendingUp size={28} />
        },
        {
            id: "power_user",
            title: "Power User",
            description: "Used the platform daily for 30 consecutive days.",
            dateEarned: "MAR 01, 2025",
            isUnlocked: true,
            icon: <Star size={28} />
        },
        {
            id: "risk_guardian",
            title: "Risk Guardian",
            description: "Successfully identified 50+ high-risk cases that led to early intervention.",
            dateEarned: "-- --",
            isUnlocked: false,
            icon: <Shield size={28} />
        }
    ];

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
                                    style={{ width: `${levelData.progress}%` }}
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
                        {achievements.map((achievement) => (
                            <div key={achievement.id} className={`badge-item ${!achievement.isUnlocked ? 'locked' : ''}`}>
                                <div className="badge-icon-container">
                                    {achievement.isUnlocked ? achievement.icon : <Lock size={28} color="#94A3B8" />}
                                </div>
                                <div className="badge-content">
                                    <span className="badge-title">{achievement.title}</span>
                                    <span className="badge-desc">{achievement.description}</span>
                                    <span className="badge-date">{achievement.isUnlocked ? achievement.dateEarned : "LOCKED"}</span>
                                </div>
                            </div>
                        ))}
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
