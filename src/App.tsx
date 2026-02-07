import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Terminal from './components/Terminal';
import Projects from './components/Projects';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('theme') === 'dark' || 
    (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <Header darkMode={darkMode} toggleTheme={() => setDarkMode(!darkMode)} />
      <main>
        <Hero />
        <Terminal />
        <Projects />
      </main>
      <footer className="py-20 text-center text-slate-500 font-mono text-sm">
        &copy; 2026 // CAIO V. // BUILT_WITH_TYPESCRIPT
      </footer>
    </div>
  );
};

export default App;