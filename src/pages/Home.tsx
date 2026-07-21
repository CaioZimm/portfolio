import React, { Suspense, lazy } from 'react';
import Hero from '../components/ui/Hero';

const About = lazy(() => import('../components/ui/About'));
const Terminal = lazy(() => import('../components/ui/Terminal'));
const Projects = lazy(() => import('../components/ui/Projects'));

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <Suspense fallback={<div className="py-20 text-center text-slate-500 font-mono animate-pulse">Loading components...</div>}>
        <About />
        <Terminal />
        <Projects />
      </Suspense>
    </>
  );
};

export default Home;
