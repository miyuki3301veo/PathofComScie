import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const navLinkClasses =
    'rounded-lg px-3 py-2 text-slate-700 transition-colors hover:bg-brand-light/50 hover:text-brand-DEFAULT focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-DEFAULT dark:text-slate-300 dark:hover:bg-brand-DEFAULT/20 dark:hover:text-brand-light dark:focus-visible:outline-brand-light';

  // Check local storage for theme preference on load
  useEffect(() => {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDarkMode(true);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-brand-dark/80 backdrop-blur-md shadow-sm border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="text-xl font-bold">
            <span className="bg-gradient-to-r from-sky-300 to-blue-900 bg-clip-text text-transparent [-webkit-text-stroke:1px_#000000]">
              daang-comscie
            </span>
          </Link>

          {/* Links */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            <Link to="/" className={navLinkClasses}>Home</Link>
            <Link to="/about" className={navLinkClasses}>About</Link>
            <Link to="/contact" className={navLinkClasses}>Contact</Link>
            
            {/* Theme Toggle Button */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}