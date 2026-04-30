import { 
  ShieldAlert, 
  Moon, 
  Heart, 
  CloudRain, 
  GraduationCap, 
  Users, 
  Frown, 
  Sparkles,
  Search,
  BookOpen,
  Anchor,
  Wind
} from 'lucide-react';

export interface Option {
  icon: string;
  title: string;
  detail: string;
}

export interface Question {
  dimension: string;
  prompt: string;
  helper: string;
  options: Option[];
}

export interface CategoryActivity {
  id: string;
  title: string;
  detail: string;
  illustration: string; // Icon or emoji
  type: 'breath' | 'write' | 'physical' | 'sensory' | 'logic' | 'social';
}

export interface Category {
  key: string;
  label: string;
  shortLabel: string;
  icon: string;
  accent: string;
  levelLabel: string;
  subtitle: string;
  lead: string;
  summary: Record<string, string>;
  steps: Record<string, string[]>;
  recommendations: Record<string, string[]>;
  questions: Question[];
  activities: CategoryActivity[];
}

const commonHelper = "Choose the card that feels closest to your real day.";

const generateOptions = (icons: string[], titles: string[], details: string[]): Option[] => {
  return titles.map((title, i) => ({
    icon: icons[i],
    title,
    detail: details[i]
  }));
};

const standardOptionsDetails = [
  "I feel safe/steady in this area right now.",
  "Only a small thing happens sometimes.",
  "A few moments stick with me more than I want.",
  "This is really starting to affect my mood.",
  "I feel a strong impact for a long time.",
  "This is very overwhelming right now."
];

const standardIcons = ["🌈", "✨", "🌤️", "🌧️", "⚠️", "🚨"];

