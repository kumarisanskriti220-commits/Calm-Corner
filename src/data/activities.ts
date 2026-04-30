export interface Activity {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  tag: string;
  theme: string;
}

export const calmActivities: Activity[] = [
  {
    id: "breathing",
    icon: "🌬️",
    title: "Breathing",
    subtitle: "A glowing breathing orb that helps your body slow down.",
    tag: "Breathing Scene",
    theme: "activity-breathing"
  },
  {
    id: "quiz",
    icon: "🧠",
    title: "Quiz",
    subtitle: "A short calm quiz that rewards safer and kinder coping choices.",
    tag: "Calm Quiz",
    theme: "activity-quiz"
  },
  {
    id: "jokes",
    icon: "😂",
    title: "Jokes",
    subtitle: "Light jokes for a small dopamine boost and a softer mood.",
    tag: "Joy Jokes",
    theme: "activity-jokes"
  },
  {
    id: "story",
    icon: "📖",
    title: "Motivational Story",
    subtitle: "Warm little stories with hope, courage, and comfort.",
    tag: "Story Space",
    theme: "activity-story"
  },
  {
    id: "bubbles",
    icon: "🫧",
    title: "Bubble Pop Game",
    subtitle: "Pop the floating bubbles and release the pressure from your body.",
    tag: "Bubble Pop",
    theme: "activity-bubbles"
  },
  {
    id: "colors",
    icon: "🎨",
    title: "Colour Focus Game",
    subtitle: "Match the right colour to train focus and attention.",
    tag: "Colour Focus",
    theme: "activity-colors"
  }
];

export const stories = [
  {
    title: "The Lamp in the Rain",
    text: "A student walked home through a rainy evening with a bag that felt heavier than it should have. Nothing terrible had happened in one dramatic moment, but many little worries had stacked quietly through the day. A comment from class, unfinished work, a small mistake, and the tired feeling of trying to look fine in front of everyone had turned into a weight they could almost feel in their chest. As they passed a row of houses, they noticed one small window glowing with a warm lamp. It was not bright enough to light the whole street, yet it made that one corner feel gentle and safe. The student stopped for a second and realized something important. Help does not always arrive as a giant answer. Sometimes it arrives as one warm light, one calm breath, one honest sentence, or one person who says, 'You do not have to carry this alone.' They kept walking, but more slowly now. They decided they did not need to solve everything that night. They only needed one kinder step. By the time they reached home, the rain had not stopped, but their breathing had softened, and that changed the whole journey."
  },
  {
    title: "The Pencil That Kept Going",
    text: "On a busy classroom table there was a small pencil that had already been sharpened many times. It used to be long, bright, and brand new, but now it was shorter and carried tiny bite marks, smudges, and a few dents from rushed school mornings. One afternoon the pencil looked around at the neat new stationery in the box and felt embarrassed. It thought, 'Maybe being worn out means I am less useful now.' The artist who owned the pencil noticed the silence and picked it up carefully. Instead of throwing it away, the artist smiled and said, 'Look at you. Every mark on you is proof that you kept showing up. You helped write ideas, solve hard sums, draw brave pictures, and finish work on days that were not easy.' The pencil had never thought of its tiredness that way before. It had mistaken use for weakness. From that day on, it understood something beautiful: being a little worn does not mean you are running out of worth. Sometimes it means you have been trying, creating, learning, and surviving. So if you feel tired, remember the pencil. Your effort is not invisible. The life you are living is leaving proof that you kept going."
  },
  {
    title: "The Quiet Team",
    text: "There was once a student who believed everyone else had life figured out. In class, people laughed, answered questions, walked in groups, and seemed so normal that it almost hurt to watch. The student thought, 'I must be the only one who feels nervous, left out, or tired like this.' One day, during a project, a classmate admitted they got shaky before presentations. A different friend said loud rooms made their head feel crowded. Another student quietly shared that some mornings they sat on the edge of the bed for a long time before school because they needed extra courage just to begin the day. Slowly, a surprising picture appeared. The room was not filled with fearless people. It was filled with people carrying invisible things and still trying anyway. That changed everything. The student stopped thinking bravery meant feeling strong all the time. They began to see that bravery can be quiet. It can look like asking one question, staying through one difficult class, sending one message for help, or taking one slow breath instead of giving up. By the end of the week, the student did not feel magically fearless. But they no longer felt alone, and that made them stronger than they had been before."
  }
];

export const jokes = [
  "My brain had so many tabs open that one of them was just a potato wearing sunglasses and saying, 'Please rest.'",
  "I told my stress to sit quietly in the corner, and now it wants its own snack break and a bean bag chair.",
  "My thoughts run faster than my WiFi, and honestly even my router asked them to slow down.",
  "I tried to organize my worries, but they started a group chat and forgot to mute themselves.",
  "I told my homework we needed healthy boundaries, and now it sends me passive-aggressive deadlines.",
  "I took a deep breath to relax, and my brain said, 'Cool, now let us overthink breathing too.'",
  "My alarm clock and my blanket are clearly in a complicated relationship, and I am stuck in the middle.",
  "I asked my mood to be chill for one minute, and it showed up wearing sunglasses and chewing invisible gum.",
  "My brain is like a dramatic movie trailer voice: 'In a world where one tiny email changes everything.'",
  "I tried to be productive, but my snack break gave such a strong performance that it won the whole afternoon.",
  "I told my mind to take one thing at a time, and it replied, 'Perfect, I will panic alphabetically.'",
  "Even my pencil looked at my to-do list and said, 'Bestie, maybe we sit down for a second.'"
];

export const calmQuiz = [
  {
    prompt: "If a mean message or stressful moment happens, what is the healthiest first move?",
    options: [
      "Reply right away while I feel angry.",
      "Pause, breathe, and tell a trusted person if I need help.",
      "Keep checking it every minute until it stops."
    ],
    correct: 1,
    response: "Pausing first gives your brain time to feel safer and think clearly."
  },
  {
    prompt: "When my mind is crowded and tired, what usually helps most?",
    options: [
      "One calm activity and one tiny next step.",
      "Trying to solve every problem at once.",
      "Pretending I feel great and ignoring everything."
    ],
    correct: 0,
    response: "Small steps work better than forcing everything at once."
  },
  {
    prompt: "If something feels too heavy, what is the strongest support choice?",
    options: [
      "Wait until it becomes even worse.",
      "Tell a trusted adult, teacher, counsellor, or caregiver.",
      "Keep it secret forever."
    ],
    correct: 1,
    response: "Human support is a strength, not a weakness."
  }
];
