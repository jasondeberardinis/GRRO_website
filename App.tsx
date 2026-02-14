import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Mission from './components/Mission';
import WorkGrid from './components/WorkGrid';
import ServiceParallax from './components/ServiceParallax';
import ClientText from './components/ClientText';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import Podcast from './components/Podcast';

const App: React.FC = () => {
  // Smooth scroll behavior hack for a more "luxurious" feel
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="bg-[#f2f2f2] text-black min-h-screen selection:bg-black selection:text-white">
      <Header />
      <main>
        <Hero />
        <Mission />
        <WorkGrid />
        <ServiceParallax />
        <ClientText />
        <Newsletter />
        <Podcast />
      </main>
      <Footer />
    </div>
  );
};

export default App;