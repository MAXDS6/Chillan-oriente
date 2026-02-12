import React from 'react';
import { Instagram, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden relative">
              <img
                src="/logo.jpg"
                alt="Chillán Oriente Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-bold font-display text-lg text-white">
              CHILLÁN <span className="text-brand-orange">ORIENTE</span>
            </span>
          </div>

          <div className="text-gray-500 text-sm text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} Chillán Oriente. Todos los derechos reservados.</p>
          </div>

          <div className="flex gap-4">
            <a href="https://instagram.com/chillanoriente" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-orange transition-colors">
              <Instagram className="w-6 h-6" />
              <span className="sr-only">Instagram</span>
            </a>
            <a href="https://facebook.com/chillanoriente" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-orange transition-colors">
              <Facebook className="w-6 h-6" />
              <span className="sr-only">Facebook</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};