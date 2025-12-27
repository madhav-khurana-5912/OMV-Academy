
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Features from './components/Features';
import Courses from './components/Courses';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-blue-100 selection:text-blue-800 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Features />
        <Courses />
        <Reviews />
        <Contact />
      </main>
      <Footer />

      {/* Sticky Call & WhatsApp for Mobile */}
      <div className="fixed bottom-6 left-6 right-6 lg:hidden flex gap-3 z-50">
        <a 
          href={BUSINESS_INFO.phoneLink}
          className="flex-1 bg-blue-600 text-white h-14 rounded-2xl flex items-center justify-center gap-2 font-bold shadow-2xl shadow-blue-900/40 active:scale-95 transition-all"
        >
          <Phone size={20} /> Call Now
        </a>
        <a 
          href={BUSINESS_INFO.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] text-white rounded-2xl flex items-center justify-center shadow-2xl shadow-green-900/30 active:scale-95 transition-all"
        >
          <MessageCircle size={24} />
        </a>
      </div>

      {/* WhatsApp Button for Desktop */}
      <div className="hidden lg:block fixed bottom-8 right-8 z-50 group">
        <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-slate-800 px-4 py-2 rounded-lg shadow-xl border border-slate-100 opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap font-bold pointer-events-none translate-x-4 group-hover:translate-x-0">
          Chat with Mohit Sir
        </div>
        <a 
          href={BUSINESS_INFO.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl shadow-green-900/20 hover:scale-110 transition-all active:scale-95"
        >
          <MessageCircle size={32} />
        </a>
      </div>
    </div>
  );
};

export default App;
