import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VideoProcessor } from './components/VideoProcessor';
import { motion } from 'motion/react';
import { Sparkles, Film, Music, Wand2, Star } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-indigo-500/30">
      <Navbar />
      
      <main>
        <Hero />
        
        <VideoProcessor />

        {/* Features Section */}
        <section className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">The Rahul Method</h2>
              <p className="text-zinc-400 max-w-2xl mx-auto">
                How one creator went from ordinary to extraordinary using the power of MagicStudio.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={<Film className="w-6 h-6 text-indigo-400" />}
                title="Cinematic Transformation"
                description="Instantly apply professional color grading and lighting effects that make your videos look like Hollywood films."
              />
              <FeatureCard 
                icon={<Wand2 className="w-6 h-6 text-purple-400" />}
                title="AI Backgrounds"
                description="Swap boring backgrounds for breathtaking landscapes or futuristic cities with a single click."
              />
              <FeatureCard 
                icon={<Music className="w-6 h-6 text-rose-400" />}
                title="Perfect Audio Sync"
                description="Our AI analyzes your video's mood and syncs it with the perfect atmospheric soundtrack."
              />
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="py-24 px-6 bg-white/5 border-y border-white/5">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center gap-1 mb-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-500 fill-current" />
              ))}
            </div>
            <blockquote className="text-2xl md:text-3xl font-display font-medium italic mb-8 leading-relaxed">
              "I was just a normal guy until I found MagicStudio. It didn't just change my videos; it changed how I see my own creativity. Now I'm a famous creator, but I never forget that the real magic is in my vision."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600" />
              <div className="text-left">
                <div className="font-bold">Rahul Varma</div>
                <div className="text-sm text-zinc-500">Famous Creator & Visionary</div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 border-t border-white/5 text-center text-zinc-500 text-sm">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="w-5 h-5 text-indigo-500" />
            <span className="font-display font-bold text-white text-lg">MagicStudio</span>
          </div>
          <p>© 2026 MagicStudio AI. Built for the creators of tomorrow.</p>
          <div className="flex justify-center gap-6 mt-6">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">YouTube</a>
          </div>
        </footer>
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass-panel p-8 hover:bg-white/[0.07] transition-all group"
    >
      <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600/20 transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-zinc-400 leading-relaxed">{description}</p>
    </motion.div>
  );
}

