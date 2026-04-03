import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, FileVideo, CheckCircle2, Loader2, Music, Image as ImageIcon, Palette, AlertTriangle, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';
import { VideoState, TransformationStep } from '../types';

const STEPS: TransformationStep[] = [
  'Cinematic Color Grading',
  'AI Background Replacement',
  'Atmospheric Audio Sync',
  'Final Polish'
];

export const VideoProcessor = () => {
  const [video, setVideo] = useState<VideoState | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [showCreativityWarning, setShowCreativityWarning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setVideo({
      id: Math.random().toString(36).substr(2, 9),
      url,
      status: 'processing',
      progress: 0
    });

    // Simulate processing
    processVideo();
  };

  const processVideo = async () => {
    for (let i = 0; i < STEPS.length; i++) {
      setCurrentStep(i);
      await new Promise(resolve => setTimeout(resolve, 2000));
      setVideo(prev => prev ? { ...prev, progress: ((i + 1) / STEPS.length) * 100 } : null);
    }

    setVideo(prev => prev ? { 
      ...prev, 
      status: 'completed', 
      transformedUrl: 'https://assets.mixkit.co/videos/preview/mixkit-stars-in-the-night-sky-over-a-lake-4351-large.mp4' 
    } : null);
    
    // Show the creativity warning after a successful "magic" transformation
    setTimeout(() => {
      setShowCreativityWarning(true);
    }, 1500);
  };

  const reset = () => {
    setVideo(null);
    setCurrentStep(0);
    setShowCreativityWarning(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="glass-panel p-8 md:p-12">
        <AnimatePresence mode="wait">
          {!video ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-3xl p-12 hover:border-indigo-500/50 transition-colors cursor-pointer group"
              onClick={() => fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="video/*" 
                onChange={handleUpload}
              />
              <div className="w-20 h-20 bg-indigo-600/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Upload className="w-10 h-10 text-indigo-500" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Drop your video here</h3>
              <p className="text-zinc-400 text-center max-w-sm">
                Rahul started his journey by dropping his first video here. Watch the magic happen.
              </p>
              <div className="mt-8 flex items-center gap-4 text-xs font-medium text-zinc-500 uppercase tracking-widest">
                <span className="flex items-center gap-1"><FileVideo className="w-3 h-3" /> MP4, MOV</span>
                <span className="w-1 h-1 bg-zinc-700 rounded-full" />
                <span>Max 500MB</span>
              </div>
            </motion.div>
          ) : video.status === 'processing' ? (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="relative">
                  <Loader2 className="w-16 h-16 text-indigo-500 animate-spin" />
                  <Sparkles className="w-6 h-6 text-purple-400 absolute top-0 right-0 animate-pulse" />
                </div>
                <h3 className="text-3xl font-bold">Applying Magic...</h3>
                <p className="text-zinc-400">Our AI is transforming your video into a cinematic experience.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {STEPS.map((step, idx) => (
                  <div 
                    key={step}
                    className={cn(
                      "p-4 rounded-2xl border transition-all duration-500",
                      idx === currentStep ? "bg-indigo-600/10 border-indigo-500/50 scale-105" : 
                      idx < currentStep ? "bg-emerald-500/10 border-emerald-500/30" : "bg-white/5 border-white/5 opacity-50"
                    )}
                  >
                    <div className="flex items-center justify-between mb-3">
                      {idx === 0 && <Palette className={cn("w-5 h-5", idx <= currentStep ? "text-indigo-400" : "text-zinc-500")} />}
                      {idx === 1 && <ImageIcon className={cn("w-5 h-5", idx <= currentStep ? "text-indigo-400" : "text-zinc-500")} />}
                      {idx === 2 && <Music className={cn("w-5 h-5", idx <= currentStep ? "text-indigo-400" : "text-zinc-500")} />}
                      {idx === 3 && <Sparkles className={cn("w-5 h-5", idx <= currentStep ? "text-indigo-400" : "text-zinc-500")} />}
                      
                      {idx < currentStep && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider block mb-1 opacity-50">Step {idx + 1}</span>
                    <span className="text-sm font-semibold leading-tight">{step}</span>
                  </div>
                ))}
              </div>

              <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
                <motion.div 
                  className="h-full bg-indigo-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${video.progress}%` }}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="completed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-3xl font-bold mb-1">Magic Complete! ✨</h3>
                  <p className="text-zinc-400">Your cinematic video is ready for the world.</p>
                </div>
                <button 
                  onClick={reset}
                  className="px-6 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-semibold transition-colors"
                >
                  Create New
                </button>
              </div>

              <div className="aspect-video rounded-3xl overflow-hidden bg-black border border-white/10 shadow-2xl relative group">
                <video 
                  src={video.transformedUrl} 
                  className="w-full h-full object-cover"
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <div className="flex items-center gap-4">
                    <button className="px-6 py-3 bg-white text-black rounded-xl font-bold hover:bg-zinc-200 transition-colors">
                      Download HD
                    </button>
                    <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-500 transition-colors">
                      Share to Socials
                    </button>
                  </div>
                </div>
              </div>

              {showCreativityWarning && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-start gap-4"
                >
                  <div className="p-2 bg-amber-500/20 rounded-lg">
                    <AlertTriangle className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="text-amber-500 font-bold text-lg mb-1">System Message</h4>
                    <p className="text-amber-200/80 leading-relaxed">
                      "Use your creativity, not just magic." 
                      <span className="block mt-2 text-sm italic opacity-70">
                        Rahul realized that true talent lies within him; the app is just a tool to amplify his vision.
                      </span>
                    </p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
