import React from 'react';
import { ArrowRight, Code2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const Hero: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="relative pt-32 pb-16 px-6 min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/20 dark:bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between w-full relative z-10">
        <div className="lg:w-2/3 text-center lg:text-left">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full",
              "border border-slate-200 dark:border-slate-800",
              "bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm",
              "text-sm font-mono font-medium text-slate-600 dark:text-slate-400"
            )}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            FULLSTACK // LARAVEL & NODE.JS
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.1] tracking-tight"
          >
            {t('hero.dev')} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400">
              {t('hero.robust')}
            </span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
          >
            {t('hero.desc1')}
            <strong className="text-indigo-600 dark:text-indigo-400 font-semibold">PHP (Laravel)</strong> {t('hero.and')}
            <strong className="text-indigo-600 dark:text-indigo-400 font-semibold">Node.js</strong>
            {t('hero.db')}
            <strong className="text-slate-800 dark:text-slate-200 font-semibold">{t('hero.dbTypes')}</strong>
            {t('hero.infra')}
            <strong className="text-slate-800 dark:text-slate-200 font-semibold">Docker</strong>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <a
              href="#projects"
              className="group flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold hover:scale-105 active:scale-95 transition-all duration-200"
            >
              {t('hero.explore')}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://github.com/CaioZimm"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-slate-200 dark:border-slate-800 dark:text-white rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <Code2 size={20} />
              {t('hero.github')}
            </a>
          </motion.div>
        </div>

        {/* Visual Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="hidden lg:flex w-1/3 justify-end items-center relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-purple-500/10 blur-3xl rounded-full" />
          <div className="text-[12rem] font-bold font-mono text-slate-100 dark:text-slate-800/50 leading-none select-none z-10 hover:text-slate-200 dark:hover:text-slate-800 transition-colors duration-500 cursor-default">
            {`</>`}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;