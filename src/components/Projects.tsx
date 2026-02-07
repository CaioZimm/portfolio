import React from 'react';

interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
}

const projects: Project[] = [
  {
    title: "E-commerce API",
    description: "Arquitetura de microsserviços com Node.js e RabbitMQ para processamento de pagamentos.",
    tags: ["Node.js", "Redis", "TypeScript"],
    link: "#"
  },
  {
    title: "Real-time Chat",
    description: "Servidor WebSocket escalável suportando milhares de conexões simultâneas.",
    tags: ["Socket.io", "Express", "Docker"],
    link: "#"
  }
];

const Projects: React.FC = () => (
  <section className="py-20 px-6 max-w-7xl mx-auto">
    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12 flex items-center gap-4">
      <span className="text-indigo-600 font-mono">03.</span> Projetos em Destaque
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {projects.map((project) => (
        <div key={project.title} className="group p-8 bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 transition-all shadow-sm hover:shadow-xl">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-500 transition-colors">
            {project.title}
          </h3>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            {project.description}
          </p>
          <div className="mt-6 flex gap-2 flex-wrap">
            {project.tags.map(tag => (
              <span key={tag} className="px-3 py-1 text-xs font-mono bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full border border-indigo-200 dark:border-indigo-800">
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;