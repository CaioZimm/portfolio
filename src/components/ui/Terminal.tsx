import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Terminal: React.FC = () => {
  const [typedCommand, setTypedCommand] = useState('');
  const [showResult, setShowResult] = useState(false);

  const fullCommand = 'stats --dev';

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < fullCommand.length) {
        setTypedCommand(fullCommand.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => setShowResult(true), 400);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section className="py-20 px-6 w-full max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="bg-[#1e1e1e] rounded-xl shadow-2xl shadow-indigo-500/10 border border-slate-700 overflow-hidden font-mono text-sm md:text-base relative group"
      >
        {/* Top bar */}
        <div className="bg-slate-800/80 backdrop-blur-sm p-3 flex items-center justify-between border-b border-slate-700">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors"></div>
            <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors"></div>
          </div>
          <div className="text-slate-400 text-xs flex-1 text-center font-medium">caio@macbook-pro:~</div>
          <div className="w-12"></div> {/* spacer para centralizar o texto */}
        </div>

        {/* Content */}
        <div className="p-6 min-h-[250px]">
          <div className="flex items-center gap-2">
            <span className="text-green-400 font-bold">➜</span>
            <span className="text-cyan-400 font-bold">~</span>
            <span className="text-white">{typedCommand}</span>
            {!showResult && <span className="w-2 h-5 bg-slate-300 animate-pulse ml-1 inline-block align-middle" />}
          </div>

          {showResult && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 ml-4"
            >
              <p><span className="text-purple-400">name:</span> <span className="text-orange-300">"Caio Claudino Venancio"</span></p>
              <p><span className="text-purple-400">role:</span> <span className="text-orange-300">"Fullstack Developer"</span></p>
              <p><span className="text-purple-400">main_focus:</span> <span className="text-orange-300">"REST APIs, Laravel & Node.js Ecosystem"</span></p>
              <p><span className="text-purple-400">tech_stack:</span> [</p>
              <p className="ml-4 text-orange-300">"PHP", "Laravel", "Node.js", "TypeScript",</p>
              <p className="ml-4 text-orange-300">"React", "MySQL", "Docker", "Linux",</p>
              <p className="ml-4 text-orange-300">"Tailwind CSS", "Git & GitHub"</p>
              <p>]</p>
            </motion.div>
          )}

          {showResult && (
            <div className="mt-4 flex items-center gap-2">
              <span className="text-green-400 font-bold">➜</span>
              <span className="text-cyan-400 font-bold">~</span>
              <span className="w-2 h-5 bg-slate-300 animate-pulse ml-1 inline-block align-middle" />
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default Terminal;