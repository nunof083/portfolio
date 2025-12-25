

const Footer = () => {
    return (
        <footer className="footer" id="contact">
            <div className="container footer-container">
                <div style={{ marginBottom: '2rem' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Restons en contact</h3>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <a href="mailto:nunof083@gmail.com" className="btn btn-secondary">Email</a>
                        <a href="https://linkedin.com/in/nuno-ferreira-web1/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">LinkedIn</a>
                        <a href="https://github.com/nunof083" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">GitHub</a>
                    </div>
                </div>
                <p>
                    Built with <span className="heart">♥</span> and React.
                </p>
                <p className="copyright">
                    © {new Date().getFullYear()} Nuno Ferreira. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
