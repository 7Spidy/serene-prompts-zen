// Shared journal prompt pool — mix of reflective, gratitude, creative, mindfulness
window.JOURNAL_PROMPTS = [
  "What is one small thing you noticed this morning that you might have otherwise missed?",
  "If today were a season, which one would it be — and why?",
  "Describe a sound you've heard in the last 24 hours that made you pause.",
  "What is something you are quietly proud of right now?",
  "Write a letter to yourself from one year ago. What would you want them to know?",
  "What is asking for your attention today — and what is asking to be released?",
  "Describe the light in the room you are sitting in.",
  "What is one belief you've outgrown without realizing it?",
  "If your morning had a color, what would it be?",
  "Name three things you can feel right now — textures, temperatures, weights.",
  "What does the word 'enough' mean to you today?",
  "Write about a place you've never been but feel drawn to.",
  "What is a kindness someone showed you that you've never forgotten?",
  "Describe your day so far as if it were a short poem.",
  "What part of yourself are you protecting, and why?",
  "If you could whisper one sentence to your future self, what would it be?",
  "What is something ordinary you find quietly beautiful?",
  "Where in your body do you feel rested? Where do you feel tense?",
  "What is something you'd like to make more room for this week?",
  "Describe a memory that smells like home.",
  "What would it look like to be gentle with yourself today?",
  "What is a question you've been carrying lately?",
  "Write about the last time you felt truly still.",
  "What is one thing you're ready to forgive — even partially?",
  "If today had a single intention, what would you want it to be?",
];

// Time-of-day greeting helper
window.getGreeting = function () {
  const h = new Date().getHours();
  if (h < 5) return { word: "Late night", sub: "the world is quiet" };
  if (h < 12) return { word: "Good morning", sub: "the day is unfolding" };
  if (h < 17) return { word: "Good afternoon", sub: "a pause in the day" };
  if (h < 21) return { word: "Good evening", sub: "the light softens" };
  return { word: "Good night", sub: "settle in" };
};

// Pick a different prompt than the current one
window.pickPrompt = function (current) {
  const pool = window.JOURNAL_PROMPTS;
  if (!current) return pool[Math.floor(Math.random() * pool.length)];
  let next = current;
  while (next === current) next = pool[Math.floor(Math.random() * pool.length)];
  return next;
};
