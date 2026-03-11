import React from 'react';
import { motion } from 'motion/react';
import { Play, Image as ImageIcon, Newspaper, Search, Menu, User } from 'lucide-react';

export const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass m-4 rounded-2xl"
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
          <Play className="w-5 h-5 fill-white" />
        </div>
        <span className="text-xl font-bold tracking-tighter uppercase italic">AnimePulse</span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-white/70">
        <a href="#videos" className="hover:text-white transition-colors flex items-center gap-2">
          <Play className="w-4 h-4" /> Videos
        </a>
        <a href="#photos" className="hover:text-white transition-colors flex items-center gap-2">
          <ImageIcon className="w-4 h-4" /> Photos
        </a>
        <a href="#news" className="hover:text-white transition-colors flex items-center gap-2">
          <Newspaper className="w-4 h-4" /> News
        </a>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <Search className="w-5 h-5" />
        </button>
        <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <User className="w-5 h-5" />
        </button>
        <button className="md:hidden p-2 hover:bg-white/10 rounded-full transition-colors">
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </motion.nav>
  );
};
