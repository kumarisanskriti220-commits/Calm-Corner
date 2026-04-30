import React from 'react';
import { GlassCard, PrimaryButton, GhostButton } from './UI';
import { ShieldAlert, AlertCircle, CheckCircle2, ArrowLeft, ArrowRight, Home, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface ResultSceneProps {
  result: any;
  onCalm: () => void;
  onActivities: () => void;
  onTherapist: () => void;
  onReview: () => void;
  onHome: () => void;
  onEnd: () => void;
}

export const ResultScene: React.FC<ResultSceneProps> = ({ result, onCalm, onActivities, onTherapist, onReview, onHome, onEnd }) => {
  if (!result) return null;

  return (
    <div className="flex flex-col lg:flex-row gap-12 items-stretch max-w-[1600px] mx-auto px-12 h-full py-10 overflow-y-auto scrollbar-hide pb-40">
      <div className="flex-1">
        <GlassCard className="h-full flex flex-col items-center justify-center text-center p-12 space-y-12 border-sky-400/40 shadow-[0_20px_60px_rgba(0,0,0,0.4)] bg-white/5 backdrop-blur-3xl">
          <div className="relative w-72 h-72 flex items-center justify-center group">
            <div 
              className="absolute inset-0 rounded-full animate-spin-slow opacity-40 blur-xl group-hover:opacity-60 transition-opacity" 
              style={{ background: `conic-gradient(from 180deg, transparent, #38bdf8, transparent, #3b82f6)` }}
            />
            <div className="z-10 space-y-2 bg-black/40 backdrop-blur-3xl w-56 h-56 rounded-full flex flex-col items-center justify-center border border-white/10 shadow-2xl">
              <p className="text-[0.6rem] tracking-[0.3em] uppercase text-sky-300 font-bold opacity-80">{result.levelLabel || 'Result'}</p>
              <div className="text-6xl font-sans font-bold tracking-tighter text-glow text-sky-200">{result.severity}</div>
              <p className="text-xs text-sky-100/30 font-mono tracking-widest mt-2 uppercase">Score: {result.score} / 30</p>
            </div>
          </div>
          <div className="space-y-3">
            <h3 className="text-2xl font-sans font-bold text-white leading-tight">Focus area: <span className="text-sky-300">{result.issue}</span></h3>
            <p className="text-sm text-sky-100/50 max-w-xs mx-auto leading-relaxed italic">"{result.summary}"</p>
          </div>
          <div className="pt-6 border-t border-white/5 w-full flex flex-col gap-3">
             <GhostButton onClick={onReview} className="w-full text-[0.7rem] tracking-widest flex items-center justify-center gap-2 border-sky-500/20 text-sky-300">
                <ArrowLeft size={14} /> Review Assessment
             </GhostButton>
             <PrimaryButton onClick={onEnd} className="w-full py-4 text-sm font-black bg-red-400/20 border-red-400/40 text-red-100 hover:bg-red-400 hover:text-white transition-all shadow-md mt-4">
                End Journey ✨
             </PrimaryButton>
          </div>
        </GlassCard>
      </div>

      <div className="flex-[1.8] space-y-8">
        <GlassCard className="space-y-12 p-12 border-sky-400/40 shadow-[0_20px_60px_rgba(0,0,0,0.4)] bg-white/5 backdrop-blur-3xl">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
               <div className="w-3 h-3 rounded-full bg-sky-400 shadow-[0_0_15px_rgba(56,189,248,1)]" />
               <p className="text-xs tracking-[0.4em] uppercase text-sky-300 font-black drop-shadow-md">Care Plan Ready</p>
            </div>
            <h2 className="text-6xl font-sans font-black tracking-tighter text-white leading-[1] drop-shadow-[0_10px_30px_rgba(0,0,0,0.3)]">Your custom <span className="text-sky-300 italic underline decoration-sky-500/30">care adventure</span>.</h2>
            <p className="text-sky-100 text-2xl leading-relaxed font-light drop-shadow-sm">
              Brilliant work today! Here are three magic steps to find your center.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {result.steps.map((step: string, i: number) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -10, scale: 1.05, rotateX: 5 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 space-y-4 group hover:bg-white/10 transition-all cursor-pointer relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-14 h-14 rounded-2xl bg-sky-500/20 flex items-center justify-center text-xl font-black text-sky-300 border border-sky-500/10 group-hover:bg-sky-500 group-hover:text-white transition-all shadow-lg relative z-10">
                  {i + 1}
                </div>
                <div className="relative z-10 space-y-2">
                  <p className="text-lg leading-tight text-white font-black group-hover:text-sky-100 transition-colors">{step}</p>
                  <p className="text-xs text-sky-200/40 font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">Tap for magic ✨</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col gap-6 pt-10 border-t border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <PrimaryButton onClick={onCalm} className="flex-1 py-10 text-2xl flex flex-col items-center gap-3 shadow-[0_20px_50px_rgba(56,189,248,0.2)] group bg-gradient-to-br from-sky-400 via-blue-500 to-blue-700 border-none transition-transform hover:scale-105 active:scale-95">
                <span className="text-[0.6rem] uppercase tracking-[0.4em] font-black text-white/70 group-hover:scale-110 transition-transform">Recommended</span>
                Relaxing Games 🕹️
              </PrimaryButton>
              <PrimaryButton onClick={onActivities} className="flex-1 py-10 text-2xl flex flex-col items-center gap-3 bg-white/10 hover:bg-white/20 border-white/20 group shadow-lg relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="text-[0.6rem] uppercase tracking-[0.4em] font-black text-sky-200 group-hover:scale-110 transition-transform relative z-10">Daily Step</span>
                <span className="relative z-10">Activity Hub 🌟</span>
              </PrimaryButton>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <GhostButton onClick={onTherapist} className="flex-1 py-6 text-xl bg-sky-500/10 hover:bg-sky-500/20 border-sky-500/30 text-white font-black tracking-tight group rounded-full">
                  <Sparkles size={24} className="mr-3 text-sky-300 group-hover:rotate-12 transition-transform" />
                  AI Therapist Room
               </GhostButton>
               <GhostButton onClick={onHome} className="flex-1 py-6 text-lg font-black bg-white/10 border-white/20 text-white/80 rounded-full hover:bg-white/20">
                  Back to Sanctuary
               </GhostButton>
            </div>
          </div>
        </GlassCard>

        {result.severityKey === 'severe' && (
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="p-8 rounded-[2.5rem] bg-red-500/10 border border-red-500/20 flex items-start gap-6 shadow-2xl shadow-red-500/5"
          >
            <div className="w-12 h-12 rounded-2xl bg-red-500/20 flex items-center justify-center text-red-400 border border-red-500/20 flex-shrink-0">
               <ShieldAlert size={28} />
            </div>
            <div className="space-y-2">
              <p className="font-bold text-red-100 text-lg uppercase tracking-tight">Immediate Support Needed</p>
              <p className="text-sm text-red-200/70 leading-relaxed font-medium">
                The feelings you shared are very strong. Please talk to a trusted adult, teacher, or counselor right now. You don't have to handle this on your own.
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
