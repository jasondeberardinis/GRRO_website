import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';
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
        <Link to="/" className="text-xl font-bold uppercase tracking-tighter">
          GRRO
        </Link>

        <nav className="hidden md:flex space-x-8 text-sm font-semibold uppercase tracking-wide">
          <Link to="/" className="hover:opacity-50 transition-opacity">Home</Link>
          <a href={isHome ? "#" : "/"} className="hover:opacity-50 transition-opacity">About</a>
          <a href={isHome ? "#" : "/"} className="hover:opacity-50 transition-opacity">What We Do</a>
          <Link to="/blog" className="hover:opacity-50 transition-opacity">Blog</Link>
        </nav>

        <div className="flex items-center gap-4">
          <a href="mailto:hello@grro.io" className="hidden md:block text-sm font-bold uppercase hover:underline text-[#FF6B35]">
            hello@grro.io
          </a>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black text-white z-40 flex flex-col justify-center items-center space-y-8 text-3xl font-bold uppercase">
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/" onClick={() => setIsMenuOpen(false)}>About</Link>
          <Link to="/blog" onClick={() => setIsMenuOpen(false)}>Blog</Link>
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Contact</Link>
        </div>
      )}
    </>
  );
};

export default Header;