import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Home } from '../components/Home';
import { About } from '../components/About';
import { Booking } from '../components/Booking';
import { Location } from '../components/Location';
import { Contact } from '../components/Contact';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { Footer } from '../components/Footer';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-black text-white selection:bg-brand-orange selection:text-white">
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/nosotros" element={<About />} />
            <Route path="/agendar" element={<Booking />} />
            <Route path="/ubicacion" element={<Location />} />
            <Route path="/contacto" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
};

export default App;