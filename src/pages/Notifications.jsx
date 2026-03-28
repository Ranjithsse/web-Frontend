import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, CheckCircle, AlertCircle, Info, Clock } from 'lucide-react';
import Layout from '../components/Layout';
import api from '../services/api';
import '../styles/Notifications.css';

const Notifications = () => {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    const iconMap = {
        'SUCCESS': <CheckCircle size={24} />,
        'ALERT': <AlertCircle size={24} />,
        'INFO': <Info size={24} />,
        'NOTIFICATION': <Bell size={24} />,
        'CLOCK': <Clock size={24} />
    };

    const colorMap = {
        'SUCCESS': 'green',
        'ALERT': 'red',
        'INFO': 'blue',
        'NOTIFICATION': 'orange'
    };

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const response = await api.get('/notifications/');
                setNotifications(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching notifications:', error);
                setLoading(false);
            }
        };
        fetchNotifications();
    }, []);

    const handleNotificationClick = async (notif) => {
        try {
            // Mark as read
            await api.post(`/notifications/${notif.id}/read/`);
            
            // Navigate if related_id exists
            if (notif.related_id) {
                navigate(`/report/${notif.related_id}`);
            } else {
                // If no related_id, just refresh list to show it's read
                setNotifications(prev => prev.filter(n => n.id !== notif.id));
            }
        } catch (error) {
            console.error('Error handling notification click:', error);
        }
    };

    return (
        <Layout>
            <div className="notifications-container">
                <header className="notifications-header">
                    <button className="back-btn" onClick={() => navigate('/profile')}>
                        <ArrowLeft size={20} />
                    </button>
                    <h2>Notifications</h2>
                </header>

                <div className="notifications-list">
                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '100px', color: '#64748B' }}>
                            Loading notifications...
                        </div>
                    ) : notifications.length > 0 ? (
                        notifications.map((notification) => (
                            <div 
                                key={notification.id} 
                                className="notification-item"
                                onClick={() => handleNotificationClick(notification)}
                            >
                                <div className={`notification-icon-container bg-${colorMap[notification.type] || 'blue'}`}>
                                    {iconMap[notification.type] || iconMap['INFO']}
                                </div>
                                <div className="notification-content">
                                    <div className="notification-top">
                                        <span className="notification-title">{notification.title}</span>
                                        <span className="notification-time">{notification.created_at_human}</span>
                                    </div>
                                    <p className="notification-message">{notification.description}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{ textAlign: 'center', padding: '100px', color: '#94A3B8' }}>
                            <Bell size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
                            <p>No new notifications</p>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
};

export default Notifications;
