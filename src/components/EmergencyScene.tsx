import React from 'react';
import { GlassCard, PrimaryButton, GhostButton } from './UI';
import { motion } from 'motion/react';
import { ShieldAlert, Phone, Heart, Users, ArrowLeft, ExternalLink } from 'lucide-react';

interface EmergencySceneProps {
  onBack: () => void;
  onHome: () => void;
}

export const EmergencyScene: React.FC<EmergencySceneProps> = ({ onBack, onHome }) => {
  const resources = [
    { 
      title: "Childline India", 
      desc: "24/7 Free National Helpline for children in need of care & protection.", 
      contact: "1098", 
      icon: <Phone className="text-pink-400" />,
      tag: "Call Now"
    },
    { 
      title: "AASRA Helpline", 
      desc: "24/7 Mental health support and suicide prevention helpline.", 
      contact: "+91-9820466726", 
      icon: <Heart className="text-red-400" />,
      tag: "Call Now"
    },
    { 
      title: "Kiran SAMVEDNA", 
      desc: "Government psychological support for children during stress.", 
      contact: "1800-599-0019", 
      icon: <ShieldAlert className="text-indigo-400" />,
      tag: "Call Now"
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 h-full py-10 flex flex-col gap-10 overflow-y-auto scrollbar-hide pb-40">
      <div className="text-center space-y-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-widest"
        >
          <ShieldAlert size={14} /> Immediate Assistance
        </motion.div>
        <h1 className="text-5xl font-sans font-light tracking-tight text-white">You are <span className="font-bold underline decoration-red-500/50">not alone.</span></h1>
        <p className="text-teal-100/60 max-w-2xl mx-auto leading-relaxed">
          If you feel unsafe or need someone professional to talk to right now, please reach out to these trusted organizations. They are here for you, 24/7.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {resources.map((r, i) => (
          <motion.div
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <GlassCard className="h-full flex flex-col p-8 border-red-500/10 hover:border-red-500/30 transition-all hover:bg-white/10 group cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/5 group-hover:scale-110 transition-all">
                {r.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{r.title}</h3>
              <p className="text-sm text-teal-100/40 mb-6 flex-1 italic">{r.desc}</p>
              <div className="pt-4 border-t border-white/5">
                <p className="text-[0.65rem] uppercase tracking-widest text-teal-300 font-bold mb-1 opacity-50">{r.tag}</p>
                <p className="text-2xl font-mono font-bold text-white tracking-widest">{r.contact}</p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard className="p-8 border-teal-500/20 bg-teal-500/5">
          <div className="flex gap-6 items-start">
             <div className="w-12 h-12 rounded-2xl bg-teal-500/20 flex items-center justify-center text-teal-400">
               <Users size={24} />
             </div>
             <div className="space-y-4 flex-1">
               <h3 className="text-xl font-bold text-white">Trust a Grown-up</h3>
               <p className="text-sm text-teal-100/60 leading-relaxed">
                 Sometimes the best help is closest to home. Try talking to a teacher, a parent, or an older cousin. They care about you more than you know.
               </p>
               <PrimaryButton className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-teal-400 to-blue-500" onClick={onHome}>
                 I'm ready to find a trusted adult
               </PrimaryButton>
             </div>
          </div>
        </GlassCard>

        <GlassCard className="p-8 flex flex-col justify-between h-full bg-white/5 border-white/10">
          <div className="space-y-4">
             <h3 className="text-xl font-bold text-white">Self-Care First</h3>
             <p className="text-sm text-teal-100/60 leading-relaxed italic">
               "Your courage to ask for help is a sign of great strength, not weakness."
             </p>
          </div>
          <div className="flex gap-4 mt-8">
            <GhostButton onClick={onBack} className="flex-1 flex gap-2 items-center justify-center border-teal-500/20 text-teal-300">
              <ArrowLeft size={18} /> Back
            </GhostButton>
            <GhostButton onClick={onHome} className="flex-1 flex gap-2 items-center justify-center">
              Back to Home
            </GhostButton>
          </div>
        </GlassCard>
      </div>

      <p className="text-center text-[0.6rem] uppercase tracking-[0.3em] text-red-500 font-bold opacity-30 mt-10">
        Calm Corner is for support, not a medical emergency service.
      </p>
    </div>
  );
};
