import React from 'react';
import { GlassCard, PrimaryButton, GhostButton } from './UI';
import { Star, Home, RotateCcw, Award, Heart, ShieldAlert, Sparkles, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

interface EndSceneProps {
  category: any;
  result: any;
  activityLabel: string;
  onRestart: () => void;
  onHome: () => void;
  onTherapist: () => void;
  onEmergency: () => void;
}

export const EndScene: React.FC<EndSceneProps> = ({ 
  category, 
  result, 
  onRestart, 
  onHome,
  onTherapist,
  onEmergency
}) => {
  return (
    <div className="max-w-6xl mx-auto px-6 h-full py-10 flex flex-col items-center justify-center text-center gap-10 overflow-y-auto scrollbar-hide pb-40 relative">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-1/4 -left-1/4 w-[800px] h-[800px] bg-teal-500/5 rounded-full blur-[100px]" 
        />
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-1/4 -right-1/4 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[100px]" 
        />
      </div>

      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative z-10 w-full flex flex-col items-center"
      >
        <div className="relative mb-12">
           <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute inset-0 bg-teal-500/20 rounded-full blur-3xl" 
           />
           <Award size={120} className="text-teal-400 relative drop-shadow-[0_0_30px_rgba(45,212,191,0.5)]" />
        </div>

        <GlassCard className="p-12 space-y-10 min-w-[320px] md:min-w-[600px] border-white/30 shadow-[0_0_100px_rgba(45,212,191,0.2)] bg-sky-900/40 relative">
          <div className="space-y-4">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-6 py-2 bg-white/20 border border-white/30 rounded-full text-white text-[0.7rem] font-black uppercase tracking-[0.4em] shadow-lg mb-4"
            >
              <Sparkles size={14} className="animate-pulse" /> Journey Fully Complete
            </motion.div>
            <h2 className="text-6xl lg:text-8xl font-sans font-black tracking-tighter text-white mb-2 leading-none">
              Amazing work <span className="italic text-sky-200">today!</span>
            </h2>
            <p className="text-2xl text-white/80 max-w-xl mx-auto leading-relaxed font-medium">
              "You've successfully completed your Calm Corner journey. Your mind is lighter, your heart is calmer, and your spirit is stronger. Remember, this sanctuary is always here for you."
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            <motion.div whileHover={{ y: -5 }} className="flex flex-col items-center p-6 bg-white/10 rounded-[2.5rem] border border-white/20 w-40 group hover:bg-white/20 transition-all shadow-xl">
              <span className="text-4xl mb-2 group-hover:scale-110 transition-transform">{category?.icon || '🌈'}</span>
              <span className="text-[0.65rem] uppercase text-sky-200 font-black tracking-widest mt-1">Mood Path</span>
              <span className="text-sm font-black text-white truncate w-full mt-1 px-1">{category?.label || 'Discovery'}</span>
            </motion.div>
            <motion.div whileHover={{ y: -5 }} className="flex flex-col items-center p-6 bg-sky-500/30 rounded-[2.5rem] border border-white/30 w-40 group hover:bg-sky-500/40 transition-all shadow-xl">
              <Star size={32} className="text-yellow-400 fill-yellow-400 mb-2 group-hover:rotate-12 transition-transform" />
              <span className="text-[0.65rem] uppercase text-white font-black tracking-widest mt-1">Rewards</span>
              <span className="text-sm font-black text-white mt-1">+1 Star Earned</span>
            </motion.div>
            <motion.div whileHover={{ y: -5 }} className="flex flex-col items-center p-6 bg-white/10 rounded-[2.5rem] border border-white/20 w-40 group hover:bg-white/20 transition-all shadow-xl">
              <Heart size={32} className="text-pink-400 mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-[0.65rem] uppercase text-sky-200 font-black tracking-widest mt-1">Growth</span>
              <span className="text-sm font-black text-white mt-1">Highly Mindful</span>
            </motion.div>
          </div>

          <div className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
            <PrimaryButton onClick={onRestart} className="w-full h-16 flex items-center justify-center gap-3 text-lg font-black group bg-gradient-to-r from-sky-400 to-teal-500 border-none">
              <RotateCcw size={22} className="group-hover:rotate-180 transition-transform duration-700" /> Start New Journey
            </PrimaryButton>
            <GhostButton onClick={onTherapist} className="w-full h-16 flex items-center justify-center gap-3 text-lg font-black border-white/30 bg-white/10 hover:bg-white/20 text-white">
              <MessageSquare size={22} className="text-sky-300" /> AI therapist Room
            </GhostButton>
            <GhostButton onClick={onHome} className="w-full h-16 flex items-center justify-center gap-3 text-lg font-black border-white/20 bg-white/5 hover:bg-white/10">
              <Home size={22} /> Return Home
            </GhostButton>
            <GhostButton onClick={onEmergency} className="w-full h-16 flex items-center justify-center gap-3 text-lg font-black border-red-500/20 bg-red-500/10 hover:bg-red-500/20 text-red-200">
              <ShieldAlert size={22} /> Emergency SOS
            </GhostButton>
          </div>
        </GlassCard>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 z-10 w-full max-w-4xl">
        {['Sky Blue Peace', 'Green Mint Calm', 'Safe Haven Found', 'Heart Refreshed'].map((s, i) => (
          <motion.div 
            key={s} 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            className="px-6 py-2.5 rounded-full border border-white/20 bg-white/5 text-[0.6rem] font-black uppercase tracking-[0.4em] text-white/50 shadow-inner text-center"
          >
            {s}
          </motion.div>
        ))}
      </div>
    </div>
  );
};
