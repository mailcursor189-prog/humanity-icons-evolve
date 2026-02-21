import React from 'react';
import { motion } from 'framer-motion';

const timelineData = [
  {
    era: "The Dawn",
    year: "6M - 200k BCE",
    title: "Origins of Hominins",
    description: "The separation from great apes and the slow development of bipedalism and basic tool use.",
    status: "Completed"
  },
  {
    era: "The Spark",
    year: "10,000 BCE",
    title: "Agricultural Revolution",
    description: "Transition from hunter-gatherers to settled farmers, leading to the birth of the first cities.",
    status: "Completed"
  },
  {
    era: "The Gear",
    year: "1760 CE",
    title: "Industrial Revolution",
    description: "Steam power and mechanization transform society, ushering in the modern technological age.",
    status: "Completed"
  },
  {
    era: "The Byte",
    year: "1960 CE",
    title: "Digital Awakening",
    description: "Computers and the internet connect the world, creating a global nervous system for humanity.",
    status: "In Progress"
  },
  {
    era: "The Void",
    year: "2050 CE+",
    title: "Post-Planetary Future",
    description: "Multi-planetary existence and the integration of biological and synthetic life.",
    status: "Coming Soon"
  }
];

const Timeline = () => {
  return (
    <section id="history" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Milestones of Progress</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Charting the key moments that defined our species and set the stage for what we will become.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-amber-500/50 to-transparent hidden md:block" />

          <div className="space-y-12">
            {timelineData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Connector Dot */}
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-amber-500 rounded-full border-4 border-black z-10 hidden md:block" />

                <div className="w-full md:w-1/2 p-4">
                  <div className={`p-8 rounded-3xl border border-white/10 bg-[#0a0a0a] hover:border-amber-500/50 transition-colors group ${
                    index % 2 === 0 ? 'md:text-left' : 'md:text-right'
                  }`}>
                    <div className="flex items-center gap-3 mb-4 justify-start md:justify-normal group-hover:gap-4 transition-all">
                       <span className={`text-xs font-bold tracking-widest uppercase px-2 py-1 rounded bg-white/5 border border-white/10 ${index % 2 === 0 ? 'md:order-last' : ''}`}>
                        {item.year}
                      </span>
                      <span className="text-amber-500 font-bold uppercase tracking-widest text-sm">{item.era}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-amber-500 transition-colors">{item.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                    
                    <div className={`mt-6 flex items-center gap-2 ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                      <div className={`w-2 h-2 rounded-full ${item.status === 'Completed' ? 'bg-green-500' : item.status === 'In Progress' ? 'bg-amber-500 animate-pulse' : 'bg-gray-700'}`} />
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{item.status}</span>
                    </div>
                  </div>
                </div>
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;