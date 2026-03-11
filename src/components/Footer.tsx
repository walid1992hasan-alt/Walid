import React from 'react';
import { motion } from 'motion/react';
import { Twitter, Instagram, Youtube, Github } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="py-24 px-6 md:px-12 border-t border-white/10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
              <span className="font-bold">A</span>
            </div>
            <span className="text-2xl font-bold tracking-tighter uppercase italic">AnimePulse</span>
          </div>
          <p className="text-white/40 max-w-sm leading-relaxed mb-8">
            The ultimate destination for anime enthusiasts. Stay updated with the latest releases, explore stunning art, and join our growing community.
          </p>
          <div className="flex gap-4">
            {[Twitter, Instagram, Youtube, Github].map((Icon, i) => (
              <a key={i} href="#" className="p-3 glass rounded-xl hover:bg-orange-600 transition-all hover:-translate-y-1">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Quick Links</h4>
          <ul className="space-y-4 text-white/50 text-sm">
            <li><a href="#" className="hover:text-orange-500 transition-colors">Latest Videos</a></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">Art Gallery</a></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">News & Updates</a></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">Community Forum</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Support</h4>
          <ul className="space-y-4 text-white/50 text-sm">
            <li><a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-orange-500 transition-colors">About AnimePulse</a></li>
          </ul>
        </div>
      </div>

      <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/30 text-xs font-medium uppercase tracking-widest">
        <p>© 2026 AnimePulse. All rights reserved.</p>
        <p>Designed with passion for the anime community.</p>
      </div>
    </footer>
  );
};
