import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Video, User, Menu } from 'lucide-react';

export const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-zinc-950/50 backdrop-blur-md border-b border-white/5"
    >
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Sparkles className="text-white w-6 h-6" />
        </div>
        <span className="font-display font-bold text-xl tracking-tight">MagicStudio</span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
        <a href="#" className="hover:text-white transition-colors">Features</a>
        <a href="#" className="hover:text-white transition-colors">Showcase</a>
        <a href="#" className="hover:text-white transition-colors">Pricing</a>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-white/5 rounded-full transition-colors">
          <User className="w-5 h-5" />
        </button>
        <button className="md:hidden p-2 hover:bg-white/5 rounded-full transition-colors">
          <Menu className="w-5 h-5" />
        </button>
        <button className="hidden md:block px-5 py-2 bg-white text-black rounded-full font-semibold text-sm hover:bg-zinc-200 transition-colors">
          Get Started
        </button>
      </div>
    </motion.nav>
  );
};
