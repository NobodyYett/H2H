export type Category = 'personal-growth' | 'icebreakers' | 'deep' | 'play' | 'intimacy';

export interface Prompt {
  id: string;
  category: Category;
  question: string;
}

export const categoryInfo: Record<Category, { title: string; description: string; icon: string }> = {
  'personal-growth': {
    title: 'Personal Growth',
    description: 'Evolve, reflect, become.',
    icon: '🌱',
  },
  icebreakers: {
    title: 'Icebreakers',
    description: 'Warm up the conversation.',
    icon: '💬',
  },
  deep: {
    title: 'Deep',
    description: 'Go beneath the surface.',
    icon: '🌊',
  },
  play: {
    title: 'Play',
    description: 'Light, fun, surprising.',
    icon: '✨',
  },
  intimacy: {
    title: 'Intimacy',
    description: 'Closer, softer, honest.',
    icon: '💜',
  },
};

export const prompts: Prompt[] = [
  { id: 'pg1', category: 'personal-growth', question: 'If you met yourself as a stranger today, what is the first thing you would genuinely admire, and what is the one thing you would find difficult to understand?' },
  { id: 'pg2', category: 'personal-growth', question: 'What is an urgent thing in your life right now that will not matter at all in five years, and what is a quiet thing you are neglecting that will matter most?' },
  { id: 'pg3', category: 'personal-growth', question: 'What is a No that you have been holding back, and what is the Yes that saying it would finally make room for?' },
  { id: 'pg4', category: 'personal-growth', question: 'In which of your current relationships do you feel the most censored, and what part of your true self are you hiding to keep the peace?' },
  { id: 'pg5', category: 'personal-growth', question: 'If your daily routine was the only evidence of your values, what would someone conclude is the most important thing in your life?' },
  { id: 'pg6', category: 'personal-growth', question: 'What part of your daily routine is actually draining you?' },
  { id: 'pg7', category: 'personal-growth', question: 'If you could give your younger self one piece of advice, what would it be?' },
  { id: 'pg8', category: 'personal-growth', question: 'What are you avoiding right now that you know you need to face?' },
  { id: 'pg9', category: 'personal-growth', question: 'What does success look like for you in five years?' },
  { id: 'pg10', category: 'personal-growth', question: 'What is a strength you have that you undervalue?' },
  { id: 'pg11', category: 'personal-growth', question: 'What boundary do you need to set but have been afraid to?' },
  { id: 'pg12', category: 'personal-growth', question: 'Who do you compare yourself to most, and why?' },
  { id: 'pg13', category: 'personal-growth', question: 'What would you do if you knew you could not fail?' },
  { id: 'pg14', category: 'personal-growth', question: 'What habit would transform your life if you committed to it for 90 days?' },
  { id: 'pg15', category: 'personal-growth', question: 'What is something you need to forgive yourself for?' },
  { id: 'ice1', category: 'icebreakers', question: 'What is a skill you would love to master and why?' },
  { id: 'ice2', category: 'icebreakers', question: 'If you could have dinner with anyone, living or dead, who would it be?' },
  { id: 'ice3', category: 'icebreakers', question: 'What is the best advice you have ever received?' },
  { id: 'ice4', category: 'icebreakers', question: 'What is your go-to comfort food?' },
  { id: 'ice5', category: 'icebreakers', question: 'What is a movie or book that changed your perspective on something?' },
  { id: 'ice6', category: 'icebreakers', question: 'If you could travel anywhere right now, where would you go?' },
  { id: 'ice7', category: 'icebreakers', question: 'What is something you are really good at that most people do not know?' },
  { id: 'ice8', category: 'icebreakers', question: 'What is your morning routine like?' },
  { id: 'ice9', category: 'icebreakers', question: 'What is the last thing that made you laugh out loud?' },
  { id: 'ice10', category: 'icebreakers', question: 'What is a hobby you have always wanted to try?' },
  { id: 'ice11', category: 'icebreakers', question: 'What is your favorite way to spend a Sunday?' },
  { id: 'ice12', category: 'icebreakers', question: 'If you could learn any language instantly, which would you choose?' },
  { id: 'ice13', category: 'icebreakers', question: 'What is a small thing that always makes your day better?' },
  { id: 'ice14', category: 'icebreakers', question: 'What is your favorite childhood memory?' },
  { id: 'ice15', category: 'icebreakers', question: 'If you could have any superpower, what would it be and why?' },
  { id: 'deep1', category: 'deep', question: 'What is a fear you have overcome, and how did you do it?' },
  { id: 'deep2', category: 'deep', question: 'What does a meaningful life look like to you?' },
  { id: 'deep3', category: 'deep', question: 'What is something you believe that most people disagree with?' },
  { id: 'deep4', category: 'deep', question: 'What is a mistake you made that taught you the most?' },
  { id: 'deep5', category: 'deep', question: 'How do you think your childhood shaped who you are today?' },
  { id: 'deep6', category: 'deep', question: 'What is something you are struggling with right now?' },
  { id: 'deep7', category: 'deep', question: 'What do you think happens after we die?' },
  { id: 'deep8', category: 'deep', question: 'What is a truth about yourself that you are still learning to accept?' },
  { id: 'deep9', category: 'deep', question: 'What makes you feel most alive?' },
  { id: 'deep10', category: 'deep', question: 'If you could change one thing about the world, what would it be?' },
  { id: 'deep11', category: 'deep', question: 'What is a relationship that changed your life?' },
  { id: 'deep12', category: 'deep', question: 'What does forgiveness mean to you?' },
  { id: 'deep13', category: 'deep', question: 'What are you most grateful for right now?' },
  { id: 'deep14', category: 'deep', question: 'What is a dream you gave up on? Do you regret it?' },
  { id: 'deep15', category: 'deep', question: 'How do you want to be remembered?' },
  { id: 'play1', category: 'play', question: 'If you could be any fictional character for a day, who would you be?' },
  { id: 'play2', category: 'play', question: 'What is the weirdest food combination you actually enjoy?' },
  { id: 'play3', category: 'play', question: 'If you had to live in a different era, which would you choose?' },
  { id: 'play4', category: 'play', question: 'What is your most embarrassing moment that you can laugh about now?' },
  { id: 'play5', category: 'play', question: 'If animals could talk, which one would be the rudest?' },
  { id: 'play6', category: 'play', question: 'What is a conspiracy theory you secretly kind of believe?' },
  { id: 'play7', category: 'play', question: 'If you could instantly become an expert in one random skill, what would it be?' },
  { id: 'play8', category: 'play', question: 'What is the strangest compliment you have ever received?' },
  { id: 'play9', category: 'play', question: 'If you could swap lives with someone for a week, who would it be?' },
  { id: 'play10', category: 'play', question: 'What is your guilty pleasure TV show or movie?' },
  { id: 'play11', category: 'play', question: 'If you could create a new holiday, what would it celebrate?' },
  { id: 'play12', category: 'play', question: 'What is the silliest thing you have argued about with someone?' },
  { id: 'play13', category: 'play', question: 'If you could have any animal as a pet with no limitations, what would you choose?' },
  { id: 'play14', category: 'play', question: 'What is a trend you secretly loved but never admitted to?' },
  { id: 'play15', category: 'play', question: 'If you could redesign the human body, what is one thing you would change?' },
  { id: 'int1', category: 'intimacy', question: 'What makes you feel most loved?' },
  { id: 'int2', category: 'intimacy', question: 'What is something you have never told anyone?' },
  { id: 'int3', category: 'intimacy', question: 'What do you need most from me right now?' },
  { id: 'int4', category: 'intimacy', question: 'What is a part of yourself that you are still learning to love?' },
  { id: 'int5', category: 'intimacy', question: 'What is your biggest insecurity?' },
  { id: 'int6', category: 'intimacy', question: 'When do you feel most seen by me?' },
  { id: 'int7', category: 'intimacy', question: 'What is a moment we have shared that you will always remember?' },
  { id: 'int8', category: 'intimacy', question: 'How can I better support you?' },
  { id: 'int9', category: 'intimacy', question: 'What is something you are afraid to say to me?' },
  { id: 'int10', category: 'intimacy', question: 'What does intimacy mean to you?' },
  { id: 'int11', category: 'intimacy', question: 'What is a way I have hurt you that we have not fully talked about?' },
  { id: 'int12', category: 'intimacy', question: 'What do you love most about us?' },
  { id: 'int13', category: 'intimacy', question: 'What is a dream you have for our future together?' },
  { id: 'int14', category: 'intimacy', question: 'When do you feel most connected to me?' },
  { id: 'int15', category: 'intimacy', question: 'What is something you want more of from me?' },
];

export const getPromptsByCategory = (category: Category): Prompt[] => {
  return prompts.filter(p => p.category === category);
};

export const getPromptById = (id: string): Prompt | undefined => {
  return prompts.find(p => p.id === id);
};

export const getDailyPrompt = (): Prompt => {
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
  const index = dayOfYear % prompts.length;
  return prompts[index];
};
