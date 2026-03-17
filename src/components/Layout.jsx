import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, ClipboardList, BarChart2, User, Bell } from 'lucide-react';
import '../styles/Layout.css';

const Layout = ({ children, title }) => {
    const navigate = useNavigate();

    return (
        <div className="layout-root">
            {/* Top Header */}
            <header className="app-header">
                <div className="header-content">
                    <div className="header-left">
                        <img src="/assets/logo.png" alt="Logo" className="header-logo" />
                        <div className="header-text">
                            <span className="app-name">Health Monitor</span>
                            <span className="app-tagline">AI PREDICTION</span>
                        </div>
                    </div>
                    <div className="header-right">
                        <button className="icon-btn" onClick={() => navigate('/notifications')}>
                            <Bell size={24} />
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="main-content">
                {children}
            </main>

            {/* Navigation (Sidebar on Desktop, Bottom Nav on Mobile) */}
            <nav className="app-nav">
                <NavLink to="/home" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                    <Home size={24} />
                    <span>Home</span>
                </NavLink>
                <NavLink to="/cases" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                    <ClipboardList size={24} />
                    <span>Cases</span>
                </NavLink>
                <NavLink to="/reports" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                    <BarChart2 size={24} />
                    <span>Reports</span>
                </NavLink>
                <NavLink to="/profile" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                    <User size={24} />
                    <span>Profile</span>
                </NavLink>
            </nav>
        </div>
    );
};

export default Layout;
