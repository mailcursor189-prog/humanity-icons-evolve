import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight, Play, Globe, Cpu, Users } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px]" />
        
        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-500 text-xs font-bold tracking-widest uppercase mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            The Next Stage of Humanity
          </span>
          
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">
            WE ARE THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              ARCHITECTS
            </span>
            <br />
            OF TOMORROW
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            From the first spark of fire to the digital consciousness of the future. 
            Join us in exploring the relentless march of human progress and the 
            infinite possibilities that await us.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <button className="group px-8 py-4 bg-white text-black font-bold rounded-full flex items-center gap-2 hover:bg-amber-500 transition-all duration-300">
              Explore the Timeline
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-full flex items-center gap-2 hover:bg-white/10 transition-all duration-300">
              <Play className="w-4 h-4 fill-current" />
              Watch Vision Film
            </button>
          </div>
        </motion.div>

        {/* Hero Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-16 pt-16 border-t border-white/10"
        >
          {[
            { icon: <Globe className="w-4 h-4" />, label: "Civilizations", value: "6,000+" },
            { icon: <Users className="w-4 h-4" />, label: "Human Lives", value: "8.2 Billion" },
            { icon: <Cpu className="w-4 h-4" />, label: "Compute Power", value: "Zettascale" }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="flex items-center gap-2 text-gray-500 mb-1">
                {stat.icon}
                <span className="text-[10px] font-black uppercase tracking-widest">{stat.label}</span>
              </div>
              <div className="text-2xl font-black tracking-tighter">{stat.value}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest font-bold">Scroll to Evolve</span>
        <ChevronDown className="animate-bounce w-5 h-5" />
      </motion.div>
    </section>
  );
};

export default Hero;