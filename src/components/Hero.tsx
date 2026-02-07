import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="pt-32 pb-16 px-6 text-center lg:text-left max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between min-h-[80vh]">
      <div className="lg:w-2/3">
        {/* Badge de Especialidade */}
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono text-sm font-bold tracking-wider">
          FULLSTACK // BACKEND_ENGINEER
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.1]">
          Arquitetando o <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-400">
            invisível e escalável
          </span>.
        </h1>

        <p className="mt-8 text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
          Especializado em construir os alicerces robustos que sustentam grandes aplicações. 
          Foco em performance de APIs, modelagem de dados e infraestrutura moderna.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          <button className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-500/40 hover:bg-indigo-700 hover:-translate-y-1 transition-all duration-200">
            Explorar Projetos
          </button>
          <button className="px-8 py-4 border-2 border-slate-200 dark:border-slate-700 dark:text-white rounded-xl font-bold hover:bg-slate-100 dark:hover:bg-slate-800 hover:-translate-y-1 transition-all duration-200">
            Ver GitHub
          </button>
        </div>
      </div>

      {/* Elemento Visual Tech (Opcional - Pode ser uma imagem sua no futuro) */}
      <div className="hidden lg:block w-1/3 opacity-20 dark:opacity-40 select-none pointer-events-none">
        <div className="text-[10rem] font-bold font-mono text-slate-200 dark:text-slate-700 flex flex-col leading-none">
          <span>{`{`}</span>
          <span className="ml-10">{`}`}</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;