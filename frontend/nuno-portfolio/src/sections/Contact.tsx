import React from 'react';
import Section from '../components/Section';
import './Contact.css';

const Contact: React.FC = () => {
    return (
        <Section id="contact" title="Contact">
            <div className="contact-container">
                <p className="contact-text">
                    Je suis toujours ouvert aux nouvelles opportunités et collaborations.
                    Que vous ayez une question ou juste envie de dire bonjour, n'hésitez pas !
                </p>
                <div className="contact-methods">
                    <a href="mailto:contact@example.com" className="contact-btn">
                        <span className="icon">✉️</span> Envoyer un email
                    </a>
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-btn">
                        <span className="icon">🐙</span> GitHub
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-btn">
                        <span className="icon">💼</span> LinkedIn
                    </a>
                </div>
            </div>
        </Section>
    );
};

export default Contact;
