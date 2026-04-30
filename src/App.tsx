import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Background } from './components/Background';
import { PrimaryButton, GhostButton, GlassCard } from './components/UI';
import { categories, Category, Question, Option } from './data/categories';
import { calmActivities } from './data/activities';
import { speak, unlockSpeech } from './lib/speech';
import { loadHistory, saveHistory, loadPreferences, savePreferences } from './lib/storage';
import { 
  Volume2, 
  VolumeX, 
  Home, 
  ArrowLeft, 
  ArrowRight, 
  Star,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { ReviewScene } from './components/ReviewScene';
import { ResultScene } from './components/ResultScene';
import { CalmScene } from './components/CalmScene';
import { ActivityScene } from './components/ActivityScene';
import { SupportScene } from './components/SupportScene';
import { EndScene } from './components/EndScene';
import { TherapistScene } from './components/TherapistScene';
import { EmergencyScene } from './components/EmergencyScene';

type Scene = 'welcome' | 'paths' | 'question' | 'review' | 'result' | 'calm' | 'activity' | 'support' | 'therapist' | 'emergency' | 'end';

// Externalized Scene Components to prevent re-mounting flash
const WelcomeScene = ({ onStart, onSkip }: { onStart: () => void, onSkip: () => void }) => (
  <div className="flex flex-col lg:flex-row gap-10 items-center max-w-[1700px] mx-auto px-8 lg:px-16 h-full py-6 overflow-y-auto overflow-x-hidden scrollbar-hide">
    <div className="flex-1 space-y-8">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="space-y-4"
      >
        <p className="text-[0.6rem] tracking-[0.4em] uppercase text-sky-100 font-black bg-sky-500/40 border border-white/30 px-6 py-2 rounded-full inline-block shadow-lg backdrop-blur-xl">Bright mind, Calm heart</p>
        <h1 className="text-6xl lg:text-8xl font-sans font-black tracking-tighter text-white leading-[0.9] drop-shadow-xl">
          Your safe <span className="text-sky-200 italic">sky blue</span> sanctuary.
        </h1>
      </motion.div>
      <p className="text-xl text-white/90 leading-relaxed max-w-xl font-sans font-medium drop-shadow-md">
        "Find your peace, play colorful games, and breathe easy. We are here together."
      </p>
      <div className="flex flex-wrap gap-6 pt-4">
        <PrimaryButton 
          onClick={onStart}
          className="px-12 py-8 text-xl font-black bg-gradient-to-r from-sky-400 to-blue-600 border-none scale-100 hover:scale-105 active:scale-95 transition-all"
        >
           Journey Starts Here 🚀
        </PrimaryButton>
        <GhostButton onClick={onSkip} className="px-10 py-8 text-lg font-black border-white/30 bg-white/10 hover:bg-white/20 transition-all text-white">
          Calming Games 🕹️
        </GhostButton>
      </div>
      <div className="flex gap-3 pt-6 overflow-x-auto scrollbar-hide">
        {['Mood Paths', 'Play Zone', 'Breath Hub', 'Photo Fun'].map((c, i) => (
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            key={c} 
            className="px-6 py-3 rounded-2xl border border-white/30 bg-white/10 text-[0.6rem] font-black uppercase tracking-[0.2em] text-white shadow-md backdrop-blur-md"
          >
            {c}
          </motion.span>
        ))}
      </div>
    </div>

    <div className="hidden lg:flex flex-1 justify-center relative min-h-[400px]">
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="w-72 h-72 rounded-full bg-gradient-to-br from-sky-300 via-sky-500 to-blue-600 shadow-2xl z-10 flex flex-col items-center justify-center relative border-4 border-white/30"
      >
        <div className="flex gap-8 mb-6">
          <motion.div animate={{ scaleY: [1, 0.1, 1] }} transition={{ repeat: Infinity, duration: 3 }} className="w-5 h-8 bg-black/80 rounded-full" />
          <motion.div animate={{ scaleY: [1, 0.1, 1] }} transition={{ repeat: Infinity, duration: 3 }} className="w-5 h-8 bg-black/80 rounded-full" />
        </div>
        <div className="w-12 h-3 bg-black/60 rounded-full" />
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-5 py-2 bg-white rounded-full text-xs font-black border-2 border-sky-400 text-sky-600 shadow-xl">Hello! 👋</div>
      </motion.div>
      
      <div className="absolute top-[10%] left-[-5%] px-6 py-3 bg-sky-100 text-sky-700 font-black rounded-2xl shadow-lg border-2 border-sky-300 animate-drift">Breathe 🍃</div>
      <div className="absolute top-[30%] right-[-5%] px-6 py-3 bg-blue-100 text-blue-700 font-black rounded-2xl shadow-lg border-2 border-blue-300 animate-drift" style={{ animationDelay: '1.5s' }}>Play 🕹️</div>
      <div className="absolute bottom-[20%] left-[0%] px-6 py-3 bg-sky-500 text-white font-black rounded-2xl shadow-lg border-2 border-white/40 animate-drift" style={{ animationDelay: '3s' }}>Smile 😊</div>
    </div>
  </div>
);

const PathScene = ({ onSelectCategory, onHome }: { onSelectCategory: (key: string) => void, onHome: () => void }) => (
  <div className="space-y-10 max-w-[1700px] mx-auto px-10 h-full py-6 overflow-y-auto pb-32 scrollbar-hide">
    <div className="text-center space-y-6 max-w-4xl mx-auto">
      <div className="inline-block px-6 py-2 rounded-full bg-white/20 border border-white/40 text-white text-[0.6rem] font-black uppercase tracking-[0.3em] backdrop-blur-md">Your Path</div>
      <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter text-white leading-none">Pick a <span className="text-sky-200 italic">Mood Path</span>.</h2>
      <p className="text-white/80 text-xl font-medium">Click on how you feel right now to start your discovery.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {Object.values(categories).map((cat, i) => (
        <motion.div 
          key={cat.key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          whileHover={{ y: -10 }}
        >
          <GlassCard 
            onClick={() => onSelectCategory(cat.key)}
            className="flex flex-col min-h-[280px] group cursor-pointer border-white/30 hover:border-white/60 hover:bg-white/20 transition-all p-8 bg-sky-400/20"
          >
            <div className="flex justify-between items-start">
              <div className="text-6xl group-hover:scale-110 transition-transform pointer-events-none drop-shadow-lg">{cat.icon}</div>
              <span className="text-[0.6rem] uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full text-white font-black">{cat.shortLabel}</span>
            </div>
            <div className="mt-8 flex-1">
              <h3 className="text-2xl font-black text-white group-hover:translate-x-1 transition-transform">{cat.label}</h3>
              <p className="text-sm text-white/70 italic line-clamp-2 mt-2">"{cat.subtitle}"</p>
            </div>
            <div className="pt-4 flex items-center justify-between border-t border-white/20 mt-4">
              <p className="text-[0.6rem] text-white font-black uppercase tracking-widest">{cat.lead}</p>
              <ChevronRight className="text-white" size={20} />
            </div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  </div>
);

const QuestionScene = ({ 
  currentCategory, 
  currentQuestion, 
  questionIndex, 
  voiceEnabled, 
  onAnswer, 
  onPrevious, 
  onHome 
}: { 
  currentCategory: Category | null, 
  currentQuestion: Question | null, 
  questionIndex: number, 
  voiceEnabled: boolean,
  onAnswer: (i: number, opt: Option) => void,
  onPrevious: () => void,
  onHome: () => void
}) => (
  <div className="max-w-[1600px] mx-auto px-8 lg:px-16 h-full py-6 flex flex-col gap-10 overflow-y-auto scrollbar-hide pb-32">
    <AnimatePresence mode="wait">
      <motion.div 
        key={questionIndex}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-8"
      >
        <GlassCard className="space-y-8 p-10 border-white/30 bg-sky-600/20 backdrop-blur-3xl shadow-2xl">
          <div className="flex justify-between items-center bg-white/10 p-4 rounded-3xl border border-white/20">
            <span className="bg-sky-500 border border-white/40 px-5 py-2 rounded-full text-[0.6rem] font-black uppercase tracking-widest text-white">{currentCategory?.label}</span>
            <div className="flex items-center gap-6">
              <span className="text-[0.6rem] text-white/60 font-black uppercase tracking-widest">Question {questionIndex + 1} / 5</span>
              <button 
                onClick={() => speak(`${currentQuestion?.prompt}. ${currentQuestion?.helper}`, voiceEnabled)}
                className="flex items-center gap-3 px-6 py-2 bg-sky-400 hover:bg-sky-300 rounded-full text-[0.6rem] font-black uppercase tracking-widest text-white transition-all shadow-md active:scale-95"
              >
                <Volume2 size={18} /> Listen
              </button>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden border border-white/20 shadow-inner">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${((questionIndex + 1) / 5) * 100}%` }}
                className="h-full rounded-full bg-white shadow-[0_0_15px_white]"
              />
            </div>
            <p className="text-right text-[0.6rem] font-black uppercase text-sky-200">{Math.round(((questionIndex + 1) / 5) * 100)}% Complete</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter text-white drop-shadow-xl">{currentQuestion?.prompt}</h2>
            <p className="text-2xl text-white/90 font-sans font-medium italic">"{currentQuestion?.helper}"</p>
          </div>
        </GlassCard>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {currentQuestion?.options.map((opt, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard 
                onClick={() => onAnswer(i, opt)}
                className="group cursor-pointer min-h-[180px] flex flex-col justify-between hover:bg-white/30 border-white/30 hover:border-white transition-all p-10 bg-sky-400/20"
              >
                <div className="text-6xl group-hover:scale-110 transition-transform pointer-events-none mb-4 drop-shadow-lg">{opt.icon}</div>
                <div>
                  <p className="text-2xl font-black text-white drop-shadow-md">{opt.title}</p>
                  <p className="text-[0.65rem] uppercase tracking-widest text-sky-100 font-bold mt-1 opacity-80">{opt.detail}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
    
    <div className="flex justify-center gap-6">
       <PrimaryButton 
        onClick={onPrevious} 
        disabled={questionIndex === 0}
        className="bg-white/20 hover:bg-white/30 border-white/40 text-white gap-3 px-8 text-sm font-black disabled:opacity-30"
       >
         <ArrowLeft size={18} /> Back
       </PrimaryButton>
       <GhostButton onClick={onHome} className="px-8 border-white/20 text-white/60 font-black">Exit</GhostButton>
    </div>
  </div>
);

export default function App() {
  const [scene, setScene] = useState<Scene>('welcome');
  const [direction, setDirection] = useState(1);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [language] = useState('en');
  const [categoryKey, setCategoryKey] = useState<string | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<any[]>([]);
  const [result, setResult] = useState<any>(null);
  const [activityKey, setActivityKey] = useState<string | null>(null);
  const [history, setHistory] = useState(loadHistory());
  const [stars, setStars] = useState(history.length);
  const [calmMode, setCalmMode] = useState<'recommended' | 'general'>('recommended');

  const currentCategory = categoryKey ? categories[categoryKey] : null;
  const currentQuestion = currentCategory ? currentCategory.questions[questionIndex] : null;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Basic accessibility for TV/Projector screens
      if (e.key === 'ArrowLeft') {
        if (scene === 'question') setQuestionIndex(prev => Math.max(0, prev - 1));
      }
      if (e.key === 'ArrowRight') {
        if (scene === 'question' && answers[questionIndex]) setQuestionIndex(prev => prev + 1);
      }
      if (e.key === 'Escape') handleGoHome();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [scene, questionIndex, answers]);

  // Automatic Speech Logic
  useEffect(() => {
    if (!voiceEnabled) return;

    let textToSpeak = "";
    switch (scene) {
      case 'welcome':
        textToSpeak = "Welcome to Calm Corner. A safe place to breathe, play, and feel better. Let's start your journey.";
        break;
      case 'paths':
        textToSpeak = "Step one. Choose the path that feels closest to you right now.";
        break;
      case 'question':
        if (currentQuestion) {
          textToSpeak = `Question ${questionIndex + 1}. ${currentQuestion.prompt}. ${currentQuestion.helper}`;
        }
        break;
      case 'result':
        if (result) {
          textToSpeak = `Here is your summary. Your ${result.category} assessment is ${result.severity}. ${result.summary}`;
        }
        break;
      case 'calm':
        textToSpeak = "Take a moment for yourself. Choose a calming activity below.";
        break;
      case 'therapist':
        textToSpeak = "Welcome to the AI Support Room. Speak your mind, I am here to listen.";
        break;
      case 'emergency':
        textToSpeak = "If you feel unsafe, please reach out to these trusted organizations immediately.";
        break;
      case 'end':
        textToSpeak = "Great work today! You've successfully completed your Calm Corner journey. You're taking a great step towards feeling better.";
        break;
    }

    if (textToSpeak) {
      const timer = setTimeout(() => speak(textToSpeak, voiceEnabled), 800);
      return () => clearTimeout(timer);
    }
  }, [scene, questionIndex, result, voiceEnabled, currentQuestion]);

  const changeScene = (newScene: Scene, dir: number = 1) => {
    setDirection(dir);
    setScene(newScene);
  };

  const handleGoHome = () => {
    resetSession();
    changeScene('welcome', -1);
  };

  const resetSession = () => {
    setCategoryKey(null);
    setQuestionIndex(0);
    setAnswers([]);
    setResult(null);
    setActivityKey(null);
  };

  const selectCategory = (key: string) => {
    setCategoryKey(key);
    setQuestionIndex(0);
    setAnswers([]);
    changeScene('question', 1);
  };

  const handleAnswer = (index: number, option: any) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = {
      questionIndex,
      dimension: currentQuestion?.dimension,
      prompt: currentQuestion?.prompt,
      score: index,
      title: option.title,
      detail: option.detail
    };
    setAnswers(newAnswers);

    if (questionIndex < (currentCategory?.questions.length || 0) - 1) {
      setTimeout(() => setQuestionIndex(prev => prev + 1), 300);
    } else {
      setTimeout(() => changeScene('review', 1), 300);
    }
  };

  const calculateResult = () => {
    if (!currentCategory) return;
    const score = answers.reduce((acc, curr) => acc + (curr?.score || 0), 0);
    const severityKey = score <= 7 ? "low" : score <= 14 ? "mild" : score <= 22 ? "moderate" : "severe";
    
    const dimensions: Record<string, number> = {};
    answers.forEach(a => {
      if (a) dimensions[a.dimension] = (dimensions[a.dimension] || 0) + a.score;
    });
    const topDimensions = Object.entries(dimensions)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([name]) => name);

    const res = {
      score,
      severityKey,
      severity: severityKey.toUpperCase(),
      issue: topDimensions.join(" and "),
      summary: currentCategory.summary[severityKey],
      steps: currentCategory.steps[severityKey],
      recommended: currentCategory.recommendations[severityKey],
      category: currentCategory.label,
      accent: currentCategory.accent,
      headline: `${currentCategory.label} check-in summary`,
      levelLabel: currentCategory.levelLabel
    };
    setResult(res);
    changeScene('result', 1);
  };

  const handleEndSession = () => {
    const entry = {
      category: currentCategory?.label || 'Unknown',
      icon: currentCategory?.icon || '🌈',
      level: result?.severity || 'Complete',
      score: result?.score || 0,
      activity: calmActivities.find(a => a.id === activityKey)?.title || 'Played',
      endedAt: Date.now()
    };
    saveHistory(entry);
    const newHistory = loadHistory();
    setHistory(newHistory);
    setStars(newHistory.length);
    changeScene('end', 1);
  };

  return (
    <div className="app-shell relative min-h-screen text-white select-none">
      <Background tone={['activity-breathing', 'activity-quiz', 'activity-jokes', 'activity-story', 'activity-bubbles', 'activity-colors'].includes(scene) || scene === 'activity' ? `activity-${activityKey}` : scene} />

      <header className="absolute top-0 left-0 right-0 z-[60] p-6 flex justify-between items-start pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
          <div className="w-12 h-12 bg-white/10 border border-sky-400/40 rounded-2xl flex items-center justify-center text-sky-300 font-bold shadow-[0_0_20px_rgba(56,189,248,0.4)] backdrop-blur-xl animate-pulse">CC</div>
          <div>
            <p className="text-[0.6rem] uppercase tracking-[0.2em] text-sky-200 font-bold leading-none mb-1 shadow-sm">Emotional Wellness</p>
            <h1 className="text-xl font-sans font-bold text-white tracking-tight drop-shadow-md">Calm Corner</h1>
          </div>
        </div>

        <div className="flex items-center gap-3 pointer-events-auto">
          <div className="px-5 py-2.5 rounded-full border border-sky-400/30 bg-sky-500/10 backdrop-blur-xl text-sm flex items-center gap-2 text-white shadow-lg hover:bg-sky-500/20 transition-all cursor-default">
            <Star size={16} className="text-yellow-400 fill-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]" />
            <span className="font-bold tracking-tight">Stars: {stars}</span>
          </div>
          <button 
            onClick={() => changeScene('emergency', 1)}
            className="flex items-center gap-2 px-5 py-2.5 bg-red-500/20 hover:bg-red-500/40 border border-red-500/40 rounded-full text-red-400 text-[0.65rem] font-bold uppercase tracking-widest transition-all backdrop-blur-xl shadow-lg hover:scale-105"
          >
            <ShieldAlert size={16} /> SOS
          </button>
          <button 
            onClick={() => {
              setVoiceEnabled(!voiceEnabled);
              savePreferences({ voiceEnabled: !voiceEnabled, language });
            }}
            className={`w-12 h-12 rounded-full border transition-all flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 ${voiceEnabled ? 'bg-sky-500 border-sky-400 text-white shadow-sky-500/30' : 'bg-white/5 border-white/10 text-white hover:bg-white/10'}`}
          >
            {voiceEnabled ? <Volume2 size={24} /> : <VolumeX size={24} />}
          </button>
          <GhostButton onClick={handleGoHome} className="!w-12 !h-12 !p-0 !rounded-full flex items-center justify-center bg-white/5 border-white/10 shadow-lg hover:scale-110"><Home size={20} /></GhostButton>
        </div>
      </header>

      <main className="h-screen pt-24 overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.section
            key={scene}
            custom={direction}
            initial={{ x: direction * 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction * -50, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="h-full scrollbar-hide"
          >
            {scene === 'welcome' && (
              <WelcomeScene 
                onStart={() => { unlockSpeech(); changeScene('paths', 1); }} 
                onSkip={() => { 
                  unlockSpeech(); 
                  setCalmMode('general'); 
                  changeScene('calm', 1); 
                }} 
              />
            )}
            {scene === 'paths' && <PathScene onSelectCategory={selectCategory} onHome={handleGoHome} />}
            {scene === 'question' && <QuestionScene 
              currentCategory={currentCategory}
              currentQuestion={currentQuestion}
              questionIndex={questionIndex}
              voiceEnabled={voiceEnabled}
              onAnswer={handleAnswer}
              onPrevious={() => setQuestionIndex(prev => Math.max(0, prev - 1))}
              onHome={handleGoHome}
            />}
            {scene === 'review' && <ReviewScene 
              answers={answers} 
              onEdit={(i) => { setQuestionIndex(i); changeScene('question', -1); }} 
              onResult={calculateResult} 
              onHome={handleGoHome} 
            />}
            {scene === 'result' && <ResultScene 
              result={result} 
              onCalm={() => { setCalmMode('general'); changeScene('calm', 1); }} 
              onActivities={() => { setCalmMode('recommended'); changeScene('calm', 1); }} 
              onTherapist={() => changeScene('therapist', 1)}
              onReview={() => changeScene('review', -1)} 
              onEnd={handleEndSession}
              onHome={handleGoHome} 
            />}
            {scene === 'calm' && <CalmScene 
              recommended={result?.recommended} 
              category={currentCategory}
              mode={calmMode}
              onSelect={(id) => { setActivityKey(id); changeScene('activity', 1); }} 
              onActivityHub={() => { setCalmMode('recommended'); changeScene('calm', 1); }}
              onTherapist={() => changeScene('therapist', 1)}
              onBack={() => changeScene(result ? 'result' : 'paths', -1)} 
              onHome={handleGoHome} 
              onEnd={handleEndSession}
            />}
            {scene === 'activity' && activityKey && <ActivityScene 
              activityId={activityKey} 
              category={currentCategory}
              voiceEnabled={voiceEnabled}
              onBack={() => changeScene('calm', -1)} 
              onSupport={() => changeScene('support', 1)} 
              onEnd={handleEndSession}
              onHome={handleGoHome} 
            />}
            {scene === 'support' && <SupportScene 
              category={currentCategory} 
              result={result} 
              onEnd={handleEndSession} 
              onBack={() => changeScene('calm', -1)} 
              onHome={handleGoHome} 
            />}
            {scene === 'therapist' && <TherapistScene 
              category={currentCategory}
              result={result}
              voiceEnabled={voiceEnabled}
              onBack={() => changeScene('support', -1)}
              onNext={handleEndSession}
              onHome={handleGoHome}
            />}
            {scene === 'emergency' && <EmergencyScene 
              onBack={() => changeScene('welcome', -1)}
              onHome={handleGoHome}
            />}
            {scene === 'end' && <EndScene 
              category={currentCategory} 
              result={result} 
              activityLabel={calmActivities.find(a => a.id === activityKey)?.title || ''} 
              onRestart={() => { resetSession(); changeScene('paths', 1); }} 
              onHome={handleGoHome} 
              onTherapist={() => changeScene('therapist', 1)}
              onEmergency={() => changeScene('emergency', 1)}
            />}
          </motion.section>
        </AnimatePresence>
      </main>
    </div>
  );
}
