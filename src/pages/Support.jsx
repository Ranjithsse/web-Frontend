import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, HelpCircle, ChevronDown } from 'lucide-react';
import '../styles/Support.css';

const Support = () => {
    const navigate = useNavigate();
    const [activeFaq, setActiveFaq] = useState(null);

    const faqs = [
        {
            id: 1,
            question: "How accurate is the prediction?",
            answer: "The AI model (v2.4) has a verified accuracy of 96.5% based on clinical trials and historical data analysis of over 54,000 cases."
        },
        {
            id: 2,
            question: "How is my data protected?",
            answer: "We use end-to-end encryption and HIPAA-compliant servers. Your data is stored securely and never shared with third parties without explicit consent."
        },
        {
            id: 3,
            question: "Can I export the reports?",
            answer: "Yes, you can export reports in PDF and Excel formats directly from the 'Reports' section on each patient case."
        }
    ];

    const toggleFaq = (id) => {
        setActiveFaq(activeFaq === id ? null : id);
    };

    return (
        <div className="support-page-wrapper">
            <div className="support-container">
                <header className="support-header">
                    <button className="back-btn" onClick={() => navigate('/profile')}>
                        <ArrowLeft size={24} />
                    </button>
                    <h2>Help & Support</h2>
                </header>

                <div className="support-content">
                    <div className="help-icon-wrapper">
                        <HelpCircle size={40} />
                    </div>

                    <h1>Help & Support</h1>
                    <p className="support-subtitle">How can we assist you today?</p>

                    <h2 className="faq-section-title">Frequently Asked Questions</h2>

                    <div className="faq-list">
                        {faqs.map((faq) => (
                            <div
                                key={faq.id}
                                className={`faq-item ${activeFaq === faq.id ? 'active' : ''}`}
                            >
                                <div
                                    className="faq-question-row"
                                    onClick={() => toggleFaq(faq.id)}
                                >
                                    <p className="faq-question">{faq.question}</p>
                                    <ChevronDown size={20} className="chevron-icon" />
                                </div>
                                <div className="faq-answer-wrapper">
                                    <div className="faq-divider"></div>
                                    <p className="faq-answer">{faq.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        className="back-footer-btn"
                        onClick={() => navigate('/profile')}
                    >
                        Back
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Support;
