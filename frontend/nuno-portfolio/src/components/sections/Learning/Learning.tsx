
import React from 'react';

import './Learning.css';

const Learning: React.FC = () => {
    return (
        <section className="section container learning-section">
            <h2 className="section-title">Ce que j'apprends en ce moment</h2>
            <div className="glass-panel learning-content">
                <p className="learning-intro">
                    Je me forme continuellement pour rester à la pointe de la technologie. Actuellement, je me concentre sur :
                </p>
                <ul className="learning-list">
                    <li className="learning-item">
                        <span className="arrow">➜</span>
                        <span><strong>Kubernetes Avancé</strong> : Opérateurs et Mesh (Istio)</span>
                    </li>
                    <li className="learning-item">
                        <span className="arrow">➜</span>
                        <span><strong>Rust</strong> : Pour des outils CLI performants</span>
                    </li>
                    <li className="learning-item">
                        <span className="arrow">➜</span>
                        <span><strong>Architecture Cloud Native</strong> : Patterns de résilience</span>
                    </li>
                </ul>
            </div>
        </section>
    );
};

export default Learning;
