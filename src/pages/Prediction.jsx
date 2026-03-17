import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, ChevronLeft } from 'lucide-react';
import '../styles/Prediction.css';

const Prediction = () => {
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState('Gathering clinical data...');
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((oldProgress) => {
                if (oldProgress === 100) {
                    clearInterval(timer);
                    setTimeout(() => navigate('/one-year-prediction'), 800);
                    return 100;
                }
                const diff = Math.random() * 12;
                const newProgress = Math.min(oldProgress + diff, 100);

                if (newProgress > 85) setStatus('Generating AI prediction...');
                else if (newProgress > 60) setStatus('Processing risk factors...');
                else if (newProgress > 30) setStatus('Analyzing correlations...');

                return newProgress;
            });
        }, 500);

        return () => clearInterval(timer);
    }, [navigate]);

    return (
        <div className="prediction-root">
            <header className="step-header">
                <button className="back-btn" onClick={() => navigate('/home')}>
                    <ChevronLeft size={24} />
                </button>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>AI Prediction</h3>
            </header>

            <div className="prediction-content">
                <div className="circle-background">
                    <div className="brain-card">
                        <Brain size={60} color="#2563EB" />
                    </div>
                </div>

                <h1 className="analysis-title">Analyzing Health Data</h1>
                <p className="analysis-status">{status}</p>

                <div className="progress-container">
                    <div className="progress-track">
                        <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Prediction;
