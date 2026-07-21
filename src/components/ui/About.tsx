import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const timelineData = [
  {
    year: { pt: 'Ago 2025 - Jun 2026', en: 'Aug 2025 - Jun 2026' },
    role: { pt: 'Desenvolvedor de Software', en: 'Software Developer' },
    company: { pt: 'Target Client - Assessoria e Software', en: 'Target Client - Advisory & Software' },
    description: {
      pt: 'Atuação no desenvolvimento Full Stack com foco em aplicações web para o varejo e e-commerce. Manutenção e otimização de sistemas legados, integração entre APIs e bancos de dados, além de administração básica em servidores Linux, Apache e Docker.',
      en: 'Full Stack development focused on web applications for retail and e-commerce. Maintenance and optimization of legacy systems, API and database integration, plus basic server administration (Linux, Apache, Docker).'
    }
  },
  {
    year: { pt: 'Ago 2024 - Ago 2025', en: 'Aug 2024 - Aug 2025' },
    role: { pt: 'Desenvolvedor Back-end (Estagiário)', en: 'Back-end Developer (Intern)' },
    company: { pt: 'Hub Inova FEMA', en: 'Hub Inova FEMA' },
    description: {
      pt: 'Desenvolvimento de APIs REST e aplicações web inovadoras voltadas à comunidade acadêmica e sociedade. Construção de soluções escaláveis utilizando PHP (Laravel), MySQL, Tailwind CSS e ambientes padronizados via Docker.',
      en: 'Development of REST APIs and innovative web applications for the academic community and society. Built scalable solutions using PHP (Laravel), MySQL, Tailwind CSS, and standardized environments via Docker.'
    }
  },
  {
    year: { pt: '2024 - 2026', en: '2024 - 2026' },
    role: { pt: 'Graduação em Análise e Des. de Sistemas', en: 'Degree in Systems Analysis and Development' },
    company: { pt: 'FEMA & ETEC', en: 'FEMA & ETEC' },
    description: {
      pt: 'Cursando CST em Análise e Desenvolvimento de Sistemas na FEMA (previsão 2026), com formação técnica prévia em Desenvolvimento de Sistemas pela ETEC de São Paulo (2021-2023).',
      en: 'Currently pursuing a degree in Systems Analysis and Development at FEMA (expected 2026), with prior technical certification in Systems Development from ETEC São Paulo (2021-2023).'
    }
  },
  {
    year: { pt: 'Out 2022 - Jul 2024', en: 'Oct 2022 - Jul 2024' },
    role: { pt: 'Jovem Aprendiz', en: 'Apprentice' },
    company: { pt: 'CAMDA - Cooperativa Agropecuária', en: 'CAMDA - Agricultural Cooperative' },
    description: {
      pt: 'Suporte a rotinas administrativas e controle de registros e documentos da cooperativa, fortalecendo habilidades de organização, responsabilidade e trabalho colaborativo em equipe.',
      en: 'Support for administrative routines, record keeping, and documentation control, strengthening organizational skills, responsibility, and collaborative teamwork.'
    }
  }
];

const About: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.resolvedLanguage as 'pt' | 'en') || 'pt';

  return (
    <section className="py-24 px-6 relative" id="about">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
        
        <div className="lg:w-1/2">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="text-indigo-500 font-mono text-sm tracking-widest uppercase">01. {t('about.title')}</span>
              <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1 max-w-[200px]" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-8">
              {t('about.subtitle')}
            </h2>
            
            <div className="space-y-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              <p>
                {t('about.p1a')} <strong className="text-slate-900 dark:text-white font-semibold">Caio Claudino Venancio</strong>{t('about.p1b')}
              </p>
              <p>
                {t('about.p2a')} <strong className="text-indigo-600 dark:text-indigo-400 font-semibold">PHP (Laravel)</strong>, <strong className="text-indigo-600 dark:text-indigo-400 font-semibold">Node.js (Express)</strong> {t('hero.and')} <strong className="text-slate-900 dark:text-white font-semibold">MySQL</strong>{t('about.p2b')} <strong className="text-slate-900 dark:text-white font-semibold">Docker</strong>.
              </p>
              <p>
                {t('about.p3a')} <strong className="text-slate-900 dark:text-white font-semibold">{t('about.p3b')}</strong>{t('about.p3c')}
              </p>
            </div>
          </motion.div>
        </div>

        <div className="lg:w-1/2">
          <div className="relative border-l border-slate-200 dark:border-slate-800 pl-8 space-y-12">
            {timelineData.map((item, idx) => (
              <motion.div 
                key={item.year.pt}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: idx * 0.2 }}
                className="relative"
              >
                <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900/50 border-4 border-white dark:border-slate-900" />
                <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold text-sm tracking-widest">{item.year[lang]}</span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-2">{item.role[lang]}</h3>
                <h4 className="text-slate-500 font-medium mb-4">{item.company[lang]}</h4>
                <p className="text-slate-600 dark:text-slate-400">{item.description[lang]}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
