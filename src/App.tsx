import React from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import CustomCursor from './components/ui/CustomCursor';
import './lib/i18n';

const App: React.FC = () => {
  return (
    <HelmetProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 selection:bg-indigo-500/30">
        <CustomCursor />
        <Helmet>
          <title>Caio Venancio | Fullstack Developer</title>
          <meta name="description" content="Portfólio de Caio Venancio - Desenvolvedor Fullstack especializado em PHP (Laravel), Node.js, TypeScript, MySQL e Docker." />
        </Helmet>

        <Header />

        <main>
          <Home />
        </main>

        <Footer />
      </div>
    </HelmetProvider>
  );
};

export default App;