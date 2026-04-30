import React, { useState, useEffect, useRef } from 'react';
import { GlassCard, PrimaryButton, GhostButton } from './UI';
import { Category } from '../data/categories';
import { calmActivities, stories, jokes, calmQuiz } from '../data/activities';
import { ArrowRight, Volume2, CheckCircle2, ArrowLeft, Home, Dice5, ChevronRight, Brain, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { speak } from '../lib/speech';

interface ActivitySceneProps {
  activityId: string;
  category: Category | null;
  onBack: () => void;
  onSupport: () => void;
  onHome: () => void;
  onEnd: () => void;
  voiceEnabled: boolean;
}

export const ActivityScene: React.FC<ActivitySceneProps> = ({ 
  activityId, 
  category, 
  onBack, 
  onSupport, 
  onHome,
  onEnd,
  voiceEnabled
}) => {
  const [completed, setCompleted] = useState(false);
  const audioContext = useRef<AudioContext | null>(null);

  const playPopSound = () => {
    if (!audioContext.current) audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    const ctx = audioContext.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(10, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  };

  const playBreatheInSound = () => {
     if (!audioContext.current) audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)();
     const ctx = audioContext.current;
     const osc = ctx.createOscillator();
     const gain = ctx.createGain();
     osc.type = 'triangle';
     osc.frequency.setValueAtTime(100, ctx.currentTime);
     osc.frequency.linearRampToValueAtTime(200, ctx.currentTime + 4);
     gain.gain.setValueAtTime(0.01, ctx.currentTime);
     gain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 4);
     osc.connect(gain);
     gain.connect(ctx.destination);
     osc.start();
     osc.stop(ctx.currentTime + 4);
  };

  let activityData = category?.activities.find(a => a.id === activityId);
  const generalActivity = calmActivities.find(a => a.id === activityId);
  
  if (!activityData && generalActivity) {
    activityData = {
      id: generalActivity.id,
      title: generalActivity.title,
      detail: generalActivity.subtitle,
      illustration: generalActivity.icon,
      type: (generalActivity.theme.replace('activity-', '') as any) || 'sensory'
    };
  }

  const [breathPhase, setBreathPhase] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');
  const [breathCount, setBreathCount] = useState(4);
  const [bubbles, setBubbles] = useState<{ id: number; x: number; y: number; size: number; color: string; pop: boolean; speed: number }[]>([]);
  const [bubbleLevel, setBubbleLevel] = useState(1);
  const [bubblesPopped, setBubblesPopped] = useState(0);
  const [splashes, setSplashes] = useState<{ id: number; x: number; y: number }[]>([]);
  const splashCounter = useRef(0);
  const [rotation, setRotation] = useState(0);
  const [currentJoke, setCurrentJoke] = useState(0);
  const [currentStory, setCurrentStory] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [targetColor, setTargetColor] = useState('#7fe8ff');
  const [colorChoices, setColorChoices] = useState<string[]>([]);
  const [photoCount, setPhotoCount] = useState(0);
  const [currentSubject, setCurrentSubject] = useState<'🐰' | '🦁' | '🦒' | '🐼' | '🦊'>('🐰');

  useEffect(() => {
    if (activityData && voiceEnabled) {
      speak(`${activityData.title}. ${activityData.detail}`, voiceEnabled);
    }
  }, [activityId, activityData, voiceEnabled]);

  useEffect(() => {
    if (activityData?.type !== 'breathing') return;
    if (breathPhase === 'Inhale') playBreatheInSound();
    
    const interval = setInterval(() => {
      setBreathCount(prev => {
        if (prev <= 1) {
          setBreathPhase(current => {
            if (current === 'Inhale') return 'Hold';
            if (current === 'Hold') return 'Exhale';
            return 'Inhale';
          });
          return 4;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [activityData, breathPhase]);

  useEffect(() => {
    if (activityData?.type !== 'sensory' && activityData?.type !== 'colors') return;
    const interval = setInterval(() => {
      setRotation(prev => (prev + 1) % 360);
    }, 30);
    return () => clearInterval(interval);
  }, [activityData]);

  useEffect(() => {
    if (activityData?.type !== 'colors') return;
    const colors = ['#38bdf8', '#0ea5e9', '#0284c7', '#1e40af', '#1e3a8a'];
    const target = colors[Math.floor(Math.random() * colors.length)];
    setTargetColor(target);
    setColorChoices([...colors].sort(() => Math.random() - 0.5));
  }, [activityData]);

  const handleColorPick = (color: string) => {
    if (color === targetColor) {
      playPopSound();
      const colors = ['#38bdf8', '#0ea5e9', '#0284c7', '#1e40af', '#1e3a8a'];
      const nextTarget = colors[Math.floor(Math.random() * colors.length)];
      setTargetColor(nextTarget);
      setColorChoices([...colors].sort(() => Math.random() - 0.5));
    }
  };

  useEffect(() => {
    if (activityId !== 'bubbles') return;
    
    // Bubble Movement Engine
    const movementInterval = setInterval(() => {
      setBubbles(prev => prev.map(b => ({
        ...b,
        y: b.pop ? b.y : b.y + b.speed
      })));
    }, 50);

    // Bubble Spawning Engine
    const spawnInterval = setInterval(() => {
      if (bubblesPopped >= bubbleLevel * 10) return;
      
      setBubbles(prev => {
        const active = prev.filter(b => !b.pop && b.y < 100);
        if (active.length >= 8) return prev;
        
        return [...prev, {
          id: Date.now() + Math.random(),
          x: Math.random() * 80 + 10,
          y: -15,
          size: Math.random() * 40 + 60,
          color: '#38bdf8',
          pop: false,
          speed: 0.4 + (bubbleLevel * 0.15)
        }];
      });
    }, 1200 / (1 + bubbleLevel * 0.2));

    return () => {
      clearInterval(movementInterval);
      clearInterval(spawnInterval);
    };
  }, [activityId, bubbleLevel, bubblesPopped]);

  const popBubble = (id: number) => {
    playPopSound();
    setBubbles(prev => {
      const bubble = prev.find(b => b.id === id);
      if (bubble) {
        const sid = splashCounter.current++;
        setSplashes(s => [...s, { id: sid, x: bubble.x, y: bubble.y }]);
        setTimeout(() => {
          setSplashes(s => s.filter(spl => spl.id !== sid));
        }, 800);
      }
      const next = prev.map(b => b.id === id ? { ...b, pop: true } : b);
      const remaining = next.filter(b => !b.pop);
      if (remaining.length === 0) setTimeout(() => setCompleted(true), 1200);
      return next;
    });
  };

  const takePhoto = () => {
    playPopSound();
    setPhotoCount(p => p + 1);
    const subjects: ('🐰' | '🦁' | '🦒' | '🐼' | '🦊')[] = ['🐰', '🦁', '🦒', '🐼', '🦊'];
    setCurrentSubject(subjects[Math.floor(Math.random() * subjects.length)] as any);
    if (photoCount >= 4) setTimeout(() => setCompleted(true), 1200);
  };

  const handleQuizAnswer = (correct: boolean) => {
    playPopSound();
    if (correct) setQuizScore(s => s + 1);
    if (quizIndex < calmQuiz.length - 1) {
      setQuizIndex(prev => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const renderActivity = () => {
    if (!activityData) return null;
    return (
      <div className="space-y-8 flex flex-col items-center text-center max-w-5xl px-6 w-full">
        <motion.div 
           animate={{ 
             rotate: (activityData.type === 'sensory' || activityData.type === 'colors') ? rotation : 0,
             scale: activityData.type === 'breathing' ? [1, 1.2, 1] : 1
           }}
           transition={{ duration: activityData.type === 'breathing' ? 4 : 4, repeat: Infinity, ease: 'easeInOut' }}
           className="w-48 h-48 text-[10rem] flex flex-col items-center justify-center drop-shadow-2xl relative"
        >
          <div className="absolute -top-10 -right-10 text-4xl animate-bounce">✨</div>
          {activityData.illustration}
          <div className="text-sm font-black text-sky-200 mt-4 animate-pulse">Your Friend is here!</div>
        </motion.div>
        
        <div className="space-y-6 w-full">
          <h2 className="text-5xl font-sans font-black text-white tracking-tighter drop-shadow-xl">{activityData.title}</h2>
          
          <div className="bg-sky-600/30 border-2 border-white/30 rounded-[3rem] p-10 backdrop-blur-3xl shadow-xl relative overflow-hidden group min-h-[300px] flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-transparent opacity-100" />
            
            <AnimatePresence mode="wait">
              {activityData.type === 'breathing' && (
                <motion.div key="breathing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-8 relative z-10 w-full">
                  <div className="relative w-72 h-72 flex items-center justify-center">
                    <motion.div animate={{ scale: breathPhase === 'Inhale' ? 1.6 : (breathPhase === 'Exhale' ? 0.9 : 1.6), backgroundColor: breathPhase === 'Inhale' ? 'rgba(56, 189, 248, 0.4)' : 'rgba(20, 184, 166, 0.4)' }} transition={{ duration: 4, ease: "easeInOut" }} className="absolute inset-0 rounded-full border-4 border-white/40 blur-xl" />
                    <div className="text-center z-10 space-y-4">
                      <motion.div animate={{ y: breathPhase === 'Inhale' ? -20 : 0 }} className="text-8x text-[8rem]">🧘‍♂️</motion.div>
                      <span className="text-2xl font-black uppercase tracking-[0.4em] text-white block mb-2 drop-shadow-lg">{breathPhase}</span>
                      <span className="text-[6rem] font-mono font-bold text-white drop-shadow-2xl">{breathCount}</span>
                    </div>
                  </div>
                  <p className="text-white font-black italic text-xl">"Follow the mentor's light..."</p>
                </motion.div>
              )}

              {activityData.type === 'colors' && (
                <motion.div key="colors" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8 relative z-10 w-full">
                  <p className="text-lg font-black uppercase tracking-[0.3em] text-white drop-shadow-md">Match the Center Color:</p>
                  <div className="w-40 h-40 rounded-full border-4 border-white/50 shadow-2xl transition-all duration-500 animate-pulse mx-auto" style={{ backgroundColor: targetColor }} />
                  <div className="flex justify-center gap-4 mt-8">
                     {colorChoices.map((c, i) => (
                       <motion.button key={i} whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }} onClick={() => handleColorPick(c)} className="w-14 h-14 rounded-2xl border-2 border-white/30 shadow-xl cursor-pointer" style={{ backgroundColor: c }} />
                     ))}
                  </div>
                </motion.div>
              )}

              {activityData.id === 'bubbles' && (
                <motion.div key="bubbles" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative w-full h-[450px] bg-sky-900/40 rounded-[2rem] overflow-hidden border-2 border-white/20 relative z-10 flex flex-col items-center">
                  <div className="absolute top-4 left-6 z-20 flex gap-4 items-center">
                    <span className="bg-white/20 px-4 py-1 rounded-full text-white font-black text-sm border border-white/30">Level {bubbleLevel}</span>
                    <span className="bg-white text-sky-600 px-4 py-1 rounded-full font-black text-sm">{bubblesPopped} / {bubbleLevel * 5} Popped</span>
                  </div>
                  
                  <AnimatePresence>
                    {bubbles.map(b => !b.pop && b.y < 110 && (
                      <motion.button 
                        key={b.id} 
                        initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 3, opacity: 0 }} 
                        onClick={() => {
                           playPopSound();
                           setBubblesPopped(p => {
                             const newVal = p + 1;
                             if (newVal >= bubbleLevel * 5 && bubbleLevel < 10) {
                               setBubbleLevel(bl => bl + 1);
                             } else if (newVal >= 50) {
                               setTimeout(() => setCompleted(true), 1000);
                             }
                             return newVal;
                           });
                           setBubbles(bs => bs.map(bub => bub.id === b.id ? { ...bub, pop: true } : bub));
                        }} 
                        className="absolute cursor-pointer flex items-center justify-center hover:brightness-150 transition-all drop-shadow-lg" 
                        style={{ left: `${b.x}%`, top: `${b.y}%`, width: b.size, height: b.size, borderRadius: '50%', background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8) 0%, rgba(56, 189, 248, 0.4) 60%, rgba(2, 132, 199, 0.6) 100%)', border: '2px solid rgba(255,255,255,0.9)' }}
                      >
                        💧
                      </motion.button>
                    ))}
                  </AnimatePresence>
                  
                  {bubbleLevel >= 10 && bubblesPopped >= 50 && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute inset-0 flex items-center justify-center bg-sky-500/40 backdrop-blur-md z-30">
                       <div className="text-center">
                         <h3 className="text-5xl font-black text-white">MASTER POPPER! 🏆</h3>
                         <p className="text-white font-bold mt-2">All levels completed!</p>
                       </div>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {activityData.id === 'jokes' && (
                <motion.div key="jokes" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="space-y-8 relative z-10 w-full px-8">
                  <div className="text-[8rem] mb-4">🤡</div>
                  <p className="text-4xl text-white font-sans font-black italic leading-tight drop-shadow-xl">"{jokes[currentJoke]}"</p>
                  <div className="flex justify-center gap-6">
                    <PrimaryButton onClick={() => speak(jokes[currentJoke], voiceEnabled)} className="bg-sky-400 p-6 rounded-full shadow-lg">
                       <Volume2 size={32} />
                    </PrimaryButton>
                    <PrimaryButton onClick={() => setCurrentJoke(prev => (prev + 1) % jokes.length)} className="flex items-center gap-4 bg-gradient-to-r from-blue-400 to-indigo-600 px-10 py-5 text-xl font-black shadow-2xl group">
                      <Dice5 size={28} className="group-hover:rotate-180 transition-transform duration-700" /> New Magic Joke ✨
                    </PrimaryButton>
                  </div>
                </motion.div>
              )}

              {activityData.id === 'story' && (
                <motion.div key="story" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6 relative z-10 text-left w-full max-h-[450px] overflow-y-auto px-6 scrollbar-hide">
                  <div className="flex justify-between items-center mb-8 border-b border-white/20 pb-4">
                    <h4 className="text-4xl font-black text-white underline decoration-sky-300">📖 {stories[currentStory].title}</h4>
                    <button onClick={() => speak(stories[currentStory].text, voiceEnabled)} className="bg-white/20 p-4 rounded-full hover:bg-white/30 text-white shadow-xl">
                       <Volume2 size={24} />
                    </button>
                  </div>
                  <p className="text-2xl text-white leading-relaxed font-medium italic">"{stories[currentStory].text}"</p>
                  <div className="flex justify-between items-center pt-8 border-t border-white/20 mt-8">
                    <span className="text-[0.6rem] text-sky-200 uppercase tracking-widest font-black font-mono">CH {currentStory + 1} / {stories.length}</span>
                    <PrimaryButton onClick={() => setCurrentStory(prev => (prev + 1) % stories.length)} className="px-8 py-4 text-lg bg-sky-500 font-black">
                      Next Page <ChevronRight size={24} />
                    </PrimaryButton>
                  </div>
                </motion.div>
              )}

              {activityId === 'sensory' && (
                <motion.div key="photos" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8 relative z-10 w-full">
                    <div className="flex flex-col items-center gap-6">
                        <div className="text-[10rem] drop-shadow-2xl">{currentSubject}</div>
                        <p className="text-xl font-black text-white italic">"Click a photo of your animal friend!"</p>
                        <PrimaryButton onClick={takePhoto} className="px-12 py-6 text-2xl font-black bg-sky-400 group">
                            <Camera size={32} className="mr-3 group-hover:scale-125 transition-transform" /> CLICK! 📸
                        </PrimaryButton>
                        <div className="flex gap-4">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <div key={i} className={`w-4 h-4 rounded-full border-2 border-white/40 ${i < photoCount ? 'bg-white shadow-[0_0_10px_white]' : 'bg-transparent'}`} />
                            ))}
                        </div>
                    </div>
                </motion.div>
              )}

              {/* Default Fallback */}
              {!['breathing', 'colors', 'jokes', 'story', 'bubbles'].includes(activityData.id) && activityId !== 'sensory' && (
                <motion.div key="default" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 relative z-10 px-8">
                  <p className="text-3xl text-white leading-relaxed font-sans font-black italic drop-shadow-xl">"{activityData.detail}"</p>
                  <PrimaryButton onClick={() => setCompleted(true)} className="px-10 py-5 text-xl font-black">Ready to go ✨</PrimaryButton>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex flex-col items-center gap-10 py-10 border-t border-white/20 w-full max-w-4xl mx-auto">
             <div className="flex flex-wrap justify-center gap-6">
                <PrimaryButton onClick={onBack} className="px-12 py-6 text-xl font-black bg-gradient-to-r from-sky-400 to-blue-600 border-none">
                   Back to Games 🕹️
                </PrimaryButton>
                <PrimaryButton onClick={onSupport} className="px-12 py-6 text-xl font-black bg-white text-sky-600 border-none transition-transform hover:scale-105">
                   AI Therapist Room 🤖
                </PrimaryButton>
                <PrimaryButton onClick={onEnd} className="px-12 py-6 text-xl font-black bg-red-500 text-white border-none shadow-xl hover:bg-red-400">
                   End Session ✨
                </PrimaryButton>
             </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-[1600px] mx-auto px-8 lg:px-16 h-full py-6 flex flex-col gap-6 overflow-y-auto scrollbar-hide pb-32">
      <GlassCard className="flex-1 flex flex-col items-center justify-center min-h-[500px] py-12 bg-sky-600/20 backdrop-blur-2xl border-white/30 shadow-2xl">
        <AnimatePresence mode="wait">
          {!completed ? (
            <motion.div key="game" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="w-full flex justify-center">{renderActivity()}</motion.div>
          ) : (
            <motion.div key="success" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-10">
              <div className="w-32 h-32 bg-sky-400/30 rounded-full flex items-center justify-center mx-auto border-4 border-sky-300 shadow-[0_0_40px_rgba(56,189,248,0.4)] animate-bounce">
                <CheckCircle2 size={64} className="text-white" />
              </div>
              <div className="space-y-4">
                <h2 className="text-7xl font-sans font-black text-white tracking-tighter">You Did It! 🥳</h2>
                <p className="text-2xl text-white max-w-xl mx-auto italic font-black drop-shadow-md">"Super effort! You're shining like a star!"</p>
              </div>
              <div className="flex flex-col gap-8 items-center">
                <div className="flex flex-wrap justify-center gap-6">
                  <PrimaryButton onClick={onBack} className="px-16 py-8 text-2xl font-black bg-gradient-to-r from-sky-300 to-blue-500 shadow-xl border-none hover:scale-105 active:scale-95 transition-all">
                    Keep Playing 🕹️
                  </PrimaryButton>
                  <PrimaryButton onClick={onEnd} className="px-16 py-8 text-2xl font-black bg-white text-sky-600 shadow-2xl border-none hover:scale-105 active:scale-95 transition-all">
                    End Session ✨
                  </PrimaryButton>
                </div>
                <GhostButton onClick={onSupport} className="text-white font-black bg-white/10 hover:bg-white/20 transition-all text-lg border-white/30 px-10 py-4 rounded-full mt-4">
                  <Brain size={24} className="mr-3" /> Visit AI Therapist
                </GhostButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </div>
  );
};
