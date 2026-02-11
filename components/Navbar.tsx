import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Agendar', path: '/agendar' },
    { name: 'Nosotros', path: '/nosotros' },
    { name: 'Ubicación', path: '/ubicacion' },
    { name: 'Contacto', path: '/contacto' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="fixed w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex-shrink-0 flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
            {/* Changed bg-black to bg-white to ensure logo visibility if it has black text/transparent bg */}
            <div className="w-12 h-12 rounded-full overflow-hidden relative border border-white/10 bg-white flex items-center justify-center">
               {/* Increased scale to 125% to ensure colored borders are cropped out */}
              <img 
                src="https://fal.media/files/penguin/ChIJJVKA1-DXaJYRXCGBYZUxlWI_image_0.png" 
                alt="Chillán Oriente Logo" 
                className="w-full h-full object-cover scale-125"
              />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">
              CHILLÁN <span className="text-brand-orange">ORIENTE</span>
            </span>
          </Link>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => window.scrollTo(0, 0)}
                  className={`px-3 py-2 rounded-md text-sm font-medium uppercase tracking-wider transition-colors ${
                    isActive(link.path)
                      ? 'text-brand-orange' 
                      : 'text-gray-300 hover:text-brand-orange'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={toggleMenu}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-orange"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-gray border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => {
                  setIsOpen(false);
                  window.scrollTo(0, 0);
                }}
                className={`block px-3 py-4 rounded-md text-base font-bold uppercase text-center ${
                    isActive(link.path)
                      ? 'text-brand-orange bg-black/50' 
                      : 'text-gray-300 hover:text-brand-orange hover:bg-black/50'
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};