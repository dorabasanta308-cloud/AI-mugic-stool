import React from 'react';
import { motion } from 'motion/react';
import { Play, Sparkles, Wand2 } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full cinematic-gradient -z-10" />
      
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3 h-3" />
            AI-Powered Cinematic Magic
          </span>
          
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500">
            Turn Every Video Into A <br /> 
            <span className="text-indigo-500">Cinematic Masterpiece</span>
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Upload your raw footage and watch as MagicStudio transforms it with cinematic grading, 
            AI backgrounds, and perfect atmospheric music.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-xl shadow-indigo-600/20 group">
              Start Creating
              <Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 border border-white/10 transition-all">
              Watch Demo
              <Play className="w-5 h-5 fill-current" />
            </button>
          </div>
        </motion.div>
      </div>
      
      {/* Floating elements for visual flair */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 left-[10%] w-24 h-24 bg-indigo-500/20 blur-3xl rounded-full"
      />
      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-[15%] w-32 h-32 bg-purple-500/20 blur-3xl rounded-full"
      />
    </section>
  );
};
