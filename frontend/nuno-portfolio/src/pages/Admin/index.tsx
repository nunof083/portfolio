import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '@/components/common/Section/Section.css';
import ProjectsManager from './components/ProjectsManager';
import SkillsManager from './components/SkillsManager';
import ExperienceManager from './components/ExperienceManager';
import LearningManager from './components/LearningManager';

const AdminDashboard: React.FC = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('projects');

    const handleLogout = () => {
        logout();
        navigate('/admin/login');
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'projects':
                return <ProjectsManager />;
            case 'skills':
                return <SkillsManager />;
            case 'experience':
                return <ExperienceManager />;
            case 'learning':
                return <LearningManager />;
            default:
                return <div>Select a tab</div>;
        }
    };

    return (
        <div className="admin-dashboard" style={{ paddingTop: '100px', minHeight: '100vh', paddingLeft: '2rem', paddingRight: '2rem' }}>
            <div className="glass-panel" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h1 className="section-title" style={{ margin: 0 }}>Admin Dashboard</h1>
                    <button onClick={handleLogout} className="btn btn-primary" style={{ background: '#ef4444', borderColor: '#ef4444' }}>
                        Logout
                    </button>
                </div>

                <div style={{ display: 'flex', gap: '2rem' }}>
                    <div style={{ width: '200px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {['projects', 'skills', 'experience', 'learning'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                style={{
                                    padding: '1rem',
                                    textAlign: 'left',
                                    background: activeTab === tab ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                                    border: '1px solid var(--border-subtle)',
                                    borderRadius: '8px',
                                    color: 'var(--text-primary)',
                                    cursor: 'pointer',
                                    textTransform: 'capitalize'
                                }}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                    <div style={{ flex: 1, background: 'rgba(255, 255, 255, 0.05)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                        {renderContent()}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
