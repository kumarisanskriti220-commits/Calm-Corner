import React from 'react';
import { GlassCard, PrimaryButton, GhostButton } from './UI';

interface ReviewSceneProps {
  answers: any[];
  onEdit: (index: number) => void;
  onResult: () => void;
  onHome: () => void;
}

export const ReviewScene: React.FC<ReviewSceneProps> = ({ answers, onEdit, onResult, onHome }) => {
  return (
    <div className="space-y-16 max-w-[1800px] mx-auto px-12 lg:px-24 h-full py-10 overflow-y-auto scrollbar-hide pb-40">
      <div className="text-center space-y-10 max-w-5xl mx-auto">
        <div className="inline-block px-8 py-3 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-200 text-xs font-black uppercase tracking-[0.4em] shadow-lg backdrop-blur-md">Step 2: Review</div>
        <h2 className="text-6xl lg:text-8xl font-sans font-black tracking-tighter text-white leading-none drop-shadow-xl">Check your <span className="text-sky-300 italic">feelings</span>.</h2>
        <p className="text-sky-100/70 text-2xl font-light italic leading-relaxed">"Take a double-check! Your choices help us understand your world better."</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {answers.map((answer, i) => (
          <GlassCard key={i} className="flex flex-col gap-6 p-10 border-sky-400/20 shadow-2xl bg-white/5 backdrop-blur-3xl hover:border-sky-400/50 transition-all">
            <p className="text-[0.65rem] uppercase tracking-[0.3em] font-black text-sky-300/60">Inquiry {i + 1}</p>
            <h3 className="font-sans text-3xl font-black text-white drop-shadow-md">{answer.dimension}</h3>
            <div className="bg-black/30 p-6 rounded-[2rem] border border-white/5 shadow-inner">
              <p className="text-xl font-bold text-white mb-1">{answer.title}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-sky-100/40 font-black">{answer.detail}</p>
            </div>
            <GhostButton onClick={() => onEdit(i)} className="!py-3 !px-8 text-sm w-fit font-black bg-white/5 hover:bg-white/10 rounded-full border-white/10">Change Answer</GhostButton>
          </GlassCard>
        ))}
      </div>

      <div className="flex justify-center gap-4 fixed bottom-10 left-0 right-0 z-50 px-6">
        <div className="bg-sky-900/40 p-4 rounded-[3rem] border border-white/20 backdrop-blur-3xl flex gap-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <GhostButton onClick={onHome} className="!px-10 !py-6 text-lg font-bold bg-white/5 hover:bg-white/10 rounded-full border-white/10 text-white/70">Cancel</GhostButton>
          <PrimaryButton onClick={onResult} className="!px-16 !py-6 text-xl font-black bg-gradient-to-r from-sky-400 to-blue-600 shadow-xl border-none">See Result 🚀</PrimaryButton>
        </div>
      </div>
    </div>
  );
};
