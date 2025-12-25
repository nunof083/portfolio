import React from 'react';
import { SiLinkedin, SiGithub, SiGmail } from 'react-icons/si';
import '@/components/common/Section/Section.css';
import cvFile from '../../assets/Nuno_Almeida_Ferreira_CV.pdf';

const Information: React.FC = () => {
    return (
        <div className="page-information" style={{ paddingTop: '100px', paddingBottom: '4rem' }}>
            <div className="container">
                <h2 className="section-title">Informations</h2>

                <div className="glass-panel" style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                        {/* CV Section */}
                        <div style={{ textAlign: 'center' }}>
                            <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Mon CV</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                                Vous pouvez visualiser mon CV ci-dessous ou le télécharger au format PDF.
                            </p>

                            <div style={{ marginBottom: '1.5rem', border: '1px solid var(--border-subtle)', borderRadius: '8px', overflow: 'hidden', height: '500px' }}>
                                <iframe
                                    src={cvFile}
                                    width="100%"
                                    height="100%"
                                    style={{ border: 'none' }}
                                    title="CV Preview"
                                />
                            </div>

                            <a href={cvFile} download="Nuno_Almeida_Ferreira_CV.pdf" className="btn btn-primary">
                                Télécharger le CV
                            </a>
                        </div>

                        <hr style={{ borderColor: 'var(--border-subtle)', opacity: 0.5 }} />

                        {/* Contact Section */}
                        <div style={{ textAlign: 'center' }}>
                            <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Me Contacter</h3>
                            <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                                <a href="mailto:nunof083@gmail.com" className="contact-link" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', textDecoration: 'none' }}>
                                    <div style={{ fontSize: '2rem', color: '#EA4335' }}><SiGmail /></div>
                                    <span>Email</span>
                                </a>
                                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-link" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', textDecoration: 'none' }}>
                                    <div style={{ fontSize: '2rem', color: '#0A66C2' }}><SiLinkedin /></div>
                                    <span>LinkedIn</span>
                                </a>
                                <a href="https://github.com/nunof083" target="_blank" rel="noopener noreferrer" className="contact-link" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', textDecoration: 'none' }}>
                                    <div style={{ fontSize: '2rem', color: 'var(--text-primary)' }}><SiGithub /></div>
                                    <span>GitHub</span>
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Information;
