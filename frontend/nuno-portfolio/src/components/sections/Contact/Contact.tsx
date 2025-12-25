import React from 'react';
import { Section } from '@/components/common';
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
                    <a href="mailto:nunof083@gmail.com" className="contact-btn">
                        <span className="icon">✉️</span> Envoyer un email
                    </a>
                    <a href="https://github.com/nf083" target="_blank" rel="noopener noreferrer" className="contact-btn">
                        <span className="icon">🐙</span> GitHub
                    </a>
                    <a href="https://www.linkedin.com/in/nuno-ferreira-web1/" target="_blank" rel="noopener noreferrer" className="contact-btn">
                        <span className="icon">💼</span> LinkedIn
                    </a>
                </div>
            </div>
        </Section>
    );
};

export default Contact;
