import React from 'react';
import { Smartphone, Globe, MessageCircle, ArrowRight, ShieldAlert, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';

interface BookingOptionProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionText: string;
  href: string;
  highlight?: boolean;
}

const BookingOption: React.FC<BookingOptionProps> = ({ icon, title, description, actionText, href, highlight }) => (
  <a 
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`group relative p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1 flex flex-col h-full ${
      highlight 
        ? 'bg-brand-orange border-brand-orange text-white' 
        : 'bg-brand-gray border-white/10 hover:border-brand-orange/50 text-gray-300 hover:text-white'
    }`}
  >
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors ${
      highlight ? 'bg-white/20' : 'bg-black group-hover:bg-brand-orange'
    }`}>
      <div className={highlight ? 'text-white' : 'text-brand-orange group-hover:text-white'}>
        {icon}
      </div>
    </div>
    
    <h3 className={`text-xl font-bold mb-2 ${highlight ? 'text-white' : 'text-white'}`}>{title}</h3>
    <p className={`text-sm mb-6 flex-grow ${highlight ? 'text-white/90' : 'text-gray-400'}`}>{description}</p>
    
    <div className="flex items-center text-sm font-bold uppercase tracking-wider">
      {actionText}
      <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
    </div>
  </a>
);

export const Booking: React.FC = () => {
  return (
    <section className="min-h-screen bg-black pb-24">
      {/* Header Banner */}
      <div className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1551958219-acbc608c6377?q=80&w=2070&auto=format&fit=crop" 
            alt="Agendar Header" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-4 animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter mb-4">
            AGENDAR
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light">
            Asegura tu cancha en segundos
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 -mt-10">

        {/* Booking Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          <BookingOption 
            icon={<Smartphone className="w-6 h-6" />}
            title="App Móvil"
            description="La opción más rápida. Descarga y agenda."
            actionText="Descargar App"
            href="https://qrco.de/bdrqmv" 
            highlight={true}
          />
          <BookingOption 
            icon={<Globe className="w-6 h-6" />}
            title="Web"
            description="Reserva directo desde tu navegador."
            actionText="Ir a Reservar"
            href="https://chillanoriente-cl.matchpoint.com.es/Login.aspx?fbclid=PAQ0xDSwMYfFNleHRuA2FlbQIxMQABp7D3TBM1ZJG9jylZWrcH6-3ucOVFZJgHKu_eheCOkHOqkA6e3mpuFS77TtMM_aem_b7c7Eap1T2CYGRelb5UjoQ" 
          />
          <BookingOption 
            icon={<MessageCircle className="w-6 h-6" />}
            title="WhatsApp"
            description="Coordina directamente con administración."
            actionText="Chatear Ahora"
            href="https://wa.me/56979977199" 
          />
        </div>

        {/* Operating Hours */}
        <div className="mb-24 bg-brand-gray/30 rounded-3xl p-8 border border-white/5">
          <p className="text-xl text-gray-300 font-light">
            Horario de atención desde las 7:00 hasta las 00:20
          </p>
        </div>

        {/* Policies Section */}
        <div>
           <h3 className="text-2xl font-black text-white mb-8 flex items-center gap-3">
             <span className="w-2 h-8 bg-brand-orange rounded-full"></span>
             POLÍTICAS Y REGLAMENTO
           </h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Uso y Pago */}
              <div className="bg-brand-gray/30 rounded-3xl p-8 border border-white/5 h-full">
                  <h4 className="text-xl font-black text-white mb-6 flex items-center gap-3 uppercase italic">
                      <ShieldAlert className="w-6 h-6 text-brand-orange" />
                      Uso y Pago de Canchas
                  </h4>
                  <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
                          <span className="text-gray-300 text-sm leading-relaxed">
                            Acercarte a pagar antes de ingresar a la cancha, con al menos <strong className="text-white">5 minutos de anticipación</strong>.
                          </span>
                      </li>
                      <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
                          <span className="text-gray-300 text-sm leading-relaxed">
                            No podrás hacer un uso extendido de la cancha si llegas atrasado.
                          </span>
                      </li>
                      <li className="flex items-start gap-3">
                          <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-300 text-sm leading-relaxed">
                            Si no realizas tu pago antes de ingresar a la cancha, las luces se apagarán y se solicitará el abandono de la cancha.
                          </span>
                      </li>
                  </ul>
              </div>

              {/* Cancelación o Modificación */}
              <div className="bg-brand-gray/30 rounded-3xl p-8 border border-white/5 h-full">
                  <h4 className="text-xl font-black text-white mb-6 flex items-center gap-3 uppercase italic">
                      <Clock className="w-6 h-6 text-brand-orange" />
                      Modificación o Cancelación
                  </h4>
                  <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-300 text-sm leading-relaxed">
                            Contáctanos <strong className="text-white">7 hrs antes</strong> de la hora agendada para cancelar sin costo.
                          </span>
                      </li>
                      <li className="flex items-start gap-3">
                          <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-300 text-sm leading-relaxed">
                            Si nos contactas con <strong className="text-white">4 a 6 hrs de anticipación</strong> tu cobro será del <strong>50%</strong>.
                          </span>
                      </li>
                      <li className="flex items-start gap-3">
                          <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-300 text-sm leading-relaxed">
                            Si nos contactas con <strong className="text-white">4 hrs de anticipación</strong> (o menos) tu cobro será del <strong>100%</strong>.
                          </span>
                      </li>
                  </ul>
              </div>

           </div>
        </div>

      </div>
    </section>
  );
};