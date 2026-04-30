import React, { useState, useRef, useEffect } from 'react';
import { GlassCard, PrimaryButton, GhostButton } from './UI';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, Sparkles, User, Brain, ArrowLeft } from 'lucide-react';
import { speak } from '../lib/speech';
import { getScriptedResponse } from '../lib/therapistCore';

interface Message {
  role: 'user' | 'model';
  text: string;
}

interface TherapistSceneProps {
  category: any;
  result: any;
  voiceEnabled: boolean;
  onBack: () => void;
  onNext: () => void;
  onHome: () => void;
}

export const TherapistScene: React.FC<TherapistSceneProps> = ({ category, result, voiceEnabled, onBack, onNext, onHome }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: `Hello. I am your gentle AI companion. I see you've been feeling some ${category?.label?.toLowerCase() || 'emotions'} lately. How can I support you further today?` }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    // Initial greeting
    if (voiceEnabled && messages.length === 1) {
      speak(messages[0].text, voiceEnabled);
    }
  }, [voiceEnabled]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    // Simulate thinking/typing delay for a more natural feel
    setTimeout(() => {
      const aiText = getScriptedResponse(userMessage);
      setMessages(prev => [...prev, { role: 'model', text: aiText }]);
      setIsTyping(false);
      speak(aiText, voiceEnabled);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full max-w-5xl mx-auto px-6 py-6 gap-6 overflow-hidden">
      <div className="flex justify-between items-center bg-white/5 p-4 rounded-[2rem] border border-white/10 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-sky-500/20 flex items-center justify-center text-sky-400">
            <Brain size={24} />
          </div>
          <div>
            <h2 className="text-xl font-sans font-bold text-white">AI Therapist Room</h2>
            <p className="text-[0.6rem] uppercase tracking-widest text-sky-300 font-bold">Talking helps heal</p>
          </div>
        </div>
        <div className="flex gap-4">
          <GhostButton onClick={onBack} size="sm" className="text-white border-white/20"><ArrowLeft size={16} className="mr-2"/> Back</GhostButton>
          <PrimaryButton onClick={onNext} size="sm" className="bg-gradient-to-r from-sky-400 to-blue-500 border-none shadow-lg">Finish Session ✨</PrimaryButton>
        </div>
      </div>

      <GlassCard className="flex-1 flex flex-col p-0 overflow-hidden border-sky-500/20 shadow-sky-500/10 min-h-0">
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide scroll-smooth"
        >
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-3 max-w-[80%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-10 h-10 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-lg ${
                  m.role === 'user' ? 'bg-sky-600 text-white' : 'bg-white/10 text-sky-300'
                }`}>
                  {m.role === 'user' ? <User size={18} /> : <Sparkles size={18} />}
                </div>
                <div className={`p-5 rounded-[2rem] text-sm leading-relaxed shadow-xl border ${
                  m.role === 'user' 
                  ? 'bg-sky-600/20 border-sky-500/30 text-white rounded-tr-none' 
                  : 'bg-white/5 border-white/10 text-sky-50/90 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
               <div className="flex gap-3 max-w-[80%]">
                <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-sky-400 animate-pulse">
                  <Sparkles size={18} />
                </div>
                <div className="p-5 rounded-[2rem] bg-white/5 border border-white/10 rounded-tl-none flex gap-1">
                  <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1 h-1 rounded-full bg-white" />
                  <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1 h-1 rounded-full bg-white" />
                  <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1 h-1 rounded-full bg-white" />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-black/20 border-t border-white/10 backdrop-blur-3xl flex flex-col items-center gap-6">
          <div className="flex flex-wrap justify-center gap-2 mb-2">
            {[
              { label: "I'm Sad 😢", text: "I feel very sad and unhappy right now." },
              { label: "I'm Angry 😡", text: "I'm feeling really mad and frustrated." },
              { label: "I'm Scared 😨", text: "I'm feeling afraid and worried about something." },
              { label: "I'm Lonely 🏠", text: "I feel alone and like nobody cares." },
              { label: "Bullying Help 🛡️", text: "Common problem: someone is being mean to me." },
              { label: "Can't Sleep 🌙", text: "I'm tired but I can't sleep." },
              { label: "I'm Happy! ✨", text: "I'm actually having a great day!" }
            ].map(chip => (
              <button
                key={chip.label}
                onClick={() => {
                  setInput(chip.text);
                }}
                className="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-white text-xs font-bold hover:bg-white/20 transition-all active:scale-95"
              >
                {chip.label}
              </button>
            ))}
          </div>
          
          <div className="relative flex items-center w-full">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Tell me what's on your mind... (e.g. I'm feeling scared)"
              className="w-full bg-white/5 border border-white/10 rounded-full py-5 pl-8 pr-20 text-white placeholder-white/20 focus:outline-none focus:border-sky-500/50 transition-all font-sans text-xl focus:bg-white/10"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="absolute right-3 p-4 bg-sky-500 hover:bg-sky-400 disabled:opacity-30 rounded-full text-white transition-all shadow-lg hover:scale-105"
            >
              <Send size={24} />
            </button>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};
