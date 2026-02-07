import React from 'react';

interface BioData {
  name: string;
  role: string;
  stack: string[];
  focus: string;
}

const Terminal: React.FC = () => {
  const bio: BioData = {
    name: "Caio V.",
    role: "Fullstack Developer",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Docker"],
    focus: "Backend Architecture"
  };

  return (
    <section className="py-20 px-6 max-w-4xl mx-auto">
      <div className="bg-[#1e1e1e] rounded-xl shadow-2xl border border-slate-700 overflow-hidden font-mono">
        <div className="bg-slate-800 p-3 flex gap-2 border-b border-slate-700">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="p-6 text-sm md:text-base">
          <div className="flex gap-2">
            <span className="text-green-400">➜</span>
            <span className="text-white font-bold">stats --dev</span>
          </div>
          <div className="mt-4 ml-4">
            <p><span className="text-purple-400">name:</span> <span className="text-orange-300">"{bio.name}"</span></p>
            <p><span className="text-purple-400">main_focus:</span> <span className="text-orange-300">"{bio.focus}"</span></p>
            <p><span className="text-purple-400">tech_stack:</span> [
              {bio.stack.map((s, i) => (
                <span key={s} className="text-orange-300">"{s}"{i < bio.stack.length - 1 ? ', ' : ''}</span>
              ))}
            ]</p>
          </div>
          <div className="mt-4 flex gap-2">
            <span className="text-green-400">➜</span>
            <span className="w-2 h-5 bg-slate-500 animate-pulse"></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Terminal;