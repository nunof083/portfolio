import React from 'react';
import './ThemeToggle.css';

interface ThemeToggleProps {
    theme: 'light' | 'dark';
    toggleTheme: () => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, toggleTheme }) => {
    return (
        <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
            {theme === 'light' ? (
                <span className="icon">🌙</span> // Moon for Light mode (switch to dark)
            ) : (
                <span className="icon">☀️</span> // Sun for Dark mode (switch to light)
            )}
        </button>
    );
};

export default ThemeToggle;
