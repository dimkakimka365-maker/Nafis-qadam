import { AgeGroup, getAgeGroup } from '../types';

export interface KidsQuizQuestion {
  id: string;
  question: string;
  voiceText: string;
  pictureEmoji: string;
  ageGroup: AgeGroup; // junior (3-4), middle (5-6), senior (7+)
  options: Array<{
    id: string;
    text: string;
    emoji: string;
    isCorrect: boolean;
  }>;
}

export const KIDS_TEST_QUESTIONS: KidsQuizQuestion[] = [
  // JUNIOR (3-4 yosh: sodda, faqat shakl va rasmlar, o'qish shart emas)
  {
    id: 'j1',
    ageGroup: 'junior',
    question: 'Qaysi biri MEVA?',
    voiceText: 'Qani toping-çi, qaysi biri şirin MEVA?',
    pictureEmoji: '🍎',
    options: [
      { id: '1', text: 'Olma', emoji: '🍎', isCorrect: true },
      { id: '2', text: 'Maşina', emoji: '🚗', isCorrect: false },
      { id: '3', text: 'Koptok', emoji: '⚽', isCorrect: false },
    ],
  },
  {
    id: 'j2',
    ageGroup: 'junior',
    question: 'Muşukça qaysi biri?',
    voiceText: 'Miyov-miyov deydigan Muşukça qaysi biri?',
    pictureEmoji: '🐾',
    options: [
      { id: '1', text: 'Muşukça', emoji: '🐱', isCorrect: true },
      { id: '2', text: 'Quşça', emoji: '🐦', isCorrect: false },
      { id: '3', text: 'Baliqça', emoji: '🐟', isCorrect: false },
    ],
  },
  {
    id: 'j3',
    ageGroup: 'junior',
    question: 'Qaysi biri SARIQ rangda?',
    voiceText: 'Iliq va quvnoq SARIQ quyoş qaysi biri?',
    pictureEmoji: '🟡',
    options: [
      { id: '1', text: 'Quyoş', emoji: '☀️', isCorrect: true },
      { id: '2', text: 'Barg', emoji: '🍃', isCorrect: false },
      { id: '3', text: 'Bulut', emoji: '☁️', isCorrect: false },
    ],
  },
  {
    id: 'j4',
    ageGroup: 'junior',
    question: 'Qaysi biri DUMALOQ?',
    voiceText: 'Koptokdek DUMALOQ şakl qaysi biri?',
    pictureEmoji: '⭕',
    options: [
      { id: '1', text: 'Koptok', emoji: '⚽', isCorrect: true },
      { id: '2', text: 'Quti', emoji: '📦', isCorrect: false },
      { id: '3', text: 'Kitob', emoji: '📖', isCorrect: false },
    ],
  },
  {
    id: 'j5',
    ageGroup: 'junior',
    question: 'Qaysi biri KATTAROQ?',
    voiceText: 'Qaysi hayvon ança KATTA?',
    pictureEmoji: '🐘',
    options: [
      { id: '1', text: 'Katta Fil', emoji: '🐘', isCorrect: true },
      { id: '2', text: 'Kiçik Çumoli', emoji: '🐜', isCorrect: false },
      { id: '3', text: 'Kapalakça', emoji: '🦋', isCorrect: false },
    ],
  },
  {
    id: 'j6',
    ageGroup: 'junior',
    question: 'Qaysi biri QIZIL rangda?',
    voiceText: 'Qaysi biri yorqin QIZIL rangda?',
    pictureEmoji: '🔴',
    options: [
      { id: '1', text: 'Qulupnay', emoji: '🍓', isCorrect: true },
      { id: '2', text: 'Banan', emoji: '🍌', isCorrect: false },
      { id: '3', text: 'Bodring', emoji: '🥒', isCorrect: false },
    ],
  },

  // MIDDLE (5-6 yosh: bog'cha va tayyorlov, sanash, shakllar, mantiq)
  {
    id: 'm1',
    ageGroup: 'middle',
    question: 'Neçta yulduzça bor? (⭐ ⭐ ⭐)',
    voiceText: 'Sanab köring! Neçta yulduzça bor? Bir, ikki, uç!',
    pictureEmoji: '⭐⭐⭐',
    options: [
      { id: '1', text: '3 ta', emoji: '3️⃣', isCorrect: true },
      { id: '2', text: '2 ta', emoji: '2️⃣', isCorrect: false },
      { id: '3', text: '4 ta', emoji: '4️⃣', isCorrect: false },
    ],
  },
  {
    id: 'm2',
    ageGroup: 'middle',
    question: 'Qaysi biri UÇBURÇAK?',
    voiceText: 'Uçta burçagi bor şaklni toping!',
    pictureEmoji: '📐',
    options: [
      { id: '1', text: 'Uçburçak', emoji: '🔺', isCorrect: true },
      { id: '2', text: 'Doira', emoji: '⚪', isCorrect: false },
      { id: '3', text: 'Kvadrat', emoji: '🟩', isCorrect: false },
    ],
  },
  {
    id: 'm3',
    ageGroup: 'middle',
    question: 'Qaysi biri QIŞ fasliga tegişli?',
    voiceText: 'Qor va sovuq qiş fasliga qaysi rasm mos?',
    pictureEmoji: '❄️',
    options: [
      { id: '1', text: 'Qorbobo', emoji: '☃️', isCorrect: true },
      { id: '2', text: 'Plyaj quyoşi', emoji: '🏖️', isCorrect: false },
      { id: '3', text: 'Gullar', emoji: '🌸', isCorrect: false },
    ],
  },
  {
    id: 'm4',
    ageGroup: 'middle',
    question: 'Qaysi biri guruhga mos emas?',
    voiceText: 'Uçta hayvon va bitta boşqa narsa bor. Qaysi biri ortiqça?',
    pictureEmoji: '🔍',
    options: [
      { id: '1', text: 'Vertolyot', emoji: '🚁', isCorrect: true },
      { id: '2', text: 'Kuçukça', emoji: '🐶', isCorrect: false },
      { id: '3', text: 'Ayiqça', emoji: '🐻', isCorrect: false },
    ],
  },
  {
    id: 'm5',
    ageGroup: 'middle',
    question: 'Şifokor kasalni nima bilan davolaydi?',
    voiceText: 'Şifokorga kerakli tibbiyot buyumini toping!',
    pictureEmoji: '🩺',
    options: [
      { id: '1', text: 'Dori va Termometr', emoji: '💊', isCorrect: true },
      { id: '2', text: 'Futbol töpi', emoji: '⚽', isCorrect: false },
      { id: '3', text: 'Öyinçoq maşina', emoji: '🚗', isCorrect: false },
    ],
  },
  {
    id: 'm6',
    ageGroup: 'middle',
    question: 'Beşlikni toping! (🖐️)',
    voiceText: 'Qölimizda neçta barmoq bor? Beş!',
    pictureEmoji: '🖐️',
    options: [
      { id: '1', text: '5', emoji: '5️⃣', isCorrect: true },
      { id: '2', text: '1', emoji: '1️⃣', isCorrect: false },
      { id: '3', text: '7', emoji: '7️⃣', isCorrect: false },
    ],
  },

  // SENIOR (7+ yosh: maktab davri, mantiq, fazoviy fikrlash, ketma-ketlik)
  {
    id: 's1',
    ageGroup: 'senior',
    question: 'Ketma-ketlikda keyingisi nima? 🔴 🔵 🔴 🔵 ?',
    voiceText: 'Qizil, kök, qizil, kök... Keyingi rang qaysi biri?',
    pictureEmoji: '🔴🔵',
    options: [
      { id: '1', text: 'Qizil doira', emoji: '🔴', isCorrect: true },
      { id: '2', text: 'Kök doira', emoji: '🔵', isCorrect: false },
      { id: '3', text: 'Sariq kvadrat', emoji: '🟨', isCorrect: false },
    ],
  },
  {
    id: 's2',
    ageGroup: 'senior',
    question: 'Quş havoda uçadi, baliq qayerda?',
    voiceText: 'Mantiqiy boğliqlik: Quş osmonda uçsa, baliq...',
    pictureEmoji: '🐠',
    options: [
      { id: '1', text: 'Suvda suzadi', emoji: '🌊', isCorrect: true },
      { id: '2', text: 'Daraxtda yaşaydi', emoji: '🌳', isCorrect: false },
      { id: '3', text: 'Kosmosda uçadi', emoji: '🚀', isCorrect: false },
    ],
  },
  {
    id: 's3',
    ageGroup: 'senior',
    question: 'Hisoblang: 3 + 2 = ?',
    voiceText: 'Uçta olma va yana ikkita olma. Jami neçta böladi?',
    pictureEmoji: '🍎🍎🍎 + 🍎🍎',
    options: [
      { id: '1', text: '5', emoji: '5️⃣', isCorrect: true },
      { id: '2', text: '6', emoji: '6️⃣', isCorrect: false },
      { id: '3', text: '4', emoji: '4️⃣', isCorrect: false },
    ],
  },
  {
    id: 's4',
    ageGroup: 'senior',
    question: 'Qaysi şakl fazoviy (3D kubik)?',
    voiceText: 'Qaysi biri haqiqiy uç ölçamli kubik?',
    pictureEmoji: '🎲',
    options: [
      { id: '1', text: 'Kubik', emoji: '🎲', isCorrect: true },
      { id: '2', text: 'Tekis çiziq', emoji: '➖', isCorrect: false },
      { id: '3', text: 'Nuqta', emoji: '▫️', isCorrect: false },
    ],
  },
  {
    id: 's5',
    ageGroup: 'senior',
    question: 'Quyoş şarqdan çiqsa, qayerga botadi?',
    voiceText: 'Kunning oxirida quyoş qayerga botadi?',
    pictureEmoji: '🌅',
    options: [
      { id: '1', text: 'Ğarbga', emoji: '🌇', isCorrect: true },
      { id: '2', text: 'Şimolga', emoji: '🧭', isCorrect: false },
      { id: '3', text: 'Suv ostiga', emoji: '🌊', isCorrect: false },
    ],
  },
  {
    id: 's6',
    ageGroup: 'senior',
    question: 'Qaysi biri soat va vaqtni körsatadi?',
    voiceText: 'Dars vaqtini biliş uçun nima kerak?',
    pictureEmoji: '⏰',
    options: [
      { id: '1', text: 'Soat', emoji: '⏰', isCorrect: true },
      { id: '2', text: 'Tarozu', emoji: '⚖️', isCorrect: false },
      { id: '3', text: 'Ruler / Çizğiç', emoji: '📏', isCorrect: false },
    ],
  },
  // Qo'shimcha Zukko va Qiziqarli savollar
  {
    id: 's7',
    ageGroup: 'senior',
    question: 'Qaysi biri suvni muzlatganda hosil böladi?',
    voiceText: 'Suv muzlaganda nima paydo böladi?',
    pictureEmoji: '❄️',
    options: [
      { id: '1', text: 'Muz', emoji: '🧊', isCorrect: true },
      { id: '2', text: 'Buğ', emoji: '💨', isCorrect: false },
      { id: '3', text: 'Olov', emoji: '🔥', isCorrect: false },
    ],
  },
  {
    id: 's8',
    ageGroup: 'senior',
    question: 'Qaysi transport faqat temir yölda yuradi?',
    voiceText: 'Relslar ustida qaysi maşina yuradi?',
    pictureEmoji: '🛤️',
    options: [
      { id: '1', text: 'Poyezd', emoji: '🚆', isCorrect: true },
      { id: '2', text: 'Avtobus', emoji: '🚌', isCorrect: false },
      { id: '3', text: 'Taksi', emoji: '🚕', isCorrect: false },
    ],
  },
  {
    id: 's9',
    ageGroup: 'senior',
    question: 'Quyoş botgaç, osmonda nimalar porlaydi?',
    voiceText: 'Keçasi qoronğuda osmonda nimalar körinadi?',
    pictureEmoji: '🌌',
    options: [
      { id: '1', text: 'Yulduzlar', emoji: '✨', isCorrect: true },
      { id: '2', text: 'Quyoş', emoji: '☀️', isCorrect: false },
      { id: '3', text: 'Kamalak', emoji: '🌈', isCorrect: false },
    ],
  },
  {
    id: 's10',
    ageGroup: 'senior',
    question: 'Bir haftada neça kun bor?',
    voiceText: 'Duşanbadan yakşangagaça neça kun?',
    pictureEmoji: '📅',
    options: [
      { id: '1', text: '7 kun', emoji: '7️⃣', isCorrect: true },
      { id: '2', text: '5 kun', emoji: '5️⃣', isCorrect: false },
      { id: '3', text: '10 kun', emoji: '🔟', isCorrect: false },
    ],
  },
];

