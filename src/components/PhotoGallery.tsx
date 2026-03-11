import React from 'react';
import { motion } from 'motion/react';
import { Maximize2, Heart } from 'lucide-react';

const PHOTOS = [
  "https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1523733566457-60d3973bb901?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1974&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1571757767119-68b8dbed8c97?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1560972550-aba3456b5564?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1580477667995-2b94f01c9516?q=80&w=2070&auto=format&fit=crop"
];

export const PhotoGallery = () => {
  return (
    <section id="photos" className="py-24 px-6 md:px-12 bg-white/5">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-2">Art Gallery</h2>
        <p className="text-white/50 uppercase tracking-[0.3em] text-xs font-bold">Visual masterpieces from the community</p>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {PHOTOS.map((photo, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            viewport={{ once: true }}
            className="relative group rounded-2xl overflow-hidden cursor-pointer"
          >
            <img 
              src={photo} 
              alt={`Gallery ${index}`}
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <button className="p-2 glass rounded-full hover:bg-orange-600 transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="p-2 glass rounded-full hover:bg-orange-600 transition-colors">
                    <Maximize2 className="w-5 h-5" />
                  </button>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-white/60">#FanArt</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
