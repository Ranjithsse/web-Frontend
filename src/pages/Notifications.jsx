import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, CheckCircle, AlertCircle, Info, Clock } from 'lucide-react';
import Layout from '../components/Layout';
import '../styles/Notifications.css';

const Notifications = () => {
    const navigate = useNavigate();

    const notificationData = [
        {
            id: 1,
            title: "Risk Assessment Complete",
            message: "AI analysis for Case #1024 is ready for review.",
            time: "10 min ago",
            icon: <CheckCircle size={24} />,
            type: "green"
        },
        {
            id: 2,
            title: "Urgent: High Risk Patient",
            message: "Patient #5829 shows critical markers in recent labs.",
            time: "45 min ago",
            icon: <AlertCircle size={24} />,
            type: "red"
        },
        {
            id: 3,
            title: "System Update",
            message: "AI Model v2.4 has been successfully updated.",
            time: "2 hours ago",
            icon: <Info size={24} />,
            type: "blue"
        },
        {
            id: 4,
            title: "New Achievement",
            message: "You've reached a 95% accuracy streak!",
            time: "1 day ago",
            icon: <Bell size={24} />,
            type: "orange"
        },
        {
            id: 5,
            title: "Patient Data Sync",
            message: "All patient records from clinical systems are synced.",
            time: "2 days ago",
            icon: <Clock size={24} />,
            type: "blue"
        }
    ];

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
                    {notificationData.map((notification) => (
                        <div key={notification.id} className="notification-item">
                            <div className={`notification-icon-container bg-${notification.type}`}>
                                {notification.icon}
                            </div>
                            <div className="notification-content">
                                <div className="notification-top">
                                    <span className="notification-title">{notification.title}</span>
                                    <span className="notification-time">{notification.time}</span>
                                </div>
                                <p className="notification-message">{notification.message}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Layout>
    );
};

export default Notifications;
