import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ThemeToggle } from '@/components/common';

interface HeaderProps {
    theme: 'light' | 'dark';
    toggleTheme: () => void;
}

const Header = ({ theme, toggleTheme }: HeaderProps) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
            <div className="container header-container">
                <div className="logo">
                    <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
                        Nuno<span className="logo-dot">.</span>
                    </Link>
                </div>
                <nav className="nav">
                    <NavLink to="/about" className={({ isActive }: { isActive: boolean }) => `nav-link ${isActive ? 'active' : ''}`}>À propos</NavLink>
                    <NavLink to="/experience" className={({ isActive }: { isActive: boolean }) => `nav-link ${isActive ? 'active' : ''}`}>Parcours</NavLink>
                    <NavLink to="/projects" className={({ isActive }: { isActive: boolean }) => `nav-link ${isActive ? 'active' : ''}`}>Projets</NavLink>
                    <NavLink to="/information" className={({ isActive }: { isActive: boolean }) => `nav-link ${isActive ? 'active' : ''}`}>Informations</NavLink>
                </nav>
                <div className="header-actions">
                    <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
                </div>
            </div>
        </header>
    );
};

export default Header;
