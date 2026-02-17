
import React, { useState, useEffect } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';

const MainLayout: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const WHATSAPP_LINK = "https://wa.me/33743629049";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Artisans', path: '/artisans' },
    { name: 'Comptables', path: '/comptables' },
    { name: 'Coopératives', path: '/cooperatives' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          isScrolled 
            ? 'bg-white/70 backdrop-blur-xl border-b border-black/5 py-3 md:py-4' 
            : 'bg-transparent py-5 md:py-6'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 flex items-center justify-between">
          <Link to="/" className="text-xl md:text-2xl font-black tracking-tighter text-black z-50 relative">
            Altiory | BTP
          </Link>

          <nav className="hidden md:flex items-center gap-8 bg-black/5 backdrop-blur-md px-6 py-2 rounded-full border border-white/20">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-300 ${
                  isActive(link.path) ? 'text-black' : 'text-gray-500 hover:text-black'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:gap-4">
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center px-5 md:px-6 py-2 md:py-2.5 bg-[#34C759] text-white text-xs md:text-sm font-semibold rounded-full hover:bg-[#2dbb50] transition-all duration-300 transform hover:scale-105 shadow-lg shadow-[#34C759]/20"
            >
              Essai Gratuit
            </a>
            
            <button 
              className="z-50 text-black p-2 md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 bg-white z-40 transform transition-transform duration-500 ease-[0.16,1,0.3,1] ${isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'} md:hidden pt-28 px-6 flex flex-col`}>
        <nav className="flex flex-col gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-3xl font-black tracking-tighter transition-colors ${isActive(link.path) ? 'text-[#34C759]' : 'text-black'}`}
            >
              {link.name}
            </Link>
          ))}
          <div className="mt-8 border-t border-gray-100 pt-8">
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-[#34C759] text-white text-lg font-bold rounded-2xl flex items-center justify-center gap-2"
            >
              Essai Gratuit <ArrowRight size={20} />
            </a>
          </div>
        </nav>
      </div>

      <main className="flex-grow pt-24 md:pt-32">
        <Outlet />
      </main>

      <footer className="bg-black text-white py-16 md:py-20 px-6 md:px-12 border-t border-gray-800">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl md:text-3xl font-black tracking-tighter mb-4">Prêt à reprendre le contrôle ?</h3>
            <p className="text-gray-400 max-w-md text-sm md:text-base">
              Basé à Tours, Paris, Lyon, Bordeaux, Nantes, Rennes. Support WhatsApp Pro réactif.
            </p>
          </div>
          <div className="flex flex-col md:items-end justify-center">
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-[#34C759] text-lg md:text-xl font-semibold hover:text-white transition-colors"
            >
              Nous contacter <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <div className="mt-8 flex flex-wrap gap-4 text-xs md:text-sm text-gray-500">
              <span>© {new Date().getFullYear()} Altiory</span>
              <span className="hover:text-white cursor-pointer">Mentions Légales</span>
              <span className="hover:text-white cursor-pointer">Confidentialité</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
