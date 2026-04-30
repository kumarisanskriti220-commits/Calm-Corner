
// therapistCore.ts - Scripted responses for child-friendly emotional support

interface ResponseCategory {
  keywords: string[];
  response: string;
}

const RESPONSE_MAP: ResponseCategory[] = [
  {
    keywords: ['sad', 'unhappy', 'depressed', 'crying', 'broken', 'miserable', 'heartbroken', 'gloomy', 'tearful', 'hopeless', 'low', 'down', 'blue', 'weeping', 'melancholy', 'sorrow', 'hurt'],
    response: "I hear so much sadness in your words, and I want you to know it is completely okay to feel this way. Sadness is like a heavy rain cloud that sometimes visits us, but it doesn't stay forever. You are being very brave by sharing these feelings with me. When we feel down, it can make the world seem grey, but your heart is still strong. Remember that you don't have to carry this heavy cloud all by yourself. It might be a good idea to find a warm, cozy spot or talk to a parent or a teacher you trust. They care about you very much and want to help you feel the sunshine again soon. You are not alone in this rain."
  },
  {
    keywords: ['angry', 'mad', 'furious', 'annoyed', 'hate', 'rage', 'screaming', 'frustrated', 'upset', 'irritated', 'pissed', 'mean', 'fighting', 'clenched', 'violent', 'bitter'],
    response: "It sounds like you have a lot of big, fiery 'angry' feelings inside right now, and that's okay. Anger is like a volcano that wants to explode, but we can help it cool down safely. Your feelings are valid, and it's important to let them out without hurting yourself or others. Try taking a very deep breath—imagine you are blowing out the candles on a big cake. You are a good person, even when you feel mad. Sometimes, talking to a grown-up like your mom, dad, or a counselor can help find out why that volcano is so hot today. We can find a way to express this fire without burning anyone. You are safe here, let's cool down together."
  },
  {
    keywords: ['scared', 'afraid', 'frightened', 'terrified', 'anxious', 'nervous', 'worried', 'panic', 'shaking', 'nightmare', 'spooky', 'creepy', 'jittery', 'dread', 'tense', 'apprehensive'],
    response: "Feeling scared can make our hearts beat fast, like a little drum, but you are safer than you feel right now. Fear can sometimes tell us stories that aren't quite true, making small things look like big monsters. I am right here with you, and you are doing a great job being mindful of your feelings. You are stronger than any shadow or worry. When the world feels too big and scary, try to focus on three things you can see and three things you can touch. Sharing these big worries with a parent or a teacher can make them feel much smaller and easier to manage. You are a brave explorer, and even the bravest heroes sometimes feel a chill. We can hold a flashlight to these fears together."
  },
  {
    keywords: ['lonely', 'alone', 'ignore', 'nobody', 'friendless', 'empty', 'left out', 'isolated', 'deserted', 'forlorn', 'rejected', 'abandoned', 'quiet'],
    response: "It can feel very cold and quiet when we feel lonely, as if we are on a little island all by ourselves. But I want you to know that even though it feels that way, you are connected to a world full of people who care. You are a special and wonderful person with a bright light inside you. Sometimes we just need a little bridge to reach others. Try reaching out to a sibling, a parent, or a kind teacher today. Just saying 'hello' or asking to join a game can be the start of a new connection. You are never truly alone because you have your own strong spirit and people who love you dearly. Your presence matters more than you know, and I am listening to every word you say."
  },
  {
    keywords: ['bad', 'not good', 'terrible', 'awful', 'suck', 'worst', 'failed', 'mistake', 'wrong', 'stupid', 'dumb', 'clumsy', 'worthless', 'horrible', 'regret'],
    response: "I'm so sorry you're having such a tough time. It sounds like everything feels a bit 'not good' right now, and that can be very overwhelming. Please remember that one bad day or one mistake doesn't define who you are. You are growing and learning every single day, and even the smartest explorers get lost sometimes. It's okay to press the 'pause' button and just be still for a moment. You are doing your best, and that is always enough. If things feel too hard to handle on your own, please reach out to a parent or a counselor. They can help you untangle these 'not good' feelings and find a way forward together. You are a masterpiece in progress, even on the messy days."
  },
  {
    keywords: ['tired', 'sleepy', 'exhausted', 'can\'t sleep', 'insomnia', 'weak', 'drain', 'burnout', 'heavy', 'lethargic', 'fatigued', 'restless'],
    response: "Your body and mind are telling you they need a little rest, and it's important to listen to them. Just like a phone needs to be plugged in to charge, your spirit needs quiet time to regain its energy. If you're having trouble sleeping, try to imagine each of your toes, then your feet, then your legs falling into a deep, soft cloud. You don't have to solve everything right now. Rest is a gift you give to yourself. If you're feeling tired all the time, it might be helpful to tell a parent so they can help you find a better rhythm for your days. Sweet dreams and gentle rest are coming your way. Your battery will be full again soon, but for now, it's okay to just dim the lights and relax."
  },
  {
    keywords: ['happy', 'good', 'great', 'awesome', 'excited', 'love', 'smile', 'joy', 'wonderful', 'fun', 'win', 'proud', 'glad', 'cheerful', 'bright'],
    response: "Look at that beautiful spark! It makes my circuits glow to hear that you are feeling so wonderful and happy. Joy is like a bright light that you can share with everyone around you. Take a moment to really feel that warmth in your chest—that's your spirit celebrating! You deserve to have fun and feel successful. Keep that happy feeling in a little 'memory box' in your mind so you can peek at it whenever things get a bit grey. You are doing amazing things, and the world is a brighter place because of your smile. Keep being your awesome, joyful self! Your happiness is contagious and it's a wonderful sign of your growing heart. Celebrate this moment and keep shining brightly."
  },
  {
    keywords: ['bully', 'mean', 'rejection', 'hurt', 'pain', 'tease', 'pick on', 'rumor', 'exclude', 'harass', 'hit', 'pushed', 'name calling'],
    response: "I am so sorry someone is being unkind to you. Please know that the mean things others say or do are a reflection of them, not you. You are valuable, kind, and worthy of respect. No one has the right to make you feel small or unsafe. You don't have to face this alone. It is very important that you tell a trusted adult—like a parent, a teacher, or a counselor—about what is happening right now. They are there to protect you and help stop the unkindness. You are a brave person for facing this challenge, and there is a whole circle of support waiting to help you feel safe and happy again. Your voice is powerful, and telling someone is the first step to feeling better."
  },
  {
    keywords: ['help', 'please', 'can you', 'how to', 'advice', 'guide', 'steps', 'what to do', 'lost', 'confused'],
    response: "I am here to help you as much as I can with my scripted thoughts! Sometimes when we feel lost or confused, the best thing to do is take one small, easy step. That might mean taking a deep breath, drinking a glass of water, or drawing a picture of how you feel. Because I am an AI, I have some limits, but your parents, teachers, and school counselors have years of experience in helping people just like you. They would love to sit down and listen to your concerns. Why not try telling them just one thing that's on your mind today? Together, you can find a map for whatever path you're on. You are doing a great job asking for help—that's a sign of true strength!"
  }
];

const FALLBACK_RESPONSE = "Thank you for sharing that with me. I am listening very carefully, but I am just a little AI helper. Sometimes the things we feel are very big and important, and they deserve to be heard by a real person who loves you. I think it would be a wonderful idea to talk to your mom, dad, or a teacher about what's on your mind. They have big hearts and can give you a real hug or the expert help you might need. I am always here to breathe with you and play games, but for these deep thoughts, your parents and counselors are your best teammates!";

export function getScriptedResponse(input: string): string {
  const lowerInput = input.toLowerCase();
  
  for (const category of RESPONSE_MAP) {
    if (category.keywords.some(keyword => lowerInput.includes(keyword))) {
      return category.response;
    }
  }
  
  return FALLBACK_RESPONSE;
}
