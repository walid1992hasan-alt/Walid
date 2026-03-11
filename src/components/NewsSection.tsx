import React from 'react';
import { motion } from 'motion/react';
import { Calendar, ArrowRight } from 'lucide-react';

const NEWS = [
  {
    id: 1,
    title: "New Studio Ghibli Film Announced for 2027",
    date: "March 10, 2026",
    excerpt: "Hayao Miyazaki returns with a new project that promises to redefine the boundaries of hand-drawn animation once again.",
    image: "https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=1974&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "AnimePulse Awards: Vote for your Anime of the Year",
    date: "March 08, 2026",
    excerpt: "The community has spoken. Check out the top contenders for the most prestigious awards in the anime world.",
    image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Exclusive Interview: The Creators of Cyberpunk Edgerunners",
    date: "March 05, 2026",
    excerpt: "We sit down with Studio Trigger to discuss the challenges of bringing Night City to life in an anime format.",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1974&auto=format&fit=crop"
  }
];

export const NewsSection = () => {
  return (
    <section id="news" className="py-24 px-6 md:px-12">
      <div className="flex items-end justify-between mb-12">
        <div>
          <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-2">Industry News</h2>
          <p className="text-white/50 uppercase tracking-widest text-xs font-bold">Stay informed with the latest updates</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {NEWS.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="glass rounded-3xl overflow-hidden group cursor-pointer"
          >
            <div className="h-48 overflow-hidden">
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-8">
              <div className="flex items-center gap-2 text-orange-500 text-[10px] font-bold uppercase tracking-widest mb-4">
                <Calendar className="w-3 h-3" />
                {item.date}
              </div>
              <h3 className="text-xl font-bold mb-4 leading-tight group-hover:text-orange-500 transition-colors">{item.title}</h3>
              <p className="text-white/40 text-sm mb-6 line-clamp-2">{item.excerpt}</p>
              <div className="flex items-center gap-2 text-white font-bold text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
                Read More <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
