import React from 'react';
import { Users, Trophy, CircleDot, Utensils } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="bg-black min-h-screen pb-24">
      {/* Page Header Banner */}
      <div className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://fal.media/files/monkey/ChIJJVKA1-DXaJYRXCGBYZUxlWI_image_0.png"
            alt="Nosotros Header"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-4 animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-black font-display text-white uppercase italic tracking-tighter mb-4">
            NOSOTROS
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light">
            Pasión por el deporte en el corazón de Ñuble
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 -mt-10">

        {/* Intro Text */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="text-brand-orange font-bold tracking-wider uppercase mb-2">Chillán Oriente</h2>
          <h3 className="text-3xl font-black text-white mb-6">MÁS QUE UN COMPLEJO DEPORTIVO</h3>
          <p className="text-gray-300 text-lg leading-relaxed">
            Infraestructura de primer nivel y un ambiente pensado para el deporte y la camaradería.
          </p>
        </div>

        {/* SECCIÓN PÁDEL */}
        <div className="mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Imagen Pádel */}
            <div className="relative rounded-3xl overflow-hidden h-64 md:h-[500px] shadow-2xl group border border-white/10 bg-gray-900 flex justify-center items-center">
              <img
                src="/padel1.jpg"
                alt="Cancha de Pádel"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-8 pointer-events-none">
                <div>
                  <span className="bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-full mb-2 inline-block">TECHADO</span>
                  <h3 className="text-4xl font-black text-white italic">PÁDEL</h3>
                </div>
              </div>
            </div>

            {/* Info Pádel */}
            <div className="space-y-10">
              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-brand-gray border border-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:border-brand-orange transition-colors">
                  <Users className="w-7 h-7 text-white group-hover:text-brand-orange transition-colors" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Academia de Pádel</h4>
                  <p className="text-gray-400 leading-relaxed">Clases personalizadas para todos los niveles, desde iniciación hasta competición.</p>
                </div>
              </div>
              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-brand-gray border border-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:border-brand-orange transition-colors">
                  <Trophy className="w-7 h-7 text-white group-hover:text-brand-orange transition-colors" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Eventos y Torneos</h4>
                  <p className="text-gray-400 leading-relaxed">Participa en nuestros torneos americanos y ligas mensuales con grandes premios.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECCIÓN FUTBOLITO */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Imagen Futbolito */}
            <div className="lg:order-2 relative rounded-3xl overflow-hidden h-64 md:h-[500px] shadow-2xl group border border-white/10 bg-gray-900 flex justify-center items-center">
              <img
                src="/futbol.jpg"
                alt="Cancha de Futbolito"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-8 pointer-events-none">
                <div>
                  <h3 className="text-4xl font-black text-white italic">FUTBOLITO</h3>
                </div>
              </div>
            </div>

            {/* Info Futbolito */}
            <div className="lg:order-1 space-y-10">
              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-brand-gray border border-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:border-brand-orange transition-colors">
                  <CircleDot className="w-7 h-7 text-white group-hover:text-brand-orange transition-colors" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Implementación Incluida</h4>
                  <p className="text-gray-400 leading-relaxed">Balones y palas de pádel disponibles con tu reserva para que solo te preocupes de jugar.(Utilízalos dejando tu carnet de identidad como garantía, implementos sujetos a disponibildiad)</p>
                </div>
              </div>
              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-brand-gray border border-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:border-brand-orange transition-colors">
                  <Utensils className="w-7 h-7 text-white group-hover:text-brand-orange transition-colors" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">3er Tiempo</h4>
                  <p className="text-gray-400 leading-relaxed">Zona para compartir con tu equipo después del partido. Reserva tu parrilla previamente al WhatsApp.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};