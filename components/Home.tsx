import React from 'react';
import { Hero } from './Hero';

export const Home: React.FC = () => {
  return (
    <>
      <Hero />
      {/* 
        Hemos quitado Booking, Location y Contact de aquí.
        Ahora viven en sus propias páginas (/agendar, /ubicacion, /contacto).
      */}
    </>
  );
};