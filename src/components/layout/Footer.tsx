import React from 'react';
import { Mail, Code2, Briefcase } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between gap-8">

        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            {t('footer.talk')}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md">
            {t('footer.desc')}
          </p>
          <a
            href="mailto:caiovenancio06@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition-colors"
          >
            <Mail size={18} />
            caiovenancio06@gmail.com
          </a>
        </div>

        <div className="flex flex-col items-center text-center px-4 group max-w-[280px]">
          <p className="text-slate-600 dark:text-slate-400 italic font-medium transition-colors group-hover:text-slate-900 dark:group-hover:text-slate-200 text-sm leading-relaxed">
            {t('footer.quote')}
          </p>
          <span className="text-[10px] sm:text-xs font-bold text-indigo-500/80 dark:text-indigo-400/80 mt-2 italic tracking-widest transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
            {t('footer.verse')}
          </span>
        </div>

        <div className="flex flex-col items-center md:items-end gap-6">
          <div className="flex gap-4">
            {[
              { icon: Code2, link: "https://github.com/CaioZimm", label: "GitHub" },
              { icon: Briefcase, link: "https://www.linkedin.com/in/caio-claudino-venancio/", label: "LinkedIn" }
            ].map((social, idx) => {
              const Icon = social.icon;
              return (
                <a
                  key={idx}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-3 bg-slate-100 dark:bg-slate-900 rounded-full text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:scale-110 transition-all"
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>

          <div className="text-slate-500 font-mono text-sm text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} // CAIO VENANCIO</p>
            <p className="mt-1 opacity-50">PHP // Laravel // Node.js // TypeScript</p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
