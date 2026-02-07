import React from 'react';

interface HeaderProps {
  darkMode: boolean;
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ darkMode, toggleTheme }) => (
  <nav className="fixed w-full top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
    <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
      <div className="text-xl font-bold font-mono text-indigo-600 dark:text-indigo-400">
        &lt;CaioV.ts /&gt;
      </div>
      
      <button 
        onClick={toggleTheme}
        className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-yellow-400 hover:scale-110 transition-transform"
      >
        {darkMode ? '☀️' : '🌙'}
      </button>
    </div>
  </nav>
);

export default Header;