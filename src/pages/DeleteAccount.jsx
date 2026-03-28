import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, LogOut } from 'lucide-react';
import Layout from '../components/Layout';
import AuthService from '../services/AuthService';
import '../styles/DeleteAccount.css';

const DeleteAccount = () => {
    const navigate = useNavigate();
    const [confirmText, setConfirmText] = useState('');
    const [loading, setLoading] = useState(false);

    const handlePermanentDelete = async () => {
        if (confirmText.toUpperCase() === 'DELETE') {
            const confirmed = window.confirm('Are you absolutely sure? This will delete all your data permanently.');
            if (!confirmed) return;

            setLoading(true);
            try {
                await AuthService.deleteAccount();
                alert('Your account has been permanently deleted.');
                navigate('/login');
            } catch (error) {
                console.error('Error deleting account:', error);
                alert('Failed to delete account. Please try again later.');
                setLoading(false);
            }
        }
    };

    const isDeleteDisabled = confirmText.toUpperCase() !== 'DELETE';

    return (
        <Layout>
            <div className="delete-account-container">
                <header className="delete-header">
                    <button className="back-btn" onClick={() => navigate('/profile-settings')}>
                        <ArrowLeft size={20} />
                    </button>
                    <h2>Dashboard</h2>
                </header>

                <div className="delete-content">
                    <div className="warning-icon-wrapper">
                        <AlertTriangle size={72} strokeWidth={1.5} />
                    </div>

                    <h1 className="delete-title">Delete Account</h1>
                    <p className="danger-text">Warning: This action cannot be undone.</p>

                    <div className="lost-info-card">
                        <h4>What will be lost:</h4>
                        <ul className="lost-list">
                            <li className="lost-item">All patient records and case history</li>
                            <li className="lost-item">Saved reports and analytics</li>
                            <li className="lost-item">Profile settings and preferences</li>
                            <li className="lost-item">Access to AI prediction models</li>
                        </ul>
                    </div>

                    <p className="confirmation-prompt">
                        To confirm deletion, please type <strong>DELETE</strong> in the box below.
                    </p>

                    <input
                        type="text"
                        className="confirm-input"
                        placeholder="DELETE"
                        value={confirmText}
                        onChange={(e) => setConfirmText(e.target.value)}
                    />

                    <div className="action-buttons">
                        <button
                            className="btn-permanently-delete"
                            disabled={isDeleteDisabled || loading}
                            onClick={handlePermanentDelete}
                        >
                            <LogOut size={18} />
                            {loading ? 'Deleting Account...' : 'Permanently Delete Account'}
                        </button>
                        <button
                            className="btn-cancel"
                            onClick={() => navigate('/profile-settings')}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default DeleteAccount;