export function getQuestionsForAge(age: number): KidsQuizQuestion[] {
  const group = getAgeGroup(age);
  const matched = KIDS_TEST_QUESTIONS.filter((q) => q.ageGroup === group);
  return matched.length > 0 ? matched : KIDS_TEST_QUESTIONS.slice(0, 6);
}

// Progressive endless quiz question selector: starts tailored to age, and climbs up continuously!
export function getEndlessQuizQuestion(index: number, initialAge: number = 4): KidsQuizQuestion {
  // Ordered from easiest to hardest
  const allOrdered: KidsQuizQuestion[] = [
    ...KIDS_TEST_QUESTIONS.filter((q) => q.ageGroup === 'junior'),
    ...KIDS_TEST_QUESTIONS.filter((q) => q.ageGroup === 'middle'),
    ...KIDS_TEST_QUESTIONS.filter((q) => q.ageGroup === 'senior'),
  ];

  if (index < allOrdered.length) {
    return allOrdered[index];
  }

  // Procedural generator for endless questions after pool is exhausted
  const endlessRiddles = [
    {
      q: 'Qaysi biri meva?',
      v: 'Şirin va vitaminli meva qaysi biri?',
      emoji: '🍓',
      correct: { text: 'Qulupnay', emoji: '🍓' },
      wrongs: [{ text: 'Ğişt', emoji: '🧱' }, { text: 'Qoşiq', emoji: '🥄' }],
    },
    {
      q: 'Qaysi biri osmonda uçadi?',
      v: 'Qanot qoqib osmonda parvoz qiluvçini toping!',
      emoji: '🦅',
      correct: { text: 'Burgut', emoji: '🦅' },
      wrongs: [{ text: 'Muşuk', emoji: '🐱' }, { text: 'Velosiped', emoji: '🚲' }],
    },
    {
      q: 'Qaysi biri suvda suzadi?',
      v: 'Dengiz va okeanda kim yaşaydi?',
      emoji: '🐬',
      correct: { text: 'Delfin', emoji: '🐬' },
      wrongs: [{ text: 'Ayiqça', emoji: '🐻' }, { text: 'Samolyot', emoji: '✈️' }],
    },
    {
      q: 'Qaysi biri yoruğlik beradi?',
      v: 'Xonani yoki olamni yoritadigan narsa qaysi biri?',
      emoji: '💡',
      correct: { text: 'Çiroq', emoji: '💡' },
      wrongs: [{ text: 'Yostiq', emoji: '🛏️' }, { text: 'Stakan', emoji: '🥛' }],
    },
  ];

  const riddle = endlessRiddles[(index - allOrdered.length) % endlessRiddles.length];
  const options = [
    { id: '1', text: riddle.correct.text, emoji: riddle.correct.emoji, isCorrect: true },
    { id: '2', text: riddle.wrongs[0].text, emoji: riddle.wrongs[0].emoji, isCorrect: false },
    { id: '3', text: riddle.wrongs[1].text, emoji: riddle.wrongs[1].emoji, isCorrect: false },
  ];

  // Deterministically shuffle
  for (let i = options.length - 1; i > 0; i--) {
    const j = (i * 3 + index) % (i + 1);
    [options[i], options[j]] = [options[j], options[i]];
  }

  return {
    id: `endless-${index}`,
    ageGroup: 'senior',
    question: riddle.q,
    voiceText: riddle.v,
    pictureEmoji: riddle.emoji,
    options,
  };
}
