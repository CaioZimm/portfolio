import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import i18n from 'i18next';

const resources = {
  en: {
    translation: {
      hero: {
        dev: "Developing ",
        robust: "robust, high-impact systems",
        desc1: "Full Stack Developer focused on building high-performance systems. Specialist in the ",
        and: "and ",
        db: " ecosystems, database modeling (",
        dbTypes: "Relational and Non-Relational",
        infra: ") and standardized infrastructure with ",
        explore: "Explore Projects",
        github: "View GitHub"
      },
      about: {
        title: "About Me",
        subtitle: "Journey in analysis and development.",
        p1a: "Hello! I am ",
        p1b: ", Full Stack developer with strong experience in creating and maintaining web systems, RESTful APIs, and data modeling.",
        p2a: "My solid foundation was built with proven technologies like ",
        p2b: ". I have practical experience across the software lifecycle, from authentication, access control, and automated testing to deployment and environment isolation with ",
        p3a: "I am in constant technical evolution, deepening my studies in ",
        p3b: "React, TypeScript, and DevOps practices",
        p3c: ". I enjoy working in collaborative teams where I can solve real problems and deliver clean, secure, and efficient software."
      },
      footer: {
        talk: "Let's talk?",
        desc: "Always open to new opportunities, collaborations on open-source projects, or just to chat about technology.",
        quote: "\"Jesus is the way, the truth, and the life.\"",
        verse: "John 14:6"
      },
      projects: {
        section: "Featured Projects",
        desc: "Case studies focused on clean architecture, back-end scalability, complex problem solving, and user experience excellence.",
        btnCase: "Technical Case Study",
        btnCode: "Source Code",
        btnDeploy: "Deploy",
        modalArch: "Engineering & Architecture",
        modalProb: "Problem Solved",
        modalFeat: "Key Features & Capabilities",
        modalChal: "Engineering Challenges & Architecture",
        modalStack: "Tech Stack & Tools",
        modalGit: "View Source on GitHub",
        modalLive: "Access Live Application",
        exploreAll: "Explore all repositories on GitHub"
      }
    }
  },
  pt: {
    translation: {
      hero: {
        dev: "Desenvolvendo sistemas ",
        robust: "robustos e de alto impacto",
        desc1: "Desenvolvedor Full Stack focado na construção de sistemas de alta performance. Especialista em ecossistema ",
        and: "e ",
        db: ", modelagem de bancos de dados (",
        dbTypes: "Relacionais e Não Relacionais",
        infra: ") e infraestrutura padronizada com ",
        explore: "Explorar Projetos",
        github: "Ver GitHub"
      },
      about: {
        title: "Sobre Mim",
        subtitle: "Trajetória em análise e desenvolvimento.",
        p1a: "Olá! Sou o ",
        p1b: ", desenvolvedor Full Stack com forte vivência na criação e manutenção de sistemas web, APIs RESTful e modelagem de dados.",
        p2a: "Minha base sólida foi construída com tecnologias consolidadas como ",
        p2b: ". Tenho experiência prática no ciclo de vida de software, desde autenticação, controle de acesso e testes automatizados até o deploy e isolamento de ambientes com ",
        p3a: "Estou em constante evolução técnica, aprofundando meus estudos em ",
        p3b: "React, TypeScript e práticas de DevOps",
        p3c: ". Gosto de atuar em equipes colaborativas onde posso resolver problemas reais e entregar software limpo, seguro e eficiente."
      },
      footer: {
        talk: "Vamos conversar?",
        desc: "Sempre aberto a novas oportunidades, colaborações em projetos open-source ou apenas para trocar uma ideia sobre tecnologia.",
        quote: "\"Jesus é o caminho, a verdade e a vida\"",
        verse: "João 14:6"
      },
      projects: {
        section: "Projetos em Destaque",
        desc: "Casos de estudo focados em arquitetura limpa, escalabilidade de back-end, resolução de problemas e excelência em experiência do usuário.",
        btnCase: "Case Técnico Completo",
        btnCode: "Código Fonte",
        btnDeploy: "Deploy",
        modalArch: "Engenharia & Arquitetura",
        modalProb: "O Problema Resolvido",
        modalFeat: "Principais Funcionalidades",
        modalChal: "Desafios & Diferenciais de Engenharia",
        modalStack: "Stack & Ferramentas",
        modalGit: "Ver Código no GitHub",
        modalLive: "Acessar Aplicação ao Vivo",
        exploreAll: "Explorar todos os repositórios no GitHub"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'pt',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
