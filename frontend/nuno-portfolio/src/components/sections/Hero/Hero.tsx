import React from 'react';

import './Hero.css';

const Hero: React.FC = () => {
    return (
        <section id="hero" className="hero-section">
            <div className="container hero-container">
                <div className="hero-content">
                    <h2 className="hero-greeting">Bonjour, je suis</h2>
                    <h1 className="hero-title">
                        <span className="text-gradient">Nuno Ferreira</span>
                    </h1>
                    <h3 className="hero-subtitle">
                        Administrateur Système & DevOps
                    </h3>
                    <p className="hero-description">
                        Administrateur système et DevOps passionné par l'automatisation, la conteneurisation et la virtualisation.
                    </p>
                    <div className="hero-actions">
                        <a href="#projects" className="btn btn-primary">Voir mes projets</a>
                        <a href="#contact" className="btn btn-secondary">Me contacter</a>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="glow-circle circle-1"></div>
                    <div className="glow-circle circle-2"></div>
                    <div className="glass-card-visual">
                        <div className="code-snippet">
                            <div className="dot-row">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                            </div>
                            <pre>
                                <code>
                                    <span className="keyword">const</span> <span className="variable">profile</span> = {'{'}<br />
                                    &nbsp;&nbsp;<span className="property">role</span>: <span className="string">'DevOps Engineer'</span>,<br />
                                    &nbsp;&nbsp;<span className="property">passion</span>: <span className="string">'Automation'</span>,<br />
                                    &nbsp;&nbsp;<span className="property">goal</span>: <span className="string">'Reliability'</span><br />
                                    {'}'};
                                </code>
                            </pre>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
