import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import Information from './pages/Information';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

// Component to handle scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="app">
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

          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/information" element={<Information />} />
              <Route path="/admin/login" element={<Login />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/admin" element={<AdminDashboard />} />
              </Route>
            </Routes>
          </main>

          <footer className="footer" id="contact">
            <div className="container footer-container">
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Restons en contact</h3>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                  <a href="mailto:contact@nuno.dev" className="btn btn-secondary">Email</a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">LinkedIn</a>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">GitHub</a>
                </div>
              </div>
              <p>
                Built with <span className="heart">♥</span> and React.
              </p>
              <p className="copyright">
                © {new Date().getFullYear()} Nuno Portfolio. All rights reserved.
              </p>
            </div>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
