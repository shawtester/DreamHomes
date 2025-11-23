import React, { useState, useEffect } from 'react';
import { Menu, X, Home } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClasses = `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out px-6 ${
    isScrolled 
      ? 'bg-white/95 backdrop-blur-md shadow-lg py-3 text-primary border-b border-gray-100' 
      : 'bg-transparent py-6 text-white'
  }`;

  const linkClasses = `text-sm font-semibold tracking-wide transition-colors duration-200 ${
    isScrolled ? 'text-gray-600 hover:text-primary' : 'text-gray-100 hover:text-white'
  }`;

  const buttonSecondary = isScrolled 
    ? 'bg-transparent text-primary border-2 border-primary hover:bg-primary/5'
    : 'bg-transparent text-white border-2 border-white hover:bg-white/10';

  return (
    <nav className={navClasses}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className={`p-2 rounded-lg ${isScrolled ? 'bg-primary text-white' : 'bg-white text-primary'}`}>
            <Home size={24} strokeWidth={2.5} />
          </div>
          <h1 className={`text-xl font-bold ${isScrolled ? 'text-primary' : 'text-white'}`}>
            Dream Homes
          </h1>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className={linkClasses}>Buy</a>
          <a href="#" className={linkClasses}>Rent</a>
          <a href="#" className={linkClasses}>Sell</a>
          <a href="#" className={linkClasses}>Agents</a>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${buttonSecondary}`}>
            Log In
          </button>
          <button className="px-6 py-2.5 rounded-full bg-secondary text-white text-sm font-bold hover:bg-teal-600 hover:shadow-lg hover:shadow-teal-500/30 transition-all transform hover:-translate-y-0.5">
            Sign Up
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-1" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled ? 'text-primary' : 'text-white'} />
          ) : (
            <Menu className={isScrolled ? 'text-primary' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 flex flex-col gap-4 md:hidden animate-in slide-in-from-top-5 duration-200 border-t border-gray-100">
          <a href="#" className="text-lg font-medium text-gray-800 py-2 border-b border-gray-50">Buy</a>
          <a href="#" className="text-lg font-medium text-gray-800 py-2 border-b border-gray-50">Rent</a>
          <a href="#" className="text-lg font-medium text-gray-800 py-2 border-b border-gray-50">Sell</a>
          <a href="#" className="text-lg font-medium text-gray-800 py-2 border-b border-gray-50">Agents</a>
          <div className="flex flex-col gap-3 mt-4">
            <button className="w-full py-3 rounded-lg border border-primary text-primary font-bold">Log In</button>
            <button className="w-full py-3 rounded-lg bg-primary text-white font-bold">Sign Up</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;