import React, { useState } from 'react';
import { Users, Trophy, CircleDot, Utensils, ChevronLeft, ChevronRight } from 'lucide-react';

export const About: React.FC = () => {
  const [currentPadelImage, setCurrentPadelImage] = useState(0);
  const padelImages = ['/padel1.jpg', '/padel2.jpg', '/padel3.jpg', '/padel4.jpg', '/padel5.jpg', '/padel6.jpg'];

  const nextPadelImage = () => {
    setCurrentPadelImage((prev) => (prev + 1) % padelImages.length);
  };

  const prevPadelImage = () => {
    setCurrentPadelImage((prev) => (prev - 1 + padelImages.length) % padelImages.length);
  };

  const [currentTercerTiempoImage, setCurrentTercerTiempoImage] = useState(0);
  const tercerTiempoImages = ['/3er-tiempo.jpg', '/3er-tiempo2.jpg', '/3er-tiempo3.jpg', '/3er-tiempo4.jpg'];

  const nextTercerTiempoImage = () => {
    setCurrentTercerTiempoImage((prev) => (prev + 1) % tercerTiempoImages.length);
  };

  const prevTercerTiempoImage = () => {
    setCurrentTercerTiempoImage((prev) => (prev - 1 + tercerTiempoImages.length) % tercerTiempoImages.length);
  };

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
          <p className="text-gray-300 text-lg leading-relaxed mb-4">
            Somos uno de los complejos deportivos más grandes de Chillán.
            Contamos con infraestructura de primer nivel y un ambiente pensado para el deporte,
            la camaradería y el bienestar de toda la familia.
          </p>
          <p className="text-gray-400 leading-relaxed">
            <strong className="text-white">¿Por qué elegir Chillán Oriente?</strong> Canchas de pádel techadas de última generación,
            profesores certificados, equipamiento incluido, estacionamiento amplio y zona de parrillas.
            El mejor lugar de Chillán para practicar pádel y fútbol con amigos, familia o compañeros de trabajo.
          </p>
        </div>

        {/* NÚMEROS Y BENEFICIOS DESTACADOS */}
        <div className="mb-32">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-brand-gray to-black border border-white/10 rounded-2xl p-6 text-center hover:border-brand-orange transition-all transform hover:scale-105">
              <div className="text-4xl font-black text-brand-orange mb-2">4</div>
              <div className="text-sm text-gray-300 font-semibold">Canchas de Pádel</div>
              <div className="text-xs text-gray-500 mt-1">100% Techadas</div>
            </div>
            <div className="bg-gradient-to-br from-brand-gray to-black border border-white/10 rounded-2xl p-6 text-center hover:border-brand-orange transition-all transform hover:scale-105">
              <div className="text-4xl font-black text-brand-orange mb-2">4</div>
              <div className="text-sm text-gray-300 font-semibold">Canchas de Fútbol</div>
              <div className="text-xs text-gray-500 mt-1">Pasto Sintético</div>
            </div>
            <div className="bg-gradient-to-br from-brand-gray to-black border border-white/10 rounded-2xl p-6 text-center hover:border-brand-orange transition-all transform hover:scale-105">
              <div className="text-4xl font-black text-brand-orange mb-2">7/7</div>
              <div className="text-sm text-gray-300 font-semibold">Días Abiertos</div>
              <div className="text-xs text-gray-500 mt-1">Lunes a Domingo</div>
            </div>
            <div className="bg-gradient-to-br from-brand-gray to-black border border-white/10 rounded-2xl p-6 text-center hover:border-brand-orange transition-all transform hover:scale-105">
              <div className="text-4xl font-black text-brand-orange mb-2">+50</div>
              <div className="text-sm text-gray-300 font-semibold">Estacionamientos</div>
              <div className="text-xs text-gray-500 mt-1">Gratis y Seguro</div>
            </div>
          </div>
        </div>

        {/* SECCIÓN PÁDEL */}
        <div className="mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Imagen Pádel con Carrusel */}
            <div className="relative rounded-3xl overflow-hidden h-64 md:h-[500px] shadow-2xl group border border-white/10 bg-gray-900 flex justify-center items-center">
              <img
                src={padelImages[currentPadelImage]}
                alt="Cancha de Pádel"
                className="w-full h-full object-cover transition-all duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-8 pointer-events-none">
                <div>
                  <span className="bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-full mb-2 inline-block">TECHADO</span>
                  <h3 className="text-4xl font-black text-white italic">PÁDEL</h3>
                </div>
              </div>

              {/* Botones de Navegación */}
              <button
                onClick={prevPadelImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-brand-orange border border-white/20 hover:border-brand-orange rounded-full flex items-center justify-center transition-all pointer-events-auto z-10 group/btn"
                aria-label="Imagen anterior"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
              <button
                onClick={nextPadelImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-brand-orange border border-white/20 hover:border-brand-orange rounded-full flex items-center justify-center transition-all pointer-events-auto z-10 group/btn"
                aria-label="Imagen siguiente"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>

              {/* Indicadores de Imagen */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 pointer-events-auto z-10">
                {padelImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPadelImage(index)}
                    className={`w-2 h-2 rounded-full transition-all ${index === currentPadelImage
                      ? 'bg-brand-orange w-8'
                      : 'bg-white/50 hover:bg-white/80'
                      }`}
                    aria-label={`Ir a imagen ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Info Pádel */}
            <div className="space-y-10">
              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-brand-gray border border-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:border-brand-orange transition-colors">
                  <Users className="w-7 h-7 text-white group-hover:text-brand-orange transition-colors" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Academia de Pádel Profesional</h4>
                  <p className="text-gray-400 leading-relaxed">
                    <strong className="text-white">Clases de pádel en Chillán</strong> con profesores certificados.
                    Ofrecemos programas para todos los niveles: <span className="text-brand-orange">iniciación, intermedio y avanzado</span>.
                    Clases grupales (máximo 4 personas) e individuales disponibles. Aprende los fundamentos del pádel,
                    mejora tu técnica y participa en entrenamientos tácticos. Horarios flexibles de lunes a domingo.
                  </p>
                </div>
              </div>
              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-brand-gray border border-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:border-brand-orange transition-colors">
                  <Trophy className="w-7 h-7 text-white group-hover:text-brand-orange transition-colors" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Eventos y Torneos de Pádel</h4>
                  <p className="text-gray-400 leading-relaxed">
                    <strong className="text-white">El mejor pádel de Chillán se vive acá.</strong> Organizamos torneos americanos semanales,
                    ligas mensuales por categorías y campeonatos especiales. Premios en efectivo, trofeos y productos deportivos.
                    Ambiente competitivo pero amigable, ideal para conocer nuevos jugadores en Chillán.
                    Inscripciones abiertas todo el año. ¡Forma tu equipo y compite!
                  </p>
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
                  <h4 className="text-xl font-bold text-white mb-2">Equipamiento Deportivo Incluido</h4>
                  <p className="text-gray-400 leading-relaxed">
                    <strong className="text-white">Olvídate de traer implementos.</strong> Préstamo gratuito de balones de fútbol
                    y palas de pádel de calidad con tu reserva. Solo necesitas ropa deportiva y ganas de jugar.
                    (Utilízalos dejando tu carnet de identidad como garantía, implementos sujetos a disponibilidad).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECCIÓN 3ER TIEMPO */}
        <div className="mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Imagen 3er Tiempo con Carrusel */}
            <div className="relative rounded-3xl overflow-hidden h-64 md:h-[500px] shadow-2xl group border border-white/10 bg-gray-900 flex justify-center items-center">
              <img
                src={tercerTiempoImages[currentTercerTiempoImage]}
                alt="Zona de Parrillas 3er Tiempo"
                className="w-full h-full object-cover transition-all duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-8 pointer-events-none">
                <div>
                  <span className="bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-full mb-2 inline-block">PARRILLAS</span>
                  <h3 className="text-4xl font-black text-white italic">3ER TIEMPO</h3>
                </div>
              </div>

              {/* Botones de Navegación */}
              <button
                onClick={prevTercerTiempoImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-brand-orange border border-white/20 hover:border-brand-orange rounded-full flex items-center justify-center transition-all pointer-events-auto z-10 group/btn"
                aria-label="Imagen anterior"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
              <button
                onClick={nextTercerTiempoImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-brand-orange border border-white/20 hover:border-brand-orange rounded-full flex items-center justify-center transition-all pointer-events-auto z-10 group/btn"
                aria-label="Imagen siguiente"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>

              {/* Indicadores de Imagen */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 pointer-events-auto z-10">
                {tercerTiempoImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTercerTiempoImage(index)}
                    className={`w-2 h-2 rounded-full transition-all ${index === currentTercerTiempoImage
                        ? 'bg-brand-orange w-8'
                        : 'bg-white/50 hover:bg-white/80'
                      }`}
                    aria-label={`Ir a imagen ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Info 3er Tiempo */}
            <div className="space-y-10">
              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-brand-gray border border-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:border-brand-orange transition-colors">
                  <Utensils className="w-7 h-7 text-white group-hover:text-brand-orange transition-colors" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Zona de Parrillas Equipadas</h4>
                  <p className="text-gray-400 leading-relaxed">
                    <strong className="text-white">Completa tu jornada deportiva con un asado.</strong> Área exclusiva de parrillas
                    equipadas con mesas, sillas y todo lo necesario para compartir después del partido.
                    Espacio ideal para celebraciones, cumpleaños y eventos deportivos en Chillán.
                    Reserva tu parrilla con anticipación vía WhatsApp. La mejor experiencia post-partido de la región.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};