import React from 'react';
import Section from '../components/Section';
import SkillBadge from '../components/SkillBadge';
import './Skills.css';

const Skills: React.FC = () => {
    const skills = {
        languages: ['Bash', 'Python', 'JavaScript', 'Go', 'SQL'],
        tools: ['Git', 'Docker', 'Kubernetes', 'Ansible', 'Terraform', 'Jenkins'],
        systems: ['Linux (Debian/RHEL)', 'Windows Server', 'Nginx', 'Apache'],
        cloud: ['AWS', 'Azure', 'Google Cloud', 'DigitalOcean']
    };

    return (
        <Section id="skills" title="Compétences Techniques" subtitle="Ma boîte à outils pour construire et maintenir des infrastructures.">
            <div className="skills-grid">
                <div className="skill-category glass-panel">
                    <h3>Langages & Scripting</h3>
                    <div className="skill-list">
                        {skills.languages.map(skill => (
                            <SkillBadge key={skill} name={skill} category="language" />
                        ))}
                    </div>
                </div>

                <div className="skill-category glass-panel">
                    <h3>Outils DevOps</h3>
                    <div className="skill-list">
                        {skills.tools.map(skill => (
                            <SkillBadge key={skill} name={skill} category="tool" />
                        ))}
                    </div>
                </div>

                <div className="skill-category glass-panel">
                    <h3>Systèmes & Serveurs</h3>
                    <div className="skill-list">
                        {skills.systems.map(skill => (
                            <SkillBadge key={skill} name={skill} category="other" />
                        ))}
                    </div>
                </div>

                <div className="skill-category glass-panel">
                    <h3>Cloud & Infrastructure</h3>
                    <div className="skill-list">
                        {skills.cloud.map(skill => (
                            <SkillBadge key={skill} name={skill} category="cloud" />
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default Skills;
