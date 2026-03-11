import React from 'react';
import { motion } from 'motion/react';
import { Play, Info } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative h-screen flex items-center px-6 md:px-12 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img 
          src="https://images.unsplash.com/photo-1578632738981-4330c7091f35?q=80&w=2070&auto=format&fit=crop" 
          alt="Anime Hero"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="max-w-4xl">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-orange-500 font-bold tracking-[0.3em] uppercase text-sm mb-4 block">
            Featured Release
          </span>
          <h1 className="text-6xl md:text-8xl font-black uppercase leading-[0.9] mb-6 italic tracking-tighter">
            Cyberpunk <br /> <span className="text-glow">Edge Runners</span>
          </h1>
          <p className="text-lg text-white/60 max-w-xl mb-8 leading-relaxed">
            In a dystopia riddled with corruption and cybernetic implants, a talented but reckless street kid strives to become a mercenary outlaw — an edgerunner.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-full flex items-center gap-2 transition-all transform hover:scale-105">
              <Play className="w-5 h-5 fill-current" /> Watch Trailer
            </button>
            <button className="px-8 py-4 glass hover:bg-white/10 text-white font-bold rounded-full flex items-center gap-2 transition-all">
              <Info className="w-5 h-5" /> More Info
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-12 right-12 hidden lg:block">
        <div className="flex gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="w-32 h-48 rounded-xl overflow-hidden glass hover:scale-110 transition-transform cursor-pointer">
              <img 
                src={`https://picsum.photos/seed/anime${i}/200/300`} 
                alt="Thumbnail"
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