export const categories: Record<string, Category> = {
  overwhelmed: {
    key: "overwhelmed",
    label: "Overwhelmed",
    shortLabel: "Overwhelmed",
    icon: "🌊",
    accent: "#7fe8ff",
    levelLabel: "Overwhelmed Level",
    subtitle: "Too much to do, mental/physical tiredness",
    lead: "Feeling like you have too much to handle? This path helps untangle the load.",
    summary: {
      low: "You're feeling a bit of weight, but you still have balance. A small reset will help.",
      mild: "The load is getting heavy. It's time to prioritize your energy and focus.",
      moderate: "You're feeling quite swamped. You deserve to step back and breathe.",
      severe: "This feels very intense. Please talk to a trusted adult about sharing the load."
    },
    steps: {
      low: ["Step 1: Pick one tiny task and do it.", "Step 2: Take a 5-minute break away from screens.", "Step 3: Drink a glass of water."],
      mild: ["Step 1: Write down everything on your mind (Brain Dump).", "Step 2: Use the 5-minute rule for your priority task.", "Step 3: Tell someone you feel a bit busy."],
      moderate: ["Step 1: Stop what you are doing and do Box Breathing.", "Step 2: Physically move to a different room or step outside.", "Step 3: Ask for help with one task."],
      severe: ["Step 1: Immediately pause. It is okay to stop.", "Step 2: Ground yourself with the 5-4-3-2-1 rule.", "Step 3: Tell a trusted adult right now that you feel overwhelmed."]
    },
    recommendations: {
      low: ["over_1", "over_2", "over_5"],
      mild: ["over_2", "over_1", "over_4"],
      moderate: ["over_4", "over_3", "over_5"],
      severe: ["over_4", "over_3", "over_5"]
    },
    questions: [
      {
        dimension: "Specific Triggers",
        prompt: "What exactly is making you feel overwhelmed right now?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Nothing specific", "Small task", "A few things", "Many things", "Heavy pressure", "Everything feels too much"], standardOptionsDetails)
      },
      {
        dimension: "Time Pressure",
        prompt: "Do you feel like you’ve too much to do in too little time?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Plenty of time", "Slight rush", "Quite busy", "Running out", "No time left", "Time is a cage"], standardOptionsDetails)
      },
      {
        dimension: "Energy Level",
        prompt: "Do you feel mentally tired or physically tired?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Energized", "A bit weary", "Tired mind", "Heavy body", "Exhausted", "Completely drained"], standardOptionsDetails)
      },
      {
        dimension: "Sense of Control",
        prompt: "Do you feel like you’ve control over your tasks?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Full control", "Mostly control", "Slipping away", "Losing grip", "No control", "Total chaos"], standardOptionsDetails)
      },
      {
        dimension: "Specific Worries",
        prompt: "Are you worried about something specific?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["No worries", "Tiny worry", "Some doubt", "Strong worry", "Heavy fear", "Constant dread"], standardOptionsDetails)
      }
    ],
    activities: [
      { id: "over_1", title: "The 5-Min Sprint", detail: "Pick one tiny task (like tidying your desk) and finish it immediately. Go!", illustration: "⚡⏱️💨", type: "logic" },
      { id: "over_2", title: "Cloud Dump", detail: "Imagine your worries are heavy clouds. Write them down to let them rain out of your head.", illustration: "☁️📝💧", type: "write" },
      { id: "over_3", title: "Anchor Grounding", detail: "Feel the floor. Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, and 1 you taste.", illustration: "⚓🧘‍♂️🌏", type: "sensory" },
      { id: "over_4", title: "Crystal Breathing", detail: "Inhale light for 4s, hold the glow for 4s, exhale the grey for 4s, and rest for 4s.", illustration: "💎🌬️✨", type: "breath" },
      { id: "over_5", title: "Power Walk", detail: "Stand up and walk to the nearest window. Look at the furthest thing you can see for 30 seconds.", illustration: "🚶‍♂️🪟🔭", type: "physical" }
    ]
  },
  sadness: {
    key: "sadness",
    label: "Sadness",
    shortLabel: "Sadness",
    icon: "💧",
    accent: "#a5b4fc",
    levelLabel: "Sadness Level",
    subtitle: "Loss of interest, low appetite, feelings of hopelessness",
    lead: "If things feel heavy or colors seem a bit grey today, let's explore that together.",
    summary: {
      low: "You're feeling a bit low, but there is still a spark. Tiny steps will help.",
      mild: "Sadness is starting to slow you down. It's okay to feel this way.",
      moderate: "You're carrying a lot of sadness right now. Let's find some gentle light.",
      severe: "This sadness is very deep. Please reach out to someone who loves you."
    },
    steps: {
      low: ["Step 1: Take 5 deep breaths.", "Step 2: Doodle something small.", "Step 3: Stretch your hands."],
      mild: ["Step 1: Shoulder rolls to release tension.", "Step 2: Wash your face with cool water.", "Step 3: Tell a friend you're feeling a bit down."],
      moderate: ["Step 1: Reach out to a trusted adult.", "Step 2: List 3 small wins from today.", "Step 3: Give yourself permission to rest."],
      severe: ["Step 1: Tell an adult how you feel immediately.", "Step 2: Do not stay alone with these thoughts.", "Step 3: Remember that this feeling is not forever."]
    },
    recommendations: {
      low: ["sad_1", "sad_2", "sad_3"],
      mild: ["sad_5", "sad_4", "sad_1"],
      moderate: ["sad_1", "sad_2", "sad_5"],
      severe: ["sad_1", "sad_4", "sad_5"]
    },
    questions: [
      {
        dimension: "Loss of Joy",
        prompt: "Have you lost interest in activities you normally enjoy?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Love everything", "A bit bored", "Less fun now", "Dull feeling", "No interest", "Empty inside"], standardOptionsDetails)
      },
      {
        dimension: "Body Changes",
        prompt: "Has your sleep or appetite changed significantly?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Normal", "Slight change", "Eating/Sleeping less", "Very different", "Extreme change", "Total loss"], standardOptionsDetails)
      },
      {
        dimension: "Energy Speed",
        prompt: "Do you feel persistently tired or slowed down?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Full speed", "A bit slow", "Always tired", "Walking in mud", "Heavy lead", "Cannot move"], standardOptionsDetails)
      },
      {
        dimension: "Focus Capacity",
        prompt: "Is it difficult to concentrate or make simple decisions?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Sharp focus", "A bit fuzzy", "Hard to choose", "Loss of track", "Complete blur", "Mind is stuck"], standardOptionsDetails)
      },
      {
        dimension: "Self-Worth",
        prompt: "Have you been feeling hopeless or bothered by low self-worth?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Feeling great", "Tiny doubt", "Some low thoughts", "Strong hopelessness", "Heavy burden", "Deeply broken"], standardOptionsDetails)
      }
    ],
    activities: [
      { id: "sad_1", title: "Deep Breathing", detail: "Take 5 slow, deep breaths while sitting at your desk.", illustration: "🌬️", type: "breath" },
      { id: "sad_2", title: "Doodle", detail: "Use a corner of your notebook to draw simple patterns or shapes.", illustration: "🎨", type: "write" },
      { id: "sad_3", title: "Hand Stretch", detail: "Clench your fists tight for 5s, then spread your fingers wide.", illustration: "🖐️", type: "physical" },
      { id: "sad_4", title: "Wash Face", detail: "Go to the restroom and splash your face with cool water.", illustration: "💦", type: "sensory" },
      { id: "sad_5", title: "Shoulder Rolls", detail: "Roll your shoulders back and down 10 times.", illustration: "🔄", type: "physical" }
    ]
  },
  stress: {
    key: "stress",
    label: "Stress",
    shortLabel: "Stress",
    icon: "⚡",
    accent: "#ffd469",
    levelLabel: "Stress Level",
    subtitle: "Heart racing, irritability, constant pressure",
    lead: "If you're feeling 'wired' or under pressure, this path helps find your steady ground.",
    summary: {
      low: "A bit of pressure is normal. You're handling it well.",
      mild: "Stress is starting to buzz. Let's turn down the volume.",
      moderate: "The pressure is quite high. You deserve a moment of pure silence.",
      severe: "This stress is intense. Please talk to a trusted adult about the load."
    },
    steps: {
      low: ["Step 1: Try the Physiological Sigh.", "Step 2: Press your palms together firmly.", "Step 3: Look at something far away then close."],
      mild: ["Step 1: Focus Shifting exercise.", "Step 2: Press your feet flat into the floor (Grounding).", "Step 3: Reach your arms to the ceiling."],
      moderate: ["Step 1: Tell a teacher or parent about the pressure.", "Step 2: Break your work into 10-minute chunks.", "Step 3: Take a complete break for 20 minutes."],
      severe: ["Step 1: Stop and breathe. The work can wait.", "Step 2: Tell a trusted adult immediately.", "Step 3: Prioritize your health today."]
    },
    recommendations: {
      low: ["stress_1", "stress_2", "stress_3"],
      mild: ["stress_3", "stress_4", "stress_5"],
      moderate: ["stress_1", "stress_4", "stress_5"],
      severe: ["stress_1", "stress_4", "stress_5"]
    },
    questions: [
      {
        dimension: "Physical Pace",
        prompt: "Do you feel like your heart races or your breathing gets shallow even when sitting still?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Steady heart", "Tiny flutter", "Noticeable race", "Strong pulse", "Hard breathing", "Panic pace"], standardOptionsDetails)
      },
      {
        dimension: "Mental Clarity",
        prompt: "Are you finding it harder to remember things or stay focused during lessons?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Perfect focus", "Tiny drift", "Fuzzy mind", "Losing track", "Forgetful", "Mind is racing"], standardOptionsDetails)
      },
      {
        dimension: "Emotional Fuse",
        prompt: "Have you been feeling unusually irritable or 'snappy' with friends or teachers?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Very patient", "A bit short", "Snappy", "Irritable", "Very angry", "Explosive"], standardOptionsDetails)
      },
      {
        dimension: "Starting Friction",
        prompt: "Do you feel a constant pressure to get things done, yet find yourself unable to start?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Just start", "Small delay", "Procrastinating", "Strong block", "Heavy freeze", "Paralyzed"], standardOptionsDetails)
      },
      {
        dimension: "Body Signals",
        prompt: "Are you experiencing physical signs like headaches, a tight jaw, or a 'knot' in your stomach?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Body is loose", "Tiny knot", "Tight jaw", "Shoulder pain", "Headache", "Total tension"], standardOptionsDetails)
      }
    ],
    activities: [
      { id: "stress_1", title: "Physiological Sigh", detail: "Deep breath, short 2nd 'sip' at top, then exhale very slowly.", illustration: "😮‍💨", type: "breath" },
      { id: "stress_2", title: "Hand Press", detail: "Push palms together firmly for 5s, then release and feel relax.", illustration: "🙏", type: "physical" },
      { id: "stress_3", title: "Focus Shifting", detail: "Look at something close then far, repeat 5 times.", illustration: "👁️", type: "logic" },
      { id: "stress_4", title: "Desk Grounding", detail: "Press feet flat into floor and feel your weight for 30s.", illustration: "🦶", type: "sensory" },
      { id: "stress_5", title: "Mini-Stretch", detail: "Reach arms up, hold 3s, then let them drop heavily.", illustration: "🙆", type: "physical" }
    ]
  },
  anxiety: {
    key: "anxiety",
    label: "Anxiety",
    shortLabel: "Anxiety",
    icon: "🌙",
    accent: "#c084fc",
    levelLabel: "Anxiety Level",
    subtitle: "Dread, rapid heart, racing loop thoughts",
    lead: "If your mind is playing 'scary movies' or you feel on edge, we can find a safe anchor.",
    summary: {
      low: "A little nervousness is okay. You're holding your anchor.",
      mild: "Worry is trying to pull you away. Let's find some ground.",
      moderate: "The dread is quite strong. You deserve to feel safe and seen.",
      severe: "This anxiety feels intense. Please hold the hand of a trusted adult."
    },
    steps: {
      low: ["Step 1: Splash cold water on your face.", "Step 2: Muscle Scan starting from toes.", "Step 3: Trace your fingers while breathing."],
      mild: ["Step 1: Count backward from 100 by 7s.", "Step 2: Ground yourself by naming 5 blue things.", "Step 3: Tell a friend you're feeling a bit on edge."],
      moderate: ["Step 1: Tell a trusted adult about the dread.", "Step 2: Do a full 5-minute cold water reset.", "Step 3: Stay near someone supportive."],
      severe: ["Step 1: Tell an adult immediately. Do not hide it.", "Step 2: You are safe. This feeling will pass.", "Step 3: Use human support to find your steady ground."]
    },
    recommendations: {
      low: ["anx_1", "anx_2", "anx_4"],
      mild: ["anx_3", "anx_5", "anx_4"],
      moderate: ["anx_1", "anx_5", "anx_4"],
      severe: ["anx_1", "anx_4", "anx_5"]
    },
    questions: [
      {
        dimension: "Sense of Dread",
        prompt: "Do you feel a constant sense of 'dread' or that something bad is about to happen?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Safe and sound", "Tiny shadow", "Something's off", "Strong dread", "Heavy fear", "Constant terror"], standardOptionsDetails)
      },
      {
        dimension: "Fluttery Body",
        prompt: "Does your heart beat rapidly or do you feel 'fluttery' in your chest for no clear reason?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Steady chest", "Tiny flutter", "Buzzing", "Racing heart", "Thumping", "Panic heart"], standardOptionsDetails)
      },
      {
        dimension: "Quiet Thoughts",
        prompt: "Are you struggling to quiet your thoughts, even when you are physically tired?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Peaceful mind", "Small whisper", "Noisy head", "Racing loops", "Mental storm", "Cannot stop it"], standardOptionsDetails)
      },
      {
        dimension: "Reassurance",
        prompt: "Do you feel the need to constantly check things or seek reassurance from others?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Confident", "A few checks", "Asking often", "Need to know", "Seeking safety", "Desperate for word"], standardOptionsDetails)
      },
      {
        dimension: "On Edge",
        prompt: "Does your body feel 'on edge,' shaky, or like you have a sudden burst of nervous energy?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Steady body", "Tiny buzz", "Noticeable edge", "Shaky", "Buzzing nerves", "Explosive energy"], standardOptionsDetails)
      }
    ],
    activities: [
      { id: "anx_1", title: "Cold Water Reset", detail: "Splash cold water on face or hold a cold object to snap out of loops.", illustration: "❄️", type: "sensory" },
      { id: "anx_2", title: "Muscle Scan", detail: "Start at toes, squeeze tight 3s, then release. Move all the way up.", illustration: "💪", type: "physical" },
      { id: "anx_3", title: "Counting Backward", detail: "Count backward from 100 by 7s (100, 93, 86...) to engage logic.", illustration: "🔢", type: "logic" },
      { id: "anx_4", title: "Finger Tracing", detail: "Trace outline of one hand with other finger, breathing up/down.", illustration: "🖐️", type: "breath" },
      { id: "anx_5", title: "Grounding Categories", detail: "Silently name 5 items in a category (e.g. 'Blue things').", illustration: "📂", type: "logic" }
    ]
  },
  anger: {
    key: "anger",
    label: "Anger",
    shortLabel: "Anger",
    icon: "🔥",
    accent: "#f87171",
    levelLabel: "Anger Intensity",
    subtitle: "Heat, racing thoughts, urge to shout",
    lead: "If you're feeling 'red' or ready to burst, we can safely cool down the heat.",
    summary: {
      low: "You're feeling a bit annoyed, but you're in control. Let's vent the steam.",
      mild: "The heat is rising. Time for a quick cooling break.",
      moderate: "You're feeling quite angry. You deserve a safe way to let it out.",
      severe: "This anger is very intense. Please talk to an adult about how you feel."
    },
    steps: {
      low: ["Step 1: Wall Push for 10 seconds.", "Step 2: Take a slow count to 10.", "Step 3: Splash cold water on your wrists."],
      mild: ["Step 1: Mental Distraction - list 5 yellow things.", "Step 2: Squeeze and Release fists.", "Step 3: Step away from the situation."],
      moderate: ["Step 1: Use the Wall Push with all your strength.", "Step 2: Tell an adult you need a moment to cool down.", "Step 3: Listen to calming music."],
      severe: ["Step 1: Immediately pause. Do not speak or act yet.", "Step 2: Use the 'Wait' count to 20.", "Step 3: Tell a trusted adult you feel very angry."]
    },
    recommendations: {
      low: ["ang_1", "ang_2", "ang_4"],
      mild: ["ang_4", "ang_5", "ang_3"],
      moderate: ["ang_1", "ang_3", "ang_5"],
      severe: ["ang_1", "ang_2", "ang_3"]
    },
    questions: [
      {
        dimension: "Physical Heat",
        prompt: "Do you feel a sudden 'heat' or flush in your face, neck, or chest?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Cool and steady", "Tiny warmth", "Face is warm", "Getting hot", "Flushed", "Burning up"], standardOptionsDetails)
      },
      {
        dimension: "Body Tension",
        prompt: "Is your heart pounding or are your muscles (especially your jaw or fists) tightly clenched?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Loose muscles", "Tiny clench", "Jaw is tight", "Pounding heart", "Fists clenched", "Total lock"], standardOptionsDetails)
      },
      {
        dimension: "Urgent Impulse",
        prompt: "Do you feel an urgent impulse to raise your voice, strike an object, or say something hurtful?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["No impulse", "Tiny urge", "Biting tongue", "Want to shout", "Want to hit", "Cannot stop urge"], standardOptionsDetails)
      },
      {
        dimension: "Defensiveness",
        prompt: "Are you finding it difficult to listen to others without immediately feeling defensive or 'attacked'?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Listening well", "A bit sensitive", "Getting prickly", "Hard to listen", "Feeling attacked", "Total defensive"], standardOptionsDetails)
      },
      {
        dimension: "Racing Thoughts",
        prompt: "Does it feel like your thoughts are racing or 'locked' on the thing that made you mad?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Clear head", "Small drift", "Thinking back", "Looping mad", "Locked on it", "Total obsession"], standardOptionsDetails)
      }
    ],
    activities: [
      { id: "ang_1", title: "Wall Push", detail: "Find a wall and push against it with all your strength for 10s.", illustration: "🧱", type: "physical" },
      { id: "ang_2", title: "The 'Wait' Count", detail: "Before responding, count to 10 slowly while focusing on breath.", illustration: "🔟", type: "logic" },
      { id: "ang_3", title: "Ice/Cold Water", detail: "Grip a cold bottle or splash cold water on wrists to shock brain.", illustration: "🧊", type: "sensory" },
      { id: "ang_4", title: "Mental Distraction", detail: "Silently list 5 things in room that are a specific color (e.g. yellow).", illustration: "🔍", type: "logic" },
      { id: "ang_5", title: "Squeeze and Release", detail: "Tighten fists as hard as possible 5s, then slowly open them.", illustration: "✊", type: "physical" }
    ]
  },
  depression: {
    key: "depression",
    label: "Depression",
    shortLabel: "Depression",
    icon: "🌧️",
    accent: "#94a3b8",
    levelLabel: "Depression Level",
    subtitle: "Low energy, tidy wins, finding sun",
    lead: "If the world feels heavy and grey, we can find tiny sparks together.",
    summary: {
      low: "A bit of low energy. Let's find one small win.",
      mild: "The grey is settling in. Time for a little sun.",
      moderate: "You're feeling very heavy. You deserve kindness and a gentle hand.",
      severe: "This depression feels very deep. Please reach out to someone today."
    },
    steps: {
      low: ["Step 1: Stand by a window for 5 minutes.", "Step 2: List 3 tiny things you did today.", "Step 3: Drink slow sips of water."],
      mild: ["Step 1: Stretch gently for 10 seconds.", "Step 2: Quick tidy - clean just one small thing.", "Step 3: Play one calm song you like."],
      moderate: ["Step 1: Tell a trusted adult you feel very low.", "Step 2: Find some natural light immediately.", "Step 3: Reach out to a friend for a simple chat."],
      severe: ["Step 1: Tell a parent or teacher right now.", "Step 2: Do not stay isolated today.", "Step 3: Remember you are not alone."]
    },
    recommendations: {
      low: ["dep_1", "dep_2", "dep_4"],
      mild: ["dep_3", "dep_5", "dep_6"],
      moderate: ["dep_1", "dep_6", "dep_2"],
      severe: ["dep_1", "dep_6", "dep_4"]
    },
    questions: [
      {
        dimension: "Loss of Interest",
        prompt: "Have you lost interest in activities you normally enjoy?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Love everything", "A bit bored", "Less fun now", "Dull feeling", "No interest", "Empty inside"], standardOptionsDetails)
      },
      {
        dimension: "Energy Speed",
        prompt: "Do you feel persistently tired or slowed down?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Full speed", "A bit slow", "Always tired", "Walking in mud", "Heavy lead", "Cannot move"], standardOptionsDetails)
      },
      {
        dimension: "Focus Capacity",
        prompt: "Is it difficult to concentrate or make simple decisions?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Sharp focus", "A bit fuzzy", "Hard to choose", "Loss of track", "Complete blur", "Mind is stuck"], standardOptionsDetails)
      },
      {
        dimension: "Self-Worth",
        prompt: "Have you been feeling hopeless or bothered by low self-worth?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Feeling great", "Tiny doubt", "Some low thoughts", "Strong hopelessness", "Heavy burden", "Deeply broken"], standardOptionsDetails)
      },
      {
        dimension: "Appetite/Sleep",
        prompt: "Has your sleep or appetite changed significantly?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Normal", "Slight change", "Eating/Sleeping less", "Very different", "Extreme change", "Total loss"], standardOptionsDetails)
      }
    ],
    activities: [
      { id: "dep_1", title: "Find the Sun", detail: "Stand by a window or go outside for 5 minutes of natural light.", illustration: "☀️", type: "sensory" },
      { id: "dep_2", title: "Small Wins", detail: "List 3 tiny things you did today (like 'brushed teeth').", illustration: "✅", type: "write" },
      { id: "dep_3", title: "Stretch Gently", detail: "Reach for the sky for 10 seconds to wake up your muscles.", illustration: "🧘", type: "physical" },
      { id: "dep_4", title: "Drink Water", detail: "Take slow sips of cold water and focus on the cool feeling.", illustration: "💧", type: "sensory" },
      { id: "dep_5", title: "Quick Tidy", detail: "Clean just one small thing, like your pencil case.", illustration: "🧹", type: "logic" },
      { id: "dep_6", title: "Listen to Music", detail: "Play one song that usually makes you feel calm or okay.", illustration: "🎵", type: "sensory" }
    ]
  },
  bullying: {
    key: "bullying",
    label: "Bullying",
    shortLabel: "Safety",
    icon: "🛡️",
    accent: "#f472b6",
    levelLabel: "Safety Assessment",
    subtitle: "Staying safe, grey rock method, seeking help",
    lead: "If you're feeling unsafe or targeted, let's build a shield and a plan together.",
    summary: {
      low: "You're feeling a bit uneasy. Let's start with some simple safety steps.",
      mild: "The situation is affecting your day. It's time to speak to someone.",
      moderate: "This feels quite scary. You deserve to be in a place where you're safe.",
      severe: "This situation is urgent. Please go to a trusted adult immediately."
    },
    steps: {
      low: ["Step 1: Save the evidence (screenshots).", "Step 2: Try the Grey Rock method.", "Step 3: Report silently if possible."],
      mild: ["Step 1: Tell an adult exactly what happened.", "Step 2: Save all evidence immediately.", "Step 3: Stay near groups of people."],
      moderate: ["Step 1: Tell a teacher or counsellor today.", "Step 2: Do not handle this alone.", "Step 3: Use an emergency exit if you feel danger."],
      severe: ["Step 1: Go straight to the office or a trusted adult.", "Step 2: Do not worry about being late to class.", "Step 3: You are not alone, we are here to help."]
    },
    recommendations: {
      low: ["bul_1", "bul_2", "bul_3"],
      mild: ["bul_1", "bul_4", "bul_3"],
      moderate: ["bul_4", "bul_5", "bul_1"],
      severe: ["bul_5", "bul_4", "bul_1"]
    },
    questions: [
      {
        dimension: "School Fear",
        prompt: "Do you feel a sense of dread or fear before going to school or certain classes?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Feel safe", "Tiny jitters", "A bit nervous", "Heavy dread", "Scared to go", "Terrified"], standardOptionsDetails)
      },
      {
        dimension: "Avoidance",
        prompt: "Are you avoiding specific hallways, restrooms, or areas to stay away from someone?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["No avoidance", "A bit careful", "Taking long paths", "Avoiding often", "Running fast", "Locked out"], standardOptionsDetails)
      },
      {
        dimension: "Mean Treatment",
        prompt: "Have people been spreading rumours, calling you names, or leaving you out on purpose?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Everyone's kind", "Tiny joke", "A few rumors", "Name calling", "Exclusion", "Constant attack"], standardOptionsDetails)
      },
      {
        dimension: "On Guard",
        prompt: "Do you feel like you have to be 'on guard' or 'watch your back' during the day?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Relaxed", "A bit aware", "Checking corners", "Tense", "On edge", "Constant fear"], standardOptionsDetails)
      },
      {
        dimension: "Phone Stress",
        prompt: "Are you worried about checking your phone because of mean messages or posts?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Happy alerts", "Tiny sting", "A bit uneasy", "Hiding phone", "Scared of alerts", "Digital terror"], standardOptionsDetails)
      }
    ],
    activities: [
      { id: "bul_1", title: "Save the Evidence", detail: "Take screenshots of messages or posts. Do not delete them.", illustration: "📸", type: "logic" },
      { id: "bul_2", title: "The 'Grey Rock' Method", detail: "Act as boring as a 'grey rock'. Give short, one-word answers.", illustration: "🗿", type: "social" },
      { id: "bul_3", title: "Report Silently", detail: "Use anonymous tip lines or boxes to report what's happening.", illustration: "📮", type: "social" },
      { id: "bul_4", title: "Trust an Adult", detail: "Tell a teacher, counsellor, or parent exactly what is happening.", illustration: "🤝", type: "social" },
      { id: "bul_5", title: "Emergency Exit", detail: "If you feel immediate danger, go straight to nearest office.", illustration: "🚪", type: "physical" }
    ]
  },
  cyberbullying: {
    key: "cyberbullying",
    label: "Cyberbullying",
    shortLabel: "Digital",
    icon: "🖥️",
    accent: "#38bdf8",
    levelLabel: "Online Safety",
    subtitle: "Screen stress, spreading rumors, digital heat",
    lead: "If the internet is hurting you, let's step back and find some offline peace.",
    summary: {
      low: "A bit of online noise. Let's just block and move on.",
      mild: "It's starting to hurt. Time for a digital detox.",
      moderate: "The situation is heavy. You deserve protection and peace.",
      severe: "This is very intense. Please show an adult the evidence today."
    },
    steps: {
      low: ["Step 1: Block and report immediately.", "Step 2: Save the evidence.", "Step 3: Put the phone away for 1 hour."],
      mild: ["Step 1: Tell a parent about the messages.", "Step 2: Do not reply or engage.", "Step 3: Stay off that app today."],
      moderate: ["Step 1: Show an adult exactly what is happening.", "Step 2: Save all screenshots safely.", "Step 3: Spend time offline with real friends."],
      severe: ["Step 1: Get help from a trusted adult right now.", "Step 2: Do not handle this alone.", "Step 3: Your safety is more important than an app."]
    },
    recommendations: {
      low: ["bul_1", "bul_2", "over_4"],
      mild: ["bul_1", "bul_2", "over_4"],
      moderate: ["bul_1", "bul_4", "over_4"],
      severe: ["bul_1", "bul_4", "over_4"]
    },
    questions: [
      {
        dimension: "Digital Heat",
        prompt: "Do you feel upset or angry after checking your notifications?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Happy vibes", "Tiny sting", "A bit annoyed", "Quite upset", "Very angry", "Explosive"], standardOptionsDetails)
      },
      {
        dimension: "Spreading Fear",
        prompt: "Are you worried that someone is spreading something mean about you online?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["No worry", "Small doubt", "A bit fearful", "Strong worry", "Very scared", "Constant fear"], standardOptionsDetails)
      },
      {
        dimension: "Screen Avoidance",
        prompt: "Have you started avoiding your phone because of what you might see?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Love my phone", "A bit careful", "Hiding phone", "Scared to check", "Avoiding often", "Phone phobia"], standardOptionsDetails)
      },
      {
        dimension: "Online Grouping",
        prompt: "Do you feel left out or ganged up on in group chats?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Included", "Maybe once", "A bit out", "Ganged up on", "Muted/Ignored", "Total attack"], standardOptionsDetails)
      },
      {
        dimension: "Safety Feeling",
        prompt: "Does the online world feel like a scary place for you right now?",
        helper: commonHelper,
        options: generateOptions(standardIcons, ["Feels safe", "Mostly safe", "A bit scary", "Unsafe", "Very scary", "Dangerous"], standardOptionsDetails)
      }
    ],
    activities: [
      { id: "bul_1", title: "Save the Evidence", detail: "Take screenshots of messages or posts. Do not delete them.", illustration: "📸", type: "logic" },
      { id: "bul_2", title: "The 'Grey Rock' Method", detail: "Act as boring as a 'grey rock'. Give short, one-word answers.", illustration: "🗿", type: "social" },
      { id: "over_4", title: "Box Breathing", detail: "Inhale for 4s, hold for 4, exhale for 4, and hold for 4s.", illustration: "🫁", type: "breath" }
    ]
  }
};
