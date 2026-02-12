import React from 'react';
import { CalendarCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden">
      {/* Background Media */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://fal.media/files/zebra/ChIJJVKA1-DXaJYRXCGBYZUxlWI_image_1.png"
          alt="Chillán Oriente Padel"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60"></div>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-display tracking-tighter mb-6">
          CHILLÁN <span className="text-brand-orange">ORIENTE</span>
        </h1>
        <p className="mt-4 text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto font-light">
          Uno de los complejos deportivos más grandes de Chillán. <strong className="text-white">Canchas de pádel techadas y fútbol de pasto sintético</strong>.
          Reserva online, clases profesionales, equipamiento incluido y zona de parrillas.
          <span className="block mt-2 text-lg text-gray-400">Tu mejor opción para deporte, eventos y diversión en familia.</span>
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link
            to="/agendar"
            className="px-8 py-4 bg-brand-orange hover:bg-orange-600 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(255,107,0,0.5)] flex items-center justify-center gap-2"
          >
            <CalendarCheck className="w-5 h-5" />
            RESERVAR CANCHA
          </Link>
          <Link
            to="/ubicacion"
            className="px-8 py-4 bg-transparent border-2 border-white hover:border-brand-orange hover:text-brand-orange text-white font-bold rounded-full transition-all flex items-center justify-center"
          >
            CÓMO LLEGAR
          </Link>
        </div>

        {/* Video Container */}
        <div className="w-full max-w-xl mx-auto animate-fade-in-up flex flex-col items-center" style={{ animationDelay: '0.3s' }}>
          <div className="inline-block bg-black/80 rounded-2xl overflow-hidden border border-white/20 shadow-[0_0_40px_rgba(255,107,0,0.2)]">
            <video
              className="max-h-[400px] block"
              controls
              playsInline
              poster="https://images.unsplash.com/photo-1575361204480-aadea25e6e68?q=80&w=2071&auto=format&fit=crop"
            >
              {/* Se ha configurado para reproducir el video adjunto si se aloja en la raíz con este nombre */}
              <source src="/video_chillan_oriente.mp4" type="video/mp4" />
              Tu navegador no soporta el elemento de video.
            </video>
          </div>
          <p className="mt-4 text-sm text-gray-400 italic">
            Conoce la experiencia Chillán Oriente
          </p>
        </div>

      </div>
    </section>
  );
};