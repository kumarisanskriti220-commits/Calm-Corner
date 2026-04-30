import React from 'react';
import { GlassCard, PrimaryButton, GhostButton } from './UI';
import { calmActivities } from '../data/activities';
import { Category } from '../data/categories';
import { Sparkles, Dice5, ChevronRight, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CalmSceneProps {
  recommended?: string[];
  category?: Category | null;
  mode?: 'recommended' | 'general';
  onSelect: (id: string) => void;
  onBack: () => void;
  onHome: () => void;
  onTherapist?: () => void;
  onActivityHub?: () => void;
  onEnd?: () => void;
}

export const CalmScene: React.FC<CalmSceneProps> = ({ recommended = [], category, mode = 'recommended', onSelect, onBack, onHome, onTherapist, onActivityHub, onEnd }) => {
  // Combine generic activities with category-specific ones
  const categoryActivities = category?.activities || [];
  const displayActivities = mode === 'recommended' ? categoryActivities : calmActivities;
  
  return (
    <div className="max-w-[1700px] mx-auto px-8 lg:px-16 h-full py-6 overflow-y-auto scrollbar-hide pb-32">
      <div className="text-center space-y-6 max-w-4xl mx-auto mb-12">
        <div className="flex flex-col items-center gap-4 mb-4">
           {mode !== 'recommended' && (
              <motion.div initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white/10 px-6 py-2 rounded-full border border-white/20 text-white text-xs font-black uppercase tracking-widest backdrop-blur-md">
                 Direct Port: Game Central 🕹️
              </motion.div>
           )}
           <div className="inline-block px-6 py-2 rounded-full bg-white/20 border border-white/30 text-white text-[0.6rem] font-black uppercase tracking-[0.3em] backdrop-blur-md">Your Sanctuary Hub</div>
        </div>
        <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter text-white leading-none">
          {mode === 'recommended' ? 'Tailored ' : 'Calming '} 
          <span className="text-sky-200 italic">Play Zone</span>.
        </h2>
        <p className="text-white/80 text-xl font-medium max-w-2xl mx-auto">
          {mode === 'recommended' 
            ? `Special activities to help you with your ${category?.label} journey today.` 
            : 'Explore these relaxing games and stories whenever you need quick peace.'}
        </p>

        {mode !== 'recommended' && (
           <PrimaryButton onClick={onBack} className="mt-8 bg-sky-200 text-sky-800 font-black px-8 py-3 rounded-full hover:scale-110 active:scale-95 transition-all text-sm border-none shadow-xl">
              Wait, I want to share how I feel! 💖
           </PrimaryButton>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        <AnimatePresence mode="popLayout">
          {displayActivities.map((activity, i) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              layout
            >
              <GlassCard 
                onClick={() => onSelect(activity.id)}
                className="flex flex-col min-h-[260px] group cursor-pointer border-white/30 hover:border-white/60 hover:bg-white/20 transition-all p-8 bg-sky-400/20"
              >
                <div className="text-6xl mb-6 group-hover:scale-110 transition-transform pointer-events-none drop-shadow-lg">
                  {activity.illustration}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-black text-white group-hover:translate-x-1 transition-transform">{activity.title}</h3>
                  <p className="text-sm text-white/70 italic line-clamp-2 mt-2">"{activity.detail}"</p>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-white/20 mt-4">
                  <span className="text-[0.6rem] font-black uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full text-white">
                    {activity.type || 'Game'}
                  </span>
                  <ChevronRight size={20} className="text-white" />
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="flex flex-col items-center gap-10 py-10 border-t border-white/20">
        <div className="flex flex-wrap justify-center gap-6">
          {category && mode === 'general' && (
            <PrimaryButton onClick={onActivityHub} className="px-12 py-6 text-xl font-black bg-gradient-to-r from-sky-400 to-blue-600 border-none">
              My Activity Hub 🌟
            </PrimaryButton>
          )}
          {mode === 'recommended' && (
            <PrimaryButton onClick={onBack} className="px-12 py-6 text-xl font-black bg-gradient-to-r from-sky-300 to-sky-500 border-none">
              Back to Assessment 📋
            </PrimaryButton>
          )}
          <PrimaryButton onClick={onTherapist} className="px-12 py-6 text-xl font-black bg-white text-sky-600 border-none transition-transform hover:scale-105 active:scale-95 shadow-xl">
             Therapist Room 🤖
          </PrimaryButton>
          <PrimaryButton onClick={onEnd} className="px-12 py-6 text-xl font-black bg-red-500 text-white border-none shadow-2xl hover:bg-red-400">
            End Session ✨
          </PrimaryButton>
        </div>
        
        <div className="flex justify-center gap-6">
          <GhostButton 
            onClick={() => onSelect(displayActivities[Math.floor(Math.random() * displayActivities.length)].id)}
            className="flex items-center gap-3 py-4 px-10 border-white/30 text-white font-black hover:bg-white/20 rounded-full"
          >
            <Dice5 size={20} /> 
            Surprise Game
          </GhostButton>
          {mode === 'general' && (
            <GhostButton onClick={onHome} className="border-white/30 text-white/80 font-black px-10 rounded-full hover:bg-white/10">
              Back to Start
            </GhostButton>
          )}
        </div>
      </div>
    </div>
  );
};
