import React from 'react';
import { useTheme } from '../../hooks/useTheme';
import { useTranslation } from 'react-i18next';
import { Moon, Sun } from 'lucide-react';
import { cn } from '../../lib/utils';

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { i18n } = useTranslation();
  const lang = i18n.resolvedLanguage || 'pt';

  const setLang = (newLang: string) => {
    i18n.changeLanguage(newLang);
  };

  return (
    <nav className="fixed w-full top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
        <div className="text-xl font-bold font-mono text-indigo-600 dark:text-indigo-400">
          &lt;CaioV.ts /&gt;
        </div>
        
        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-full border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setLang('pt')}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-mono font-bold transition-all",
                lang === 'pt' 
                  ? "bg-indigo-600 text-white shadow-sm" 
                  : "text-slate-500 hover:text-indigo-500"
              )}
            >
              PT
            </button>
            <button
              onClick={() => setLang('en')}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-mono font-bold transition-all",
                lang === 'en' 
                  ? "bg-indigo-600 text-white shadow-sm" 
                  : "text-slate-500 hover:text-indigo-500"
              )}
            >
              EN
            </button>
          </div>

          <div className="w-px h-6 bg-slate-200 dark:bg-slate-700"></div>

          <button 
            onClick={toggleTheme}
            aria-label="Toggle Dark Mode"
            className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-indigo-600 dark:hover:text-yellow-400 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
