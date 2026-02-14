import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 flex justify-between items-center ${
          isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-gray-200' : 'bg-transparent'
        }`}
      >
        <div className="text-xl font-bold uppercase tracking-tighter">
          EXAMPLE
        </div>

        <nav className="hidden md:flex space-x-8 text-sm font-semibold uppercase tracking-wide">
          <a href="#" className="hover:opacity-50 transition-opacity">Home</a>
          <a href="#" className="hover:opacity-50 transition-opacity">About</a>
          <a href="#" className="hover:opacity-50 transition-opacity">What We Do</a>
        </nav>

        <div className="flex items-center gap-4">
          <a href="mailto:hello@weareexample.com" className="hidden md:block text-sm font-bold uppercase hover:underline">
            hello@weareexample.com
          </a>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black text-white z-40 flex flex-col justify-center items-center space-y-8 text-3xl font-bold uppercase">
          <a href="#" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#" onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#" onClick={() => setIsMenuOpen(false)}>Work</a>
          <a href="#" onClick={() => setIsMenuOpen(false)}>Contact</a>
        </div>
      )}
    </>
  );
};

export default Header;