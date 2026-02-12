import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

export const Location: React.FC = () => {
  // Using a query-based embed to ensure it points to the address if specific coordinates were wrong previously
  const mapUrl = "https://maps.google.com/maps?width=100%25&height=600&hl=es&q=Camino%20Colonia%20Bernardo%20O%E2%80%99Higgins%201562,%20Chill%C3%A1n+(Chill%C3%A1n%20Oriente)&t=&z=15&ie=UTF8&iwloc=B&output=embed";
  const googleMapsLink = "https://maps.app.goo.gl/mJPsx4GpXfLyNQoQA";

  return (
    <section className="min-h-screen bg-black pb-24">
      {/* Header Banner */}
      <div className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=2576&auto=format&fit=crop"
            alt="Ubicación Header"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-4 animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-black font-display text-white uppercase italic tracking-tighter mb-4">
            UBICACIÓN
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light">
            Encuéntranos fácil, estaciona cómodo
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 -mt-10">
        <div className="bg-brand-gray rounded-3xl overflow-hidden shadow-2xl border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            {/* Info Panel */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="mb-8">
                <div className="bg-brand-orange/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <MapPin className="w-8 h-8 text-brand-orange" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-2">Chillán Oriente</h4>
                <p className="text-gray-400 mb-4">
                  Camino Colonia Bernardo O’Higgins 1562<br />
                  Chillán, Región de Ñuble
                </p>
              </div>

              <a
                href={googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full px-6 py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-colors"
              >
                <Navigation className="w-5 h-5 mr-2" />
                Abrir en Google Maps
              </a>
            </div>

            {/* Map Frame */}
            <div className="lg:col-span-2 h-96 lg:h-auto min-h-[400px] relative bg-gray-800">
              <iframe
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 grayscale invert contrast-125 opacity-80 hover:opacity-100 transition-opacity duration-500"
                title="Mapa Chillan Oriente"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};