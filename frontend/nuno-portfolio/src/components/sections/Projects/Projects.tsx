import React from 'react';
import { Section } from '@/components/common';
import './Projects.css';

const Projects: React.FC = () => {
    const projects = [
        {
            title: 'Auto-Deploy Pipeline',
            description: 'Pipeline CI/CD complet avec Jenkins et Docker pour le déploiement automatique d\'applications Node.js.',
            tags: ['Jenkins', 'Docker', 'Node.js'],
            link: '#'
        },
        {
            title: 'K8s Cluster Monitor',
            description: 'Dashboard de monitoring pour cluster Kubernetes utilisant Prometheus et Grafana.',
            tags: ['Kubernetes', 'Prometheus', 'Grafana'],
            link: '#'
        },
        {
            title: 'Ansible Server Setup',
            description: 'Collection de playbooks Ansible pour la configuration automatique de serveurs web sécurisés.',
            tags: ['Ansible', 'Linux', 'Security'],
            link: '#'
        }
    ];

    return (
        <Section id="projects" title="Projets Récents" subtitle="Une sélection de mes travaux personnels et professionnels.">
            <div className="projects-grid">
                {projects.map((project, index) => (
                    <div key={index} className="project-card glass-panel">
                        <div className="project-content">
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                            <div className="project-tags">
                                {project.tags.map(tag => (
                                    <span key={tag} className="project-tag">{tag}</span>
                                ))}
                            </div>
                            <a href={project.link} className="project-link">Voir le projet <span className="arrow">→</span></a>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
};

export default Projects;
