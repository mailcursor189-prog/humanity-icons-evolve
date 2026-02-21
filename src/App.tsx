import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EvolutionSection from './components/EvolutionSection';
import Timeline from './components/Timeline';
import Features from './components/Features';
import Footer from './components/Footer';
import { Toaster } from 'sonner';

function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-amber-500/30 selection:text-amber-200">
      <Toaster position="top-center" richColors />
      <Navbar />
      <main>
        <Hero />
        <EvolutionSection />
        <Timeline />
        <Features />
      </main>
      <Footer />
    </div>
  );
}

export default App;