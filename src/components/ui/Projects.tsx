import React, { useState } from 'react';
import { ArrowRight, Code2, Coins, Heart, Notebook, Server, X, CheckCircle2, Globe, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';

interface ProjectDetail {
  title: string;
  tagline: { pt: string; en: string };
  shortDesc: { pt: string; en: string };
  problem: { pt: string; en: string };
  features: { pt: string[]; en: string[] };
  challenges: { pt: string; en: string };
  tags: string[];
  link: string;
  deploy?: string;
  badge?: string;
  icon: React.ElementType;
  colorClass: string;
}

const projectsData: ProjectDetail[] = [
  {
    title: "CRYPTO PLATFORM",
    badge: "1º",
    icon: Coins,
    colorClass: "from-emerald-500/10 via-teal-500/10 to-cyan-500/10 border-emerald-500/30",
    tagline: {
      pt: "Arquitetura Monorepo escalável para conversão e análise de criptomoedas em tempo real.",
      en: "Scalable Monorepo architecture for real-time cryptocurrency conversion and analytics."
    },
    shortDesc: {
      pt: "Plataforma Full Stack de alta performance para monitoramento e conversão de criptoativos. Estruturada em arquitetura Monorepo com desacoplamento total entre API própria em camadas, consumo de provedores externos, autenticação JWT, cache e orquestração Docker.",
      en: "High-performance Full Stack platform for cryptocurrency tracking and conversion. Structured in a Monorepo architecture with complete decoupling between a layered custom API, external provider integration, JWT authentication, caching, and Docker orchestration."
    },
    problem: {
      pt: "Aplicações financeiras exigem alta disponibilidade, integridade de dados e resiliência a falhas ou lentidão de APIs externas. O projeto resolve a dispersão de dados e a latência de conversões ao centralizar múltiplas fontes em um gateway próprio com cache otimizado e histórico auditável.",
      en: "Financial applications require high availability, data integrity, and resilience against slow or failing external APIs. This project solves data fragmentation and conversion latency by unifying multiple external sources into a proprietary gateway with optimized caching and auditable history."
    },
    features: {
      pt: [
        "Motor de cotação e conversão multi-moeda em tempo real",
        "Gestão de carteira de criptoativos favoritos e tracking de variações",
        "Histórico transacional persistente no banco de dados com auditoria",
        "Autenticação e autorização seguras baseadas em tokens JWT",
        "Ambiente 100% containerizado e orquestrado com Docker"
      ],
      en: [
        "Real-time multi-currency conversion and quotation engine",
        "Favorite crypto asset management and price variance tracking",
        "Persistent transactional history in database with audit trails",
        "Secure authentication and authorization powered by JWT tokens",
        "100% containerized and orchestrated environment with Docker"
      ]
    },
    challenges: {
      pt: "O maior desafio de engenharia foi modelar a comunicação entre pacotes no Monorepo e garantir isolamento de contêineres sem dificuldades de build. Como diferencial técnico, destaco a arquitetura estritamente dividida em camadas (Controller, Service, Repository), isolando a regra de negócio do transporte web e aplicando estratégias de cache para evitar sobrecarga de rate limits das APIs de criptomoedas.",
      en: "The core engineering challenge involved structuring cross-package communication across the Monorepo and maintaining clean container isolation without build bottlenecks. Key technical highlights include a strict layered architecture (Controller, Service, Repository) that decouples core domain logic from transport layers, alongside caching strategies to bypass third-party API rate limits."
    },
    tags: ["Node.js", "TypeScript", "React", "Docker", "JWT", "Tailwind CSS", "Clean Architecture", "REST API", "Redis Cache"],
    link: "https://github.com/CaioZimm/MONOREPO-CRYPTO",
    deploy: "https://crypto-platformm.vercel.app"
  },
  {
    title: "GEOQUEST",
    badge: "2º",
    icon: Globe, // Map ou Globe
    colorClass: "from-emerald-500/10 via-green-500/10 to-teal-500/10 border-emerald-500/30",
    tagline: {
      pt: "Jogo diário focado em geografia e impulsionado por Inteligência Artificial.",
      en: "A daily geography game powered by Artificial Intelligence."
    },
    shortDesc: {
      pt: "Uma plataforma Full Stack que transforma o aprendizado de geografia em um hábito diário. O GeoQuest oferece um desafio global diário, modo infinito gerado por IA, autenticação de usuários, acompanhamento de estatísticas e um ranking global competitivo.",
      en: "A Full Stack platform that turns geography learning into a daily habit. GeoQuest features a global daily challenge, an AI-generated infinite mode, user authentication, stats tracking, and a competitive global leaderboard."
    },
    problem: {
      pt: "Jogos educacionais tradicionais costumam ter conteúdo estático e esgotável, limitando a retenção de usuários. O GeoQuest soluciona isso utilizando um backend em Python que integra IA generativa para criar um 'Modo Infinito' dinâmico, além de um desafio diário sincronizado globalmente para criar senso de comunidade.",
      en: "Traditional educational games often have static, exhaustible content, limiting user retention. GeoQuest solves this by using a Python backend that integrates generative AI to create a dynamic 'Infinite Mode', alongside a globally synchronized daily challenge to build community engagement."
    },
    features: {
      pt: [
        "Desafio Diário sincronizado e Modo Infinito gerado por IA",
        "Sistema de autenticação completo (NextAuth + Google OAuth + JWT)",
        "Painel de Líderes e estatísticas de jogadores em tempo real",
        "Dashboard Administrativo e banco de dados relacional"
      ],
      en: [
        "Synchronized Daily Challenge and AI-generated Infinite Mode",
        "Complete authentication system (NextAuth + Google OAuth + JWT)",
        "Global Leaderboards and real-time player statistics",
        "Administrative Dashboard and relational database"
      ]
    },
    challenges: {
      pt: "O maior desafio arquitetônico foi orquestrar a comunicação segura entre o frontend em Next.js e o backend em FastAPI, gerenciando rotinas de sincronização de usuários via OAuth e otimizando pools de conexão com o banco de dados PostgreSQL em um ambiente serverless.",
      en: "The major architectural challenge was orchestrating secure communication between the Next.js frontend and the FastAPI backend, managing user sync routines via OAuth, and optimizing PostgreSQL database connection pools in a serverless environment."
    },
    tags: ["Next.js", "FastAPI", "PostgreSQL", "Tailwind CSS", "Gemini AI"],
    link: "https://github.com/CaioZimm/GeoQuest",
    deploy: "https://geoquestt.vercel.app"
  },
  {
    title: "NOTELY",
    badge: "3º",
    icon: Notebook,
    colorClass: "from-orange-500/10 via-blue-500/10 to-amber-500/10 border-orange-500/30",
    tagline: {
      pt: "Plataforma Full Stack reativa para gestão pessoal de ideias, tarefas e anotações.",
      en: "Reactive Full Stack platform for personal management of ideas, tasks, and notes."
    },
    shortDesc: {
      pt: "Um sistema web completo e responsivo para gerenciamento de anotações, construído com o ecossistema TALL (Tailwind, Alpine, Laravel, Livewire). A aplicação oferece uma interface fluida tipo SPA, com suporte a dark mode nativo, lixeira para recuperação e uploads dinâmicos de imagens de perfil.",
      en: "A complete and responsive web system for note management, built with the TALL stack (Tailwind, Alpine, Laravel, Livewire). The application provides a fluid SPA-like interface, native Dark Mode support, a trash/recovery system and dynamic profile image uploads."
    },
    problem: {
      pt: "Aplicações tradicionais de anotações muitas vezes sofrem com excesso de reloads na página ou interfaces confusas. O projeto soluciona isso unindo a robustez do Laravel no back-end com a reatividade instantânea do Livewire e Alpine.js no frontend, entregando uma experiência de usuário agradável e sem interrupções.",
      en: "Traditional note-taking applications often suffer from excessive page reloads or cluttered interfaces. This project solves this by merging the robustness of a Laravel back-end with the instant reactivity of Livewire and Alpine.js on the frontend, delivering a premium, seamless User Experience (UX)."
    },
    features: {
      pt: [
        "Interface reativa sem recarregamento de página (Livewire + Alpine.js)",
        "Sistema de autenticação completo com recuperação de senha por código (Email)",
        "Gestão de Perfil (Upload de Avatar e fuso horário inteligente)",
        "Organização avançada (Favoritar anotações e sistema de Tags)",
        "Design System responsivo com dark mode dinâmico e Toasters de notificação"
      ],
      en: [
        "Reactive interface without page reloads (Livewire + Alpine.js)",
        "Complete authentication system with email-based password recovery",
        "Profile Management (Avatar Upload/Crop and smart timezone handling)",
        "Advanced organization (Favorite notes, Tag system, and temporary Trash)",
        "Responsive Design System with dynamic Dark Mode and Toaster notifications"
      ]
    },
    challenges: {
      pt: "O principal desafio técnico foi orquestrar os estados globais do frontend de forma fluida após as requisições assíncronas do Livewire, garantindo que o ciclo de vida dos componentes e a injeção de classes Tailwind funcionassem de forma idêntica em telas móveis e websites.",
      en: "The main technical challenge was smoothly orchestrating global frontend states following asynchronous Livewire requests, ensuring the component lifecycle and Tailwind class injection behaved consistently on both mobile and desktop devices."
    },
    tags: ["PHP", "Laravel", "Livewire", "Alpine.js", "Tailwind CSS", "PostgreSQL", "Docker"],
    link: "https://github.com/CaioZimm/APP-NOTES",
    deploy: "https://notely-app-zqhq.onrender.com"
  },
  {
    title: "Projeto Amoreco",
    badge: "4º",
    icon: Heart,
    colorClass: "from-pink-500/10 via-rose-500/10 to-purple-500/10 border-pink-500/30",
    tagline: {
      pt: "Experiência digital romântica com geração dinâmica de QR Code e gestão de mídias.",
      en: "Interactive digital romance experience with dynamic QR Code generation and media management."
    },
    shortDesc: {
      pt: "Sistema web interativo para criação de páginas comemorativas personalizadas. O usuário gerencia fotos, áudios e cronologias afetivas em um painel administrativo, gerando instantaneamente um QR Code exclusivo que desbloqueia uma interface romântica animada.",
      en: "Web/SaaS system for creating custom commemorative experiences. Users manage photos, audio, and relationship timelines in an administrative dashboard, instantly generating an exclusive QR Code that unlocks an animated romantic web app."
    },
    problem: {
      pt: "Faltavam plataformas que combinassem facilidade de upload multidirecional de mídia (áudio + fotos) com uma experiência de consumo final imersiva, elegante e de carregamento instantâneo no celular, sem necessidade de instalar aplicativos de terceiros.",
      en: "Existing solutions lacked a seamless way to combine multi-format media uploads (audio + images) with an immersive, elegant, and instant mobile web experience accessible directly via smartphone camera scan without app installation."
    },
    features: {
      pt: [
        "Painel administrativo para cadastro e gestão de dados do casal",
        "Contador cronológico de relacionamento com precisão em tempo real",
        "Player de áudio em segundo plano com reprodução contínua e imersiva",
        "Galeria dinâmica de fotos com animações e transições suaves",
        "Gerador nativo de QR Codes exclusivos vinculados a URLs exclusivas"
      ],
      en: [
        "Administrative dashboard for couple management and media upload",
        "Real-time relationship duration counter with sub-second precision",
        "Embedded background audio player with smooth continuous playback",
        "Dynamic photo gallery featuring fluid animations and transitions",
        "Native generator for unique QR Codes tied to custom experience URLs"
      ]
    },
    challenges: {
      pt: "O desafio central girou em torno do upload eficiente e streaming de arquivos multimídia (áudio e imagens) para garantir tempo de abertura em qualquer rede. Além disso, a arquitetura do back-end foi otimizada para gerar e processar QR Codes dinâmicos com alta concorrência e segurança de rotas.",
      en: "The core challenge involved optimizing and streaming multi-format media files (audio and images) to ensure near-zero loading times in any networks. Additionally, the back-end architecture was tuned to generate and serve dynamic QR Codes under concurrent loads with secure routing."
    },
    tags: ["PHP", "Laravel", "Filament", "MySQL", "QR Code Engine", "Media Storage", "Tailwind CSS", "REST API"],
    link: "https://github.com/CaioZimm/Projeto-Amoreco",
    deploy: "https://projeto-amoreco.onrender.com/admin"
  },
  {
    title: "Back-end Cripta Mundo",
    badge: "5º",
    icon: Server,
    colorClass: "from-indigo-500/10 via-blue-500/10 to-amber-500/10 border-indigo-500/30",
    tagline: {
      pt: "API RESTful segura e modularizada em camadas para plataformas de conteúdo e blog.",
      en: "Secure and strictly layered RESTful API for high-scale content and blogging platforms."
    },
    shortDesc: {
      pt: "Motor back-end desenvolvido com foco em segurança, desacoplamento e escalabilidade para gerenciamento editorial. Implementa autenticação robusta, controle granular de usuários, CRUD complexo de postagens com categorização e sistema de comentários com validações estritas.",
      en: "Core back-end engine engineered for security, decoupling, and scalability across blogging and editorial systems. Features robust authentication, granular user management, complex post CRUD operations with categorizations, and strict validation criteria."
    },
    problem: {
      pt: "Plataformas de publicação frequentemente sofrem com vulnerabilidades de injeção, falhas de autorização entre autores/leitores e código espaguete na manipulação de relacionamentos relacionais complexos. O projeto elimina essas dificuldades aplicando princípios de Clean Code.",
      en: "Content platforms frequently suffer from data injection vulnerabilities, authorization flaws across roles, and tightly coupled spaghetti code when handling relational entities. This project eliminates these difficulties by enforcing strict Clean Code practices."
    },
    features: {
      pt: [
        "Autenticação e criptografia de senhas com hashing seguro",
        "Controle de permissões baseado em papéis (Administrador e Autor)",
        "Gerenciamento estruturado de postagens com categorização",
        "Pipeline de moderação e CRUD completo para sistema de comentários",
        "Tratamento centralizado de erros e validações estritas em middlewares"
      ],
      en: [
        "Secure password hashing and authentication pipelines",
        "Role-based permission controls separating Administrators and Authors",
        "Structured post lifecycle management with hierarchical categories",
        "Full CRUD and moderation workflows for comment systems",
        "Centralized exception handling and strict data validation middlewares"
      ]
    },
    challenges: {
      pt: "O destaque de engenharia é a estrita estruturação em camadas (Routes, Controllers, Services e Repositories) combinada a validações independentes. Isso garante que as regras de negócio sejam testáveis unitariamente e que o banco de dados possa ser evoluído sem impactar a lógica central do sistema.",
      en: "The engineering highlight is the clean separation into distinct architectural layers (Routes, Controllers, Services, and Repositories) alongside isolated middlewares. This guarantees standalone testability for business entities and allows database layer refactoring without touching core domain rules."
    },
    tags: ["PHP", "Laravel", "REST API", "Security / Sanctum", "Relational DB", "Clean Architecture", "Data Validation"],
    link: "https://github.com/CaioZimm/BACKEND-CRIPTA-MUNDO"
  }
];

const Projects: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.resolvedLanguage as 'pt' | 'en') || 'pt';
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);

  return (
    <section className="py-24 px-6 relative" id="projects">
      <div className="max-w-7xl mx-auto">

        {/* Section Header with Language Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 dark:border-slate-800 pb-8"
        >
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-indigo-500 font-mono text-sm tracking-widest uppercase">02. Selected Works</span>
              <div className="h-px bg-slate-200 dark:bg-slate-800 w-24" />
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t('projects.section')}
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400 max-w-2xl">
              {t('projects.desc')}
            </p>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-10">
          {projectsData.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={cn(
                  "group relative rounded-[2rem] overflow-hidden p-8 md:p-12",
                  "bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl",
                  "border transition-all duration-500",
                  project.colorClass,
                  idx === 0 ? "shadow-2xl shadow-indigo-500/10 ring-1 ring-indigo-500/30" : "hover:shadow-xl"
                )}
              >
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-purple-500/0 to-cyan-500/0 group-hover:from-indigo-500/5 group-hover:via-purple-500/5 group-hover:to-cyan-500/5 transition-all duration-700 pointer-events-none" />

                <div className="relative z-10 flex flex-col lg:flex-row gap-8 justify-between items-start">

                  {/* Left Column: Info */}
                  <div className="flex-1 space-y-6">
                    <div className="flex flex-wrap items-center gap-3">
                      {project.badge && (
                        <span className="px-3 py-1 bg-indigo-500/10 dark:bg-indigo-500/20 border border-indigo-500/30 text-indigo-600 dark:text-indigo-300 text-xs font-mono font-bold rounded-full flex items-center gap-1.5">
                          <Award size={13} />
                          {project.badge}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="p-4 bg-slate-100 dark:bg-slate-800/80 rounded-2xl text-indigo-600 dark:text-indigo-400 border border-slate-200/60 dark:border-slate-700/60 shadow-sm">
                        <Icon size={30} />
                      </div>
                      <div>
                        <h3 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1 italic">
                          "{project.tagline[lang]}"
                        </p>
                      </div>
                    </div>

                    <p className="text-slate-600 dark:text-slate-300 text-base md:text-lg leading-relaxed max-w-3xl">
                      {project.shortDesc[lang]}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map(tag => (
                        <span
                          key={tag}
                          className="px-3.5 py-1.5 text-xs font-mono font-semibold bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500/50 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: CTA Buttons */}
                  <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-200 dark:border-slate-800">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/20 hover:scale-105 active:scale-95 transition-all text-sm"
                    >
                      <span>{t('projects.btnCase')}</span>
                      <ArrowRight size={16} />
                    </button>

                    <div className="flex gap-3">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold rounded-xl border border-slate-200 dark:border-slate-700 hover:scale-105 active:scale-95 transition-all text-sm"
                      >
                        <Code2 size={18} />
                        <span>{t('projects.btnCode')}</span>
                      </a>

                      {project.deploy && (
                        <a
                          href={project.deploy}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20 hover:scale-105 active:scale-95 transition-all text-sm"
                        >
                          <Globe size={18} />
                          <span>Deploy</span>
                        </a>
                      )}
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Technical Deep Dive Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
              />

              {/* Modal Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
                className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-10 space-y-8"
              >
                {/* Modal Header */}
                <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3.5 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-2xl text-indigo-600 dark:text-indigo-400">
                      {React.createElement(selectedProject.icon, { size: 28 })}
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold text-indigo-500 uppercase tracking-widest">
                        {t('projects.modalArch')}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-0.5">
                        {selectedProject.title}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 italic mt-1">
                        "{selectedProject.tagline[lang]}"
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-xl transition-colors shrink-0"
                    aria-label="Close modal"
                  >
                    <X size={22} />
                  </button>
                </div>

                {/* Problem & Solution */}
                <div className="space-y-3">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-500" />
                    {t('projects.modalProb')}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
                    {selectedProject.problem[lang]}
                  </p>
                </div>

                {/* Key Features */}
                <div className="space-y-3">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    {t('projects.modalFeat')}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedProject.features[lang].map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/30 border border-slate-200/40 dark:border-slate-800"
                      >
                        <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300 leading-snug">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Architecture & Engineering Challenges */}
                <div className="space-y-3">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-500" />
                    {t('projects.modalChal')}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed bg-purple-500/5 dark:bg-purple-500/10 p-5 rounded-2xl border border-purple-500/20 text-sm md:text-base">
                    {selectedProject.challenges[lang]}
                  </p>
                </div>

                {/* Tech Badges in Modal */}
                <div className="space-y-3 border-t border-slate-200 dark:border-slate-800 pt-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                    {t('projects.modalStack')}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 text-xs font-mono font-bold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 rounded-xl border border-indigo-200 dark:border-indigo-800/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal Footer / Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-end gap-4 border-t border-slate-200 dark:border-slate-800 pt-6">
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl hover:scale-105 active:scale-95 transition-all"
                  >
                    <Code2 size={18} />
                    <span>{t('projects.modalGit')}</span>
                  </a>

                  {selectedProject.deploy && (
                    <a
                      href={selectedProject.deploy}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20 hover:scale-105 active:scale-95 transition-all"
                    >
                      <Globe size={18} />
                      <span>{t('projects.modalLive')}</span>
                    </a>
                  )}
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Footer link to all repos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <a
            href="https://github.com/CaioZimm?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold hover:gap-4 transition-all"
          >
            {t('projects.exploreAll')} <ArrowRight size={18} />
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;