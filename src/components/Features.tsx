import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Globe2, Shield, Sparkles, Zap, Binary, CircuitBoard } from 'lucide-react';

const features = [
  {
    icon: <Brain className="w-6 h-6" />,
    title: "Neural Synergy",
    description: "Bridging the gap between organic cognition and synthetic intelligence for unprecedented wisdom."
  },
  {
    icon: <Globe2 className="w-6 h-6" />,
    title: "Planetary Unity",
    description: "Designing governance systems that transcend borders to solve global challenges as one species."
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "Bio-Digital Fusion",
    description: "Enhancing human capabilities through seamless technological integration and biological optimization."
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Quantum Leap",
    description: "Harnessing energy and computation at the atomic level to power the next phase of our journey."
  },
  {
    icon: <Binary className="w-6 h-6" />,
    title: "Digital Consciousness",
    description: "Exploring the transfer and preservation of human experience into resilient digital substrates."
  },
  {
    icon: <CircuitBoard className="w-6 h-6" />,
    title: "Synthetic Life",
    description: "Creating biological systems from the ground up to heal the planet and expand our reach."
  }
];

const Features = () => {
  return (
    <section id="future" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
             <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-white/5 border border-white/10 text-blue-500 text-[10px] font-black uppercase tracking-[0.2em]">
              The Next Epoch
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight leading-tight">
              Designing the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-amber-500">Post-Biological</span> <br />
              Future
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              We are not just observers of the future; we are its architects. Our mission is to ensure the survival of human values through technological transcendence.
            </p>
          </div>
          <div className="flex gap-4">
             <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-amber-500 transition-colors shadow-lg shadow-white/5">
              Access Archives
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-10 rounded-[2.5rem] bg-[#0a0a0a] border border-white/10 hover:border-amber-500/50 hover:bg-[#0c0c0c] transition-all duration-500 overflow-hidden"
            >
              {/* Card Glow */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/5 blur-[50px] group-hover:bg-amber-500/10 transition-colors duration-500" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 text-amber-500 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-black transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">{feature.title}</h3>
                <p className="text-gray-500 text-base leading-relaxed group-hover:text-gray-400 transition-colors">
                  {feature.description}
                </p>
                <div className="mt-8 pt-8 border-t border-white/5 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 group-hover:text-amber-500 transition-colors">
                  <span>Learn more</span>
                  <div className="w-8 h-[1px] bg-gray-600 group-hover:bg-amber-500 transition-all group-hover:w-12" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;