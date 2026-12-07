import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function getInitialTheme() {
  return localStorage.theme !== 'light';
}

export default function Navbar() {
  const [isDarkMode, setIsDarkMode] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  const toggleTheme = () => {
    const nextTheme = !isDarkMode;
    localStorage.theme = nextTheme ? 'dark' : 'light';
    setIsDarkMode(nextTheme);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="site-nav">
      <div className="site-nav__inner">
        <Link to="/" className="site-nav__brand" aria-label="Daang Comscie home" onClick={scrollToTop}>
          <img className="site-nav__brand-icon" src="/icons.png" alt="" aria-hidden="true" />
          <span>daang-comscie</span>
        </Link>

        <div className="site-nav__links">
          <Link to="/" className="site-nav__link" onClick={scrollToTop}>Home</Link>
          <Link to="/about" className="site-nav__link">About</Link>
          <Link to="/contact" className="site-nav__link">Contact</Link>
          <span className="site-nav__divider" aria-hidden="true" />
          <button
            type="button"
            onClick={toggleTheme}
            className="site-nav__theme"
            aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
            aria-pressed={isDarkMode}
          >
            <span aria-hidden="true">{isDarkMode ? '☼' : '☾'}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
