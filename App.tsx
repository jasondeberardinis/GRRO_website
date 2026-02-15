import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Mission from './components/Mission';
import CaseStudies from './components/CaseStudies';
import ServiceParallax from './components/ServiceParallax';
import Process from './components/Process';
import ContentCarousel from './components/ContentCarousel';
import Footer from './components/Footer';
import MissionTeam from './components/MissionTeam';
import FinalCTA from './components/FinalCTA';
import BlogIndex from './pages/BlogIndex';
import BlogPost from './pages/BlogPost';

const HomePage: React.FC = () => (
  <div className="bg-[#f2f2f2] text-black min-h-screen selection:bg-black selection:text-white">
    <Header />
    <main>
      <Hero />
      <ServiceParallax />
      <Mission />
      <CaseStudies />
      <Process />
      <ContentCarousel />
      <MissionTeam />
      <FinalCTA />
    </main>
    <Footer />
  </div>
);

const App: React.FC = () => {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/blog" element={<BlogIndex />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
    </Routes>
  );
};

export default App;
