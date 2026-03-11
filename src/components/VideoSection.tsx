import React from 'react';
import { motion } from 'motion/react';
import { Play, Clock, Star } from 'lucide-react';

const ANIME_VIDEOS = [
  {
    id: 1,
    title: "Demon Slayer: Hashira Training",
    thumbnail: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=2070&auto=format&fit=crop",
    duration: "2:45",
    rating: "9.8",
    category: "Action"
  },
  {
    id: 2,
    title: "Solo Leveling: Season 2",
    thumbnail: "https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=1974&auto=format&fit=crop",
    duration: "1:30",
    rating: "9.5",
    category: "Fantasy"
  },
  {
    id: 3,
    title: "Jujutsu Kaisen: Culling Game",
    thumbnail: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=2070&auto=format&fit=crop",
    duration: "3:12",
    rating: "9.9",
    category: "Supernatural"
  },
  {
    id: 4,
    title: "Chainsaw Man: Reze Arc",
    thumbnail: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1974&auto=format&fit=crop",
    duration: "2:15",
    rating: "9.7",
    category: "Horror"
  }
];

export const VideoSection = () => {
  return (
    <section id="videos" className="py-24 px-6 md:px-12">
      <div className="flex items-end justify-between mb-12">
        <div>
          <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-2">Latest Releases</h2>
          <p className="text-white/50 uppercase tracking-widest text-xs font-bold">New trailers and episodes</p>
        </div>
        <button className="text-orange-500 font-bold uppercase tracking-widest text-sm hover:underline">View All</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {ANIME_VIDEOS.map((video, index) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group cursor-pointer"
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden mb-4">
              <img 
                src={video.thumbnail} 
                alt={video.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300">
                  <Play className="w-6 h-6 fill-white" />
                </div>
              </div>
              <div className="absolute bottom-3 right-3 glass px-2 py-1 rounded text-[10px] font-bold">
                {video.duration}
              </div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-lg leading-tight group-hover:text-orange-500 transition-colors">{video.title}</h3>
                <p className="text-white/40 text-xs mt-1 font-medium uppercase tracking-wider">{video.category}</p>
              </div>
              <div className="flex items-center gap-1 text-orange-500">
                <Star className="w-3 h-3 fill-current" />
                <span className="text-xs font-bold">{video.rating}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
