import React from 'react';
import { Mail, Send, Clock, Phone } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section className="min-h-screen bg-brand-gray border-t border-white/5 pb-24">
       {/* Header Banner */}
       <div className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop" 
            alt="Contacto Header" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-gray via-brand-gray/50 to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-4 animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter mb-4">
            CONTACTO
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light">
            Estamos para ayudarte
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 -mt-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info Box */}
          <div className="bg-black/80 p-8 md:p-12 rounded-3xl border border-white/10 backdrop-blur-sm flex flex-col items-center text-center shadow-xl">
            <Mail className="w-12 h-12 text-brand-orange mb-6" />
            <h4 className="text-2xl font-bold text-white mb-4">Escríbenos</h4>
            <p className="text-gray-400 mb-8 max-w-sm">
              ¿Dudas sobre eventos o reservas especiales?
            </p>
            <a 
              href="mailto:Administracion@chillanoriente.cl"
              className="inline-flex items-center justify-center px-8 py-4 bg-brand-orange hover:bg-orange-600 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg group w-full sm:w-auto"
            >
              <Send className="w-5 h-5 mr-2 group-hover:rotate-45 transition-transform" />
              Enviar Correo
            </a>
             <div className="mt-6 text-gray-400 flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <a href="tel:+56979977199" className="hover:text-white transition-colors">+56 9 7997 7199</a>
             </div>
          </div>

            {/* ...existing code... */}
        </div>
      </div>
    </section>
  );
};