export const HABIT_QUOTES = [
  'Small daily disciplines repeated with consistency lead to great achievements. ✨',
  'A journey of a thousand miles begins with a single step. 🌿',
  'You do not rise to the level of your goals, you fall to the level of your systems. 🌱',
  "Consistency isn't about perfection; it's about simply showing up today. 🌸",
  'Every flower blooms in its own time. Keep watering your seeds. 🌷',
  'Progress is progress, no matter how small. 🍃',
  'Motivation gets you started; habit is what keeps you going. 💫',
  'Be gentle with yourself. Growth takes patience and care. 🪴',
  "Today's actions are tomorrow's results. 🌞",
  'Even the mightiest oak tree started as a little acorn. 🌳',
  'We are what we repeatedly do. Excellence, then, is not an act, but a habit. 💎',
  'Water your seeds today so your future self can sit in the shade tomorrow. 🌺',
];

export const AVATAR_CHOICES = [
  { emoji: '🐻', label: 'Bear' },
  { emoji: '🐰', label: 'Bunny' },
  { emoji: '🐱', label: 'Cat' },
  { emoji: '🐼', label: 'Panda' },
  { emoji: '🦊', label: 'Fox' },
  { emoji: '🐨', label: 'Koala' },
  { emoji: '🌷', label: 'Flower' },
  { emoji: '🌱', label: 'Plant' },
];

export const HABIT_ICON_CHOICES = [
  { icon: '🌱', label: 'Growth', category: 'Personal' },
  { icon: '📖', label: 'Reading', category: 'Study' },
  { icon: '💻', label: 'Coding', category: 'Study' },
  { icon: '🎧', label: 'Music', category: 'Creativity' },
  { icon: '🧘', label: 'Meditation', category: 'Mindfulness' },
  { icon: '🏃', label: 'Exercise', category: 'Fitness' },
  { icon: '💧', label: 'Water', category: 'Health' },
  { icon: '🥗', label: 'Healthy Food', category: 'Health' },
  { icon: '🌙', label: 'Sleep', category: 'Health' },
  { icon: '✍️', label: 'Journaling', category: 'Mindfulness' },
  { icon: '🎨', label: 'Drawing', category: 'Creativity' },
];

export const CATEGORIES = [
  { value: 'Study', label: '📚 Study & Learning' },
  { value: 'Mindfulness', label: '🧘 Mind & Wellness' },
  { value: 'Fitness', label: '🏃 Fitness & Movement' },
  { value: 'Health', label: '🥗 Health & Nutrition' },
  { value: 'Creativity', label: '🎨 Creativity & Arts' },
  { value: 'Productivity', label: '💼 Productivity & Focus' },
  { value: 'Personal', label: '🌿 Personal Growth' },
];

export const MOOD_OPTIONS = [
  { name: 'Radiant', emoji: '🌞', label: 'Very Good', title: 'Feeling energized & bright' },
  { name: 'Gentle', emoji: '🌤️', label: 'Good', title: 'Feeling calm & positive' },
  { name: 'Peaceful', emoji: '☁️', label: 'Okay', title: 'Feeling relaxed & grounded' },
  { name: 'Tender', emoji: '🌧️', label: 'Low', title: 'Feeling soft & sensitive' },
  { name: 'Restful', emoji: '🌙', label: 'Difficult', title: 'Need some gentle rest' },
];

export function getISOFormatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getCategoryIcon(category) {
  switch (category) {
    case 'Study':
      return '📚';
    case 'Fitness':
      return '🏃';
    case 'Health':
      return '🥗';
    case 'Mindfulness':
      return '🧘';
    case 'Creativity':
      return '🎨';
    case 'Productivity':
      return '💼';
    case 'Personal':
      return '🌿';
    default:
      return '🌸';
  }
}

export function getTimeAwareGreeting(name) {
  const userName = name || 'Preeti';
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return `Good morning, ${userName}! 🌷`;
  if (hour >= 12 && hour < 17) return `Good afternoon, ${userName}! ✨`;
  if (hour >= 17 && hour < 22) return `Good evening, ${userName}! 🌙`;
  return `Rest well, ${userName}! 💤 Your little garden is resting.`;
}

export function getPlantGrowthStage(completedDays, totalDays = 21) {
  const percent = Math.round((completedDays / totalDays) * 100);
  if (percent <= 20) {
    return {
      stageNum: 1,
      title: 'Planting the Seed 🌱',
      desc: 'Your habit journey has begun! Nurture it with daily consistency.',
      img: '/images/stage1_seed.svg',
      badge: 'Stage 1: Seed',
    };
  }
  if (percent <= 40) {
    return {
      stageNum: 2,
      title: 'Taking Root 🌿',
      desc: 'First green sprout emerged! Your neural pathways are taking root.',
      img: '/images/stage2_sprout.svg',
      badge: 'Stage 2: Sprout',
    };
  }
  if (percent <= 60) {
    return {
      stageNum: 3,
      title: 'Growing Strong 🪴',
      desc: 'Lush leaves are expanding! Your habit is becoming second nature.',
      img: '/images/stage3_plant.svg',
      badge: 'Stage 3: Growing Plant',
    };
  }
  if (percent <= 80) {
    return {
      stageNum: 4,
      title: 'Budding & Blooming 🌸',
      desc: 'Vibrant flowers blooming! You are in the top tier of consistency.',
      img: '/images/stage4_flower.svg',
      badge: 'Stage 4: Blooming Flower',
    };
  }
  return {
    stageNum: 5,
    title: '21-Day Mastery Tree 🌳',
    desc: 'Magnificent tree bearing golden fruits! You have mastered this habit!',
    img: '/images/stage5_tree.svg',
    badge: 'Stage 5: Master Tree',
  };
}

export function calculateHabitMetrics(logs, todayObj) {
  const successfulLogs = (logs || [])
    .filter((l) => l.completed && l.logDate)
    .sort((a, b) => new Date(a.logDate) - new Date(b.logDate));

  const successfulDaysCount = successfulLogs.length;
  const completedDateSet = new Set(successfulLogs.map((l) => l.logDate));
  const todayISO = getISOFormatDate(todayObj);
  const isWateredToday = completedDateSet.has(todayISO);

  // Current consecutive streak
  let currentStreak = 0;
  const checkDate = new Date(todayObj);
  if (!completedDateSet.has(getISOFormatDate(checkDate))) {
    checkDate.setDate(checkDate.getDate() - 1);
  }
  while (completedDateSet.has(getISOFormatDate(checkDate))) {
    currentStreak += 1;
    checkDate.setDate(checkDate.getDate() - 1);
  }

  // Longest streak
  let longestStreak = 0;
  let tempStreak = 0;
  let prevDate = null;
  for (const log of successfulLogs) {
    const curDate = new Date(log.logDate);
    if (prevDate) {
      const diffDays = Math.round((curDate - prevDate) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        tempStreak += 1;
      } else if (diffDays > 1) {
        tempStreak = 1;
      }
    } else {
      tempStreak = 1;
    }
    if (tempStreak > longestStreak) longestStreak = tempStreak;
    prevDate = curDate;
  }

  const progressPercent = Math.min(100, Math.round((successfulDaysCount / 21) * 100));
  const remainingDays = Math.max(0, 21 - successfulDaysCount);

  return {
    successfulDaysCount,
    completedDateSet,
    isWateredToday,
    currentStreak,
    longestStreak,
    progressPercent,
    remainingDays,
  };
}
