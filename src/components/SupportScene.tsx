import React, { useState } from 'react';
import { GlassCard, PrimaryButton, GhostButton } from './UI';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Users, Shield, MessageSquareText, Wind } from 'lucide-react';

interface SupportSceneProps {
  category: any;
  result: any;
  onEnd: () => void;
  onBack: () => void;
  onHome: () => void;
}

export const SupportScene: React.FC<SupportSceneProps> = ({ category, result, onEnd, onBack, onHome }) => {
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);

  const prompts = [
    { id: 'calm', label: 'Calm me down', icon: <Wind size={16} /> },
    { id: 'plan', label: 'Give me a plan', icon: <Shield size={16} /> },
    { id: 'courage', label: 'Give me courage', icon: <Users size={16} /> },
    { id: 'tell', label: 'Help me tell someone', icon: <MessageSquareText size={16} /> }
  ];

  const getAiReply = (id: string) => {
    switch (id) {
      case 'calm': return `Take a slow breath. Right now, ${result?.issue || 'things'} might feel heavy, but remember that thoughts are like clouds - they drift in and out. Focus on the ground beneath your feet. You are safe in this moment.`;
      case 'plan': return `Let's break it down: 1. Keep taking deep breaths. 2. Write down your top three worries. 3. Pick one small thing you can control today. We'll handle the rest together tomorrow.`;
      case 'courage': return `You've already shown so much bravery by coming here and being honest. That strength is still inside you. You have handled hard days before, and you can handle this one too.`;
      case 'tell': return `You can start by saying: "I've been feeling a bit ${result?.severity?.toLowerCase()} lately about ${category?.label?.toLowerCase()}, and I think I need some help." Trusted adults want to support you.`;
      default: return "";
    }
  };

  return (
    <div className="max-w-[1700px] mx-auto px-8 lg:px-16 h-full py-6 overflow-y-auto scrollbar-hide pb-40">
      <div className="text-center space-y-8 max-w-4xl mx-auto mb-16">
        <div className="inline-block px-6 py-2 rounded-full bg-white/20 border border-white/30 text-white text-[0.6rem] font-black uppercase tracking-[0.3em] backdrop-blur-md">Your Hub</div>
        <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter text-white leading-none drop-shadow-xl">Gentle <span className="text-sky-200 italic">Support Hub</span>.</h2>
        <p className="text-white/80 text-xl font-medium tracking-tight">"You are never alone on this journey. Magic happens when we ask for help."</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-20">
        <GlassCard className="p-8 space-y-6 flex flex-col h-full border-white/20 bg-sky-600/20 shadow-2xl">
          <div>
            <p className="text-[0.6rem] tracking-widest uppercase text-sky-200 font-bold mb-1">AI Care Box</p>
            <h3 className="text-2xl font-black text-white">Interactive Help</h3>
            <p className="text-sm text-white/70 mt-2 italic">Pick a prompt and we'll provide some gentle guidance based on your search results.</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {prompts.map(p => (
              <button
                key={p.id}
                onClick={() => setSelectedPrompt(p.id)}
                className={`flex items-center gap-2 p-4 rounded-2xl border transition-all text-[0.6rem] font-black uppercase tracking-widest ${
                  selectedPrompt === p.id 
                  ? 'bg-white text-sky-600 border-white shadow-xl' 
                  : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                }`}
              >
                {p.icon} {p.label}
              </button>
            ))}
          </div>

          <div className="flex-1 bg-white/10 rounded-3xl p-8 border border-white/10 min-h-[180px] shadow-inner relative overflow-hidden group">
            <AnimatePresence mode="wait">
              {selectedPrompt ? (
                <motion.p
                  key={selectedPrompt}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-xl font-medium italic text-white leading-relaxed tracking-tight relative z-10"
                >
                  {getAiReply(selectedPrompt)}
                </motion.p>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center relative z-10 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center animate-pulse">
                    <MessageSquareText className="text-white" size={24} />
                  </div>
                  <p className="text-white/40 italic font-bold">Pick an idea above to start our chat...</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </GlassCard>

        <GlassCard className="p-8 space-y-6 flex flex-col h-full border-white/20 bg-sky-600/20 shadow-2xl">
          <div>
            <p className="text-[0.6rem] tracking-widest uppercase text-sky-200 font-bold mb-1">Human Connection</p>
            <h3 className="text-2xl font-black text-white">Talk to a Real Person</h3>
            <p className="text-sm text-white/70 mt-2 italic">Sometimes, talking to a person you trust is the best way to feel safer and supported.</p>
          </div>

          <div className="space-y-4">
            {[
              { t: "Tell a Teacher", d: "Your school is a safe zone. Any teacher can listen and help you find a counsellor." },
              { t: "Speak with Parents", d: "Your family wants to know when you're hurt. Try telling them at a quiet time." },
              { t: "Counsellor Office", d: "Professional support is there to help without judgment." }
            ].map((s, i) => (
              <div key={i} className="bg-white/10 p-5 rounded-2xl border border-white/10 flex gap-4 items-start group hover:bg-white/20 transition-colors">
                <div className="w-8 h-8 rounded-full bg-white text-sky-600 flex items-center justify-center text-xs font-black shadow-lg flex-shrink-0">{i+1}</div>
                <div className="space-y-1">
                  <h4 className="font-black text-white text-sm uppercase tracking-tight">{s.t}</h4>
                  <p className="text-[0.8rem] text-white/70 leading-relaxed">{s.d}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-white/10 border border-white/20 text-[0.6rem] text-sky-100 italic text-center font-black tracking-widest uppercase">
            "Requesting help is a superpower."
          </div>
        </GlassCard>
      </div>

      <div className="flex flex-col items-center justify-center space-y-10 py-16 border-t border-white/20 text-center">
         <div className="space-y-4">
           <h3 className="text-3xl font-black text-white tracking-tighter drop-shadow-lg">Mission Accomplished! 🌈</h3>
           <p className="text-white/60 max-w-lg mx-auto text-lg">"You've taken a beautiful step for your mental health today. The sky is getting brighter."</p>
         </div>
         <div className="flex flex-wrap justify-center gap-6">
            <PrimaryButton onClick={onEnd} className="!px-12 !py-6 text-xl font-black bg-white text-sky-600 hover:bg-sky-100 shadow-2xl border-none">
              Finish Adventure ✨
            </PrimaryButton>
         </div>
      </div>

      <div className="flex justify-center fixed bottom-6 left-0 right-0 z-50 px-6">
        <div className="bg-sky-900/80 p-3 rounded-full border border-white/30 backdrop-blur-3xl flex gap-4 shadow-2xl">
          <GhostButton onClick={onBack} className="!px-8 !py-4 text-sm font-black text-white hover:bg-white/20 border-white/20">Calming Games 🕹️</GhostButton>
          <GhostButton onClick={onHome} className="!px-8 !py-4 text-sm font-black text-white hover:bg-white/20 border-white/20">Home Sanctuary</GhostButton>
        </div>
      </div>
    </div>
  );
};
