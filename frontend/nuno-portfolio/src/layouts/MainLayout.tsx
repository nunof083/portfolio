import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Header, Footer, ScrollToTop } from '@/components/layout';

const MainLayout = () => {
    const [theme, setTheme] = useState<'light' | 'dark'>('light');

    useEffect(() => {
        document.body.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    return (
        <div className="app">
            <ScrollToTop />
            <Header theme={theme} toggleTheme={toggleTheme} />
            <main>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;
