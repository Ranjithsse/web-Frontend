import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User as UserIcon, Settings, Bell, Trophy, Shield, HelpCircle, LogOut } from 'lucide-react';
import Layout from '../components/Layout';
import '../styles/Profile.css';
import api from '../services/api';

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || '{}'));
    const [stats, setStats] = useState([
        { label: 'Total Patients', value: '0' },
        { label: 'Cases Solved', value: '0' },
        { label: 'Prediction Accuracy', value: '98%' }
    ]);

    useEffect(() => {
        const fetchProfileStats = async () => {
            try {
                const res = await api.get('/dashboard-stats/');
                setStats([
                    { label: 'Total Patients', value: res.data.total_patients || 0 },
                    { label: 'Cases Solved', value: res.data.completed_cases || 0 },
                    { label: 'Prediction Accuracy', value: `${res.data.accuracy || 98}%` }
                ]);
                // Update local user state if extra info is available
                if (res.data.hospital_name || res.data.specialization) {
                    setUser(prev => ({
                        ...prev,
                        hospital_name: res.data.hospital_name,
                        specialization: res.data.specialization,
                        full_name: res.data.doctor_name
                    }));
                }
            } catch (error) {
                console.error('Error fetching profile stats:', error);
            }
        };
        fetchProfileStats();
    }, []);

    const menuItems = [
        { icon: <Settings size={20} />, label: 'Settings', sub: 'Account, Security, Preferences' },
        { icon: <Bell size={20} />, label: 'Notifications', sub: 'Alerts, Updates, Messages' },
        { icon: <Trophy size={20} />, label: 'Achievements', sub: 'Badges, Milestones, History' },
        { icon: <Shield size={20} />, label: 'Legal', sub: 'Privacy Policy, Terms of Service' },
        { icon: <HelpCircle size={20} />, label: 'Help & Support', sub: 'FAQs, Contact Us, Tutorials' }
    ];

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <Layout>
            <div className="profile-container">
                <div className="profile-card">
                    <div className="profile-header-main">
                        <div className="profile-avatar-wrapper">
                            <div className="profile-avatar">
                                <UserIcon size={48} color="#2563EB" />
                            </div>
                            <div className="online-indicator"></div>
                        </div>
                        <h2 className="doctor-name">Dr. {user.full_name || user.username || user.email || 'Doctor'}</h2>
                        <p className="doctor-sub">{user.specialization || 'General Practice'} • {user.hospital_name || 'City Medical Center'}</p>
                        <div className="badge-row">
                            <span className="badge-blue">Pro Plan</span>
                            <span className="badge-green">Verified</span>
                        </div>
                    </div>
                </div>

                <div className="stats-grid">
                    {stats.map((stat, i) => (
                        <div key={i} className={`stat-box ${i === 2 ? 'full-width' : ''}`}>
                            <span className="stat-value">{stat.value}</span>
                            <span className="stat-label">{stat.label}</span>
                        </div>
                    ))}
                </div>

                <h3 className="menu-heading">ACCOUNT</h3>
                <div className="menu-list">
                    {menuItems.map((item, i) => (
                        <div
                            key={i}
                            className="menu-item-card"
                            onClick={() => {
                                if (item.label === 'Settings') navigate('/profile-settings');
                                else if (item.label === 'Notifications') navigate('/notifications');
                                else if (item.label === 'Achievements') navigate('/achievements');
                                else if (item.label === 'Legal') navigate('/legal');
                                else if (item.label === 'Help & Support') navigate('/support');
                            }}
                            style={{ cursor: (['Settings', 'Notifications', 'Achievements', 'Legal', 'Help & Support'].includes(item.label)) ? 'pointer' : 'default' }}
                        >
                            <div className="menu-icon-bg">{item.icon}</div>
                            <div className="menu-text">
                                <span className="menu-label">{item.label}</span>
                                <span className="menu-sub">{item.sub}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <button className="logout-button" onClick={handleLogout}>
                    <LogOut size={18} />
                    <span>Log Out</span>
                </button>
            </div>
        </Layout>
    );
};

export default Profile;
