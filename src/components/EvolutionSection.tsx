import React from 'react';
import { motion } from 'framer-motion';
import { Zap, History, Milestone, Compass, ArrowUpRight } from 'lucide-react';

const EvolutionSection = () => {
  const evolutionImage = "https://storage.googleapis.com/dala-staging-public-data-storage/attachments/0be64c59-4a77-44eb-8ca3-c64383374cab/1771689385337_2025-09-02_23.57.10.jpg";

  return (
    <section id="evolution" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-white/5 border border-white/10 text-amber-500 text-[10px] font-black uppercase tracking-[0.2em]">
              Our Evolutionary Blueprint
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              The Path of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-600">Unstoppable</span> <br />
              Human Evolution
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-xl">
              From the primordial soup to the digital frontier, our species has always sought to transcend limits. We don't just adapt to the environment; we adapt the environment to our vision.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { icon: <History className="w-5 h-5" />, title: "Ancient Roots", desc: "Understanding our primal origins and the spark of consciousness." },
                { icon: <Milestone className="w-5 h-5" />, title: "Cultural Shifts", desc: "The rise of civilizations and collective knowledge." },
                { icon: <Compass className="w-5 h-5" />, title: "Future Horizons", desc: "Our trajectory towards transhumanism." },
                { icon: <Zap className="w-5 h-5" />, title: "Digital Soul", desc: "The merge of biological and silicon intelligence." }
              ].map((item, i) => (
                <div key={i} className="group p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-amber-500/30 transition-all duration-300">
                  <div className="w-10 h-10 mb-4 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-black transition-all">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-1 lg:order-2"
          >
            <div className="absolute inset-0 bg-amber-500/10 blur-[120px] rounded-full" />
            <div className="relative z-10 p-4 md:p-8 bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-[3rem] backdrop-blur-xl shadow-2xl">
              <div className="overflow-hidden rounded-[2rem] bg-[#050505] border border-white/10 aspect-[4/3] flex items-center justify-center relative group">
                <img 
                  src={evolutionImage} 
                  alt="Human Evolution Journey" 
                  className="w-full h-full object-contain p-12 transition-transform duration-1000 group-hover:scale-110 grayscale brightness-125"
                />
                
                {/* Floating tags */}
                <div className="absolute top-6 left-6 px-3 py-1 bg-amber-500 text-black text-[10px] font-black rounded-md rotate-[-5deg]">
                  PAST
                </div>
                <div className="absolute bottom-6 right-6 px-3 py-1 bg-white text-black text-[10px] font-black rounded-md rotate-[5deg]">
                  FUTURE
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <p className="text-white text-sm font-medium italic">"The journey of a million years begins with a single step towards the unknown."</p>
                </div>
              </div>
              
              <div className="mt-8 flex items-center justify-between px-2">
                <div>
                  <div className="text-4xl font-black text-white tracking-tighter">6M+</div>
                  <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mt-1">Years of History</div>
                </div>
                <div className="w-px h-12 bg-white/10 mx-6" />
                <div>
                  <div className="text-4xl font-black text-amber-500 tracking-tighter">BETA</div>
                  <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mt-1">Current Human OS</div>
                </div>
                <button className="ml-auto w-14 h-14 rounded-full bg-white flex items-center justify-center hover:bg-amber-500 transition-colors shadow-lg shadow-white/10">
                  <ArrowUpRight className="text-black" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EvolutionSection;