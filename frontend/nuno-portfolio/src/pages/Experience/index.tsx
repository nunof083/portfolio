import React from 'react';
import '@/components/common/Section/Section.css'; // Reusing section styles

const Experience: React.FC = () => {
    const experiences = [
        {
            id: 1,
            role: 'DevOps Engineer',
            company: 'Tech Solutions Inc.',
            period: '2022 - Présent',
            description: 'Automatisation des déploiements CI/CD, gestion de clusters Kubernetes, et optimisation des coûts cloud (AWS).',
            type: 'work'
        },
        {
            id: 2,
            role: 'Administrateur Système Junior',
            company: 'DataCorp',
            period: '2020 - 2022',
            description: 'Maintenance des serveurs Linux, scripting Bash/Python pour les tâches récurrentes, et support niveau 2.',
            type: 'work'
        },
        {
            id: 3,
            role: 'Master Cloud Computing',
            company: 'Université de Technologie',
            period: '2018 - 2020',
            description: 'Spécialisation en architectures distribuées et sécurité des réseaux.',
            type: 'education'
        }
    ];

    return (
        <div className="page-experience" style={{ paddingTop: '100px', paddingBottom: '4rem' }}>
            <div className="container">
                <h2 className="section-title">Mon Parcours</h2>
                <p className="section-subtitle">Expériences & Formations</p>

                <div className="timeline" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '3rem' }}>
                    {experiences.map((exp) => (
                        <div key={exp.id} className="glass-panel" style={{ padding: '2rem', position: 'relative', borderLeft: '4px solid var(--accent-primary)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                                <h3 style={{ margin: 0, fontSize: '1.5rem' }}>{exp.role}</h3>
                                <span style={{
                                    background: 'var(--btn-secondary-bg)',
                                    padding: '4px 12px',
                                    borderRadius: '20px',
                                    fontSize: '0.9rem',
                                    color: 'var(--accent-primary)',
                                    fontWeight: '600',
                                    border: '1px solid var(--border-subtle)'
                                }}>
                                    {exp.period}
                                </span>
                            </div>
                            <h4 style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontWeight: '500' }}>
                                {exp.company} • {exp.type === 'work' ? 'Expérience Pro' : 'Formation'}
                            </h4>
                            <p style={{ color: 'var(--text-secondary)' }}>
                                {exp.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Experience;
