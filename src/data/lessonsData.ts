export interface PictureCard {
  id: string;
  name: string;
  emoji: string;
  voice: string;
  category: 'colors' | 'animals' | 'shapes' | 'numbers' | 'fruits' | 'birds' | 'words';
  colorBg: string;
  borderColor: string;
  cardBgHex?: string;
  cardShadowHex?: string;
  textShadowHex?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  translations?: {
    uz: {
      name: string;
      voice: string;
      description?: string;
      examples?: Array<{ name: string; emoji: string }>;
    };
    ru: {
      name: string;
      voice: string;
      description?: string;
      examples?: Array<{ name: string; emoji: string }>;
    };
    en: {
      name: string;
      voice: string;
      description?: string;
      examples?: Array<{ name: string; emoji: string }>;
    };
  };
  detailItems?: Array<{
    name: string;
    emoji: string;
    voice: string;
  }>;
}

export const PICTURE_CATEGORIES = [
  { id: 'all', name: 'Barçasi', emoji: '🌟', color: 'from-amber-400 to-orange-500' },
  { id: 'shapes', name: 'Şakllar (3 tilda)', emoji: '📐', color: 'from-blue-400 to-indigo-500' },
  { id: 'numbers', name: 'Sonlar (Çeksiz)', emoji: '🔢', color: 'from-purple-400 to-violet-500' },
  { id: 'colors', name: 'Ranglar', emoji: '🎨', color: 'from-rose-400 to-pink-500' },
  { id: 'birds', name: 'Quşlar', emoji: '🦅', color: 'from-sky-400 to-blue-500' },
  { id: 'fruits', name: 'Mevalar', emoji: '🍎', color: 'from-amber-400 to-yellow-500' },
  { id: 'words', name: 'Katta sözlar', emoji: '📖', color: 'from-emerald-400 to-teal-500' },
];

export const PICTURE_LESSONS: PictureCard[] = [
  // RANGLAR (1-4)
  {
    id: 'c-red',
    name: 'Qizil',
    emoji: '🔴',
    voice: 'Qizil rang! Qizil olma, qizil qulupnay!',
    category: 'colors',
    colorBg: 'bg-rose-100/90 text-rose-800',
    borderColor: 'border-rose-400',
    cardBgHex: '#FF5376',
    cardShadowHex: '#D92348',
    textShadowHex: '#8A0D26',
    detailItems: [
      { name: 'Olma', emoji: '🍎', voice: 'Qizil olma!' },
      { name: 'Qulupnay', emoji: '🍓', voice: 'Şirin qulupnay!' },
      { name: 'Yurakça', emoji: '❤️', voice: 'Qizil yurakça!' },
      { name: 'Maşina', emoji: '🚗', voice: 'Qizil maşina!' },
    ],
  },
  {
    id: 'c-yellow',
    name: 'Sariq',
    emoji: '🟡',
    voice: 'Sariq rang! Iliq quyoş va şirin banan!',
    category: 'colors',
    colorBg: 'bg-amber-100/90 text-amber-900',
    borderColor: 'border-amber-400',
    cardBgHex: '#FFBE26',
    cardShadowHex: '#D49206',
    textShadowHex: '#8A5900',
    detailItems: [
      { name: 'Quyoş', emoji: '☀️', voice: 'Sariq quyoş!' },
      { name: 'Banan', emoji: '🍌', voice: 'Sariq banan!' },
      { name: 'Jöja', emoji: '🐥', voice: 'Sariq jöjaça!' },
      { name: 'Limon', emoji: '🍋', voice: 'Sariq limon!' },
    ],
  },
  {
    id: 'c-green',
    name: 'Yaşil',
    emoji: '🟢',
    voice: 'Yaşil rang! Daraxt bargi va sakrovçi baqa!',
    category: 'colors',
    colorBg: 'bg-emerald-100/90 text-emerald-900',
    borderColor: 'border-emerald-400',
    cardBgHex: '#54D66E',
    cardShadowHex: '#24A640',
    textShadowHex: '#0F5E22',
    detailItems: [
      { name: 'Barg', emoji: '🍃', voice: 'Yaşil barg!' },
      { name: 'Baqa', emoji: '🐸', voice: 'Yaşil baqa: Vaq-vaq!' },
      { name: 'Bodring', emoji: '🥒', voice: 'Yaşil bodring!' },
      { name: 'Arça', emoji: '🌲', voice: 'Yaşil arça!' },
    ],
  },
  {
    id: 'c-blue',
    name: 'Kök',
    emoji: '🔵',
    voice: 'Kök rang! Moviy osmon va suv tomçisi!',
    category: 'colors',
    colorBg: 'bg-blue-100/90 text-blue-900',
    borderColor: 'border-blue-400',
    cardBgHex: '#388DFF',
    cardShadowHex: '#1764D1',
    textShadowHex: '#0D3D8A',
    detailItems: [
      { name: 'Osmon', emoji: '🌤️', voice: 'Moviy osmon!' },
      { name: 'Suv', emoji: '💧', voice: 'Toza suv tomçisi!' },
      { name: 'Koptok', emoji: '⚽', voice: 'Kök koptok!' },
      { name: 'Kitob', emoji: '📘', voice: 'Kök kitob!' },
    ],
  },

  // HAYVONLAR (5-8)
  {
    id: 'a-cat',
    name: 'Muşukça',
    emoji: '🐱',
    voice: 'Muşukça: Miyov, miyov!',
    category: 'animals',
    colorBg: 'bg-indigo-100/90 text-indigo-900',
    borderColor: 'border-indigo-400',
    cardBgHex: '#6366F1',
    cardShadowHex: '#4338CA',
    textShadowHex: '#312E81',
    detailItems: [
      { name: 'Miyov', emoji: '🐾', voice: 'Miyov-miyov!' },
      { name: 'Sut içadi', emoji: '🥛', voice: 'Muşukça sut içadi!' },
    ],
  },
  {
    id: 'a-dog',
    name: 'Kuçukça',
    emoji: '🐶',
    voice: 'Kuçukça: Vov, vov!',
    category: 'animals',
    colorBg: 'bg-cyan-100/90 text-cyan-900',
    borderColor: 'border-cyan-400',
    cardBgHex: '#06B6D4',
    cardShadowHex: '#0891B2',
    textShadowHex: '#164E63',
    detailItems: [
      { name: 'Vov-vov', emoji: '🎾', voice: 'Vov-vov!' },
      { name: 'Döstimiz', emoji: '🦴', voice: 'Sodiq döstimiz!' },
    ],
  },
  {
    id: 'a-cow',
    name: 'Sigir',
    emoji: '🐮',
    voice: 'Sigir: Muuu!',
    category: 'animals',
    colorBg: 'bg-rose-100/90 text-rose-900',
    borderColor: 'border-rose-400',
    cardBgHex: '#F43F5E',
    cardShadowHex: '#E11D48',
    textShadowHex: '#881337',
    detailItems: [
      { name: 'Muuu', emoji: '🥛', voice: 'Muuu! Foydali sut beradi!' },
      { name: 'Öt yeydi', emoji: '🌿', voice: 'Mazzali kökat yeydi!' },
    ],
  },
  {
    id: 'a-sheep',
    name: 'Qöziçoq',
    emoji: '🐑',
    voice: 'Qöziçoq: Beee!',
    category: 'animals',
    colorBg: 'bg-fuchsia-100/90 text-fuchsia-900',
    borderColor: 'border-fuchsia-400',
    cardBgHex: '#D946EF',
    cardShadowHex: '#C026D3',
    textShadowHex: '#701A75',
    detailItems: [
      { name: 'Beee', emoji: '☁️', voice: 'Beee! Paxtadek yumşoq!' },
    ],
  },
  {
    id: 'a-elephant',
    name: 'Katta Fil',
    emoji: '🐘',
    voice: 'Katta filvoy! Uning uzun xartumi bor: Tuuu!',
    category: 'animals',
    colorBg: 'bg-purple-100/90 text-purple-900',
    borderColor: 'border-purple-400',
    cardBgHex: '#8B5CF6',
    cardShadowHex: '#6D28D9',
    textShadowHex: '#4C1D95',
    detailItems: [
      { name: 'Xartum', emoji: '💧', voice: 'Suv purkaydi!' },
      { name: 'Kuçli', emoji: '🌿', voice: 'Kuçli va mehribon filvoy!' },
    ],
  },
  {
    id: 'a-lion',
    name: 'Jasur Arslon',
    emoji: '🦁',
    voice: 'Arslon: Rrrr! Örmon podşosi!',
    category: 'animals',
    colorBg: 'bg-sky-100/90 text-sky-900',
    borderColor: 'border-sky-400',
    cardBgHex: '#0EA5E9',
    cardShadowHex: '#0284C7',
    textShadowHex: '#0369A1',
    detailItems: [
      { name: 'Rrrr', emoji: '👑', voice: 'Rrrr! Hayvonlar şohi!' },
    ],
  },
  {
    id: 'a-monkey',
    name: 'Quvnoq Maymun',
    emoji: '🐒',
    voice: 'Maymunça: U-a-a! Bananlarni yaxşi köradi!',
    category: 'animals',
    colorBg: 'bg-emerald-100/90 text-emerald-900',
    borderColor: 'border-emerald-400',
    cardBgHex: '#10B981',
    cardShadowHex: '#059669',
    textShadowHex: '#064E3B',
    detailItems: [
      { name: 'Banan', emoji: '🍌', voice: 'Banan yeydi!' },
      { name: 'Sakraydi', emoji: '🌴', voice: 'Daraxtdan daraxtga sakraydi!' },
    ],
  },
  {
    id: 'a-penguin',
    name: 'Mitti Pingvin',
    emoji: '🐧',
    voice: 'Mitti pingvin! Muz ustida quvnoq sirpanadi!',
    category: 'animals',
    colorBg: 'bg-amber-100/90 text-amber-900',
    borderColor: 'border-amber-400',
    cardBgHex: '#F59E0B',
    cardShadowHex: '#D97706',
    textShadowHex: '#78350F',
    detailItems: [
      { name: 'Muzdek', emoji: '❄️', voice: 'Muz ustida quvnoq!' },
    ],
  },

  // SHAKLLAR (9-12 + bonus)
  {
    id: 's-circle',
    name: 'Doira (Dumaloq)',
    emoji: '⭕',
    voice: 'Dumaloq doira! Koptok va quyoş!',
    category: 'shapes',
    colorBg: 'bg-indigo-100/90 text-indigo-900',
    borderColor: 'border-indigo-400',
    cardBgHex: '#9784FF',
    cardShadowHex: '#6650D9',
    textShadowHex: '#3A2891',
    detailItems: [
      { name: 'Koptok', emoji: '⚽', voice: 'Dumaloq koptok!' },
      { name: 'Quyoş', emoji: '☀️', voice: 'Dumaloq quyoş!' },
      { name: 'Tanga', emoji: '🪙', voice: 'Dumaloq tanga!' },
    ],
  },
  {
    id: 's-square',
    name: 'Kvadrat',
    emoji: '🟩',
    voice: 'Kvadrat! Quti va deraza!',
    category: 'shapes',
    colorBg: 'bg-emerald-100/90 text-emerald-900',
    borderColor: 'border-emerald-400',
    cardBgHex: '#40D498',
    cardShadowHex: '#1EA66D',
    textShadowHex: '#0D613E',
    detailItems: [
      { name: 'Quti', emoji: '🎁', voice: 'Kvadrat sovğa qutisi!' },
      { name: 'Deraza', emoji: '🪟', voice: 'Kvadrat deraza!' },
    ],
  },
  {
    id: 's-triangle',
    name: 'Uçburçak',
    emoji: '🔺',
    voice: 'Uçburçak! Pissa bölagi va piramida!',
    category: 'shapes',
    colorBg: 'bg-rose-100/90 text-rose-900',
    borderColor: 'border-rose-400',
    cardBgHex: '#FF9CBA',
    cardShadowHex: '#D46383',
    textShadowHex: '#7D1B36',
    detailItems: [
      { name: 'Pissa', emoji: '🍕', voice: 'Uçburçak pissa!' },
      { name: 'Çodir', emoji: '⛺', voice: 'Uçburçak çodir!' },
    ],
  },
  {
    id: 's-star',
    name: 'Yulduzça',
    emoji: '⭐',
    voice: 'Yorqin yulduzça!',
    category: 'shapes',
    colorBg: 'bg-amber-100/90 text-amber-900',
    borderColor: 'border-amber-400',
    cardBgHex: '#FFB82E',
    cardShadowHex: '#D18A08',
    textShadowHex: '#784A00',
    detailItems: [
      { name: 'Yulduz', emoji: '🌟', voice: 'Osmondagi yulduz!' },
    ],
  },
  {
    id: 's-heart',
    name: 'Yurakça',
    emoji: '💖',
    voice: 'Sehrli yurakça! Mehr va muhabbat timsoli!',
    category: 'shapes',
    colorBg: 'bg-rose-100/90 text-rose-900',
    borderColor: 'border-rose-400',
    cardBgHex: '#F43F5E',
    cardShadowHex: '#BE123C',
    textShadowHex: '#881337',
    detailItems: [
      { name: 'Mehr', emoji: '❤️', voice: 'Şirin mehr!' },
    ],
  },
  {
    id: 's-diamond',
    name: 'Romb (Olmos)',
    emoji: '🔷',
    voice: 'Yaltiroq romb va qimmatbaho olmos şakli!',
    category: 'shapes',
    colorBg: 'bg-cyan-100/90 text-cyan-900',
    borderColor: 'border-cyan-400',
    cardBgHex: '#06B6D4',
    cardShadowHex: '#0891B2',
    textShadowHex: '#164E63',
    detailItems: [
      { name: 'Olmos', emoji: '💎', voice: 'Yaltiroq romb!' },
    ],
  },

  // SONLAR (1-10)
  {
    id: 'n-1',
    name: 'Bir (1)',
    emoji: '1️⃣',
    voice: 'Bir! Bitta quyoş!',
    category: 'numbers',
    colorBg: 'bg-sky-100/90 text-sky-900',
    borderColor: 'border-sky-400',
    cardBgHex: '#0EA5E9',
    cardShadowHex: '#0284C7',
    textShadowHex: '#0C4A6E',
    detailItems: [
      { name: '1 Quyoş', emoji: '☀️', voice: 'Bitta quyoş!' },
    ],
  },
  {
    id: 'n-2',
    name: 'Ikki (2)',
    emoji: '2️⃣',
    voice: 'Ikki! Ikkita köz!',
    category: 'numbers',
    colorBg: 'bg-amber-100/90 text-amber-900',
    borderColor: 'border-amber-400',
    cardBgHex: '#F59E0B',
    cardShadowHex: '#D97706',
    textShadowHex: '#78350F',
    detailItems: [
      { name: '2 Köz', emoji: '👀', voice: 'Ikkita köz!' },
      { name: '2 Olma', emoji: '🍎🍎', voice: 'Ikkita olma!' },
    ],
  },
  {
    id: 'n-3',
    name: 'Uç (3)',
    emoji: '3️⃣',
    voice: 'Uç! Uçta yulduzça!',
    category: 'numbers',
    colorBg: 'bg-emerald-100/90 text-emerald-900',
    borderColor: 'border-emerald-400',
    cardBgHex: '#10B981',
    cardShadowHex: '#059669',
    textShadowHex: '#064E3B',
    detailItems: [
      { name: '3 Yulduz', emoji: '⭐⭐⭐', voice: 'Uçta yulduzça!' },
    ],
  },
  {
    id: 'n-4',
    name: 'Tört (4)',
    emoji: '4️⃣',
    voice: 'Tört! Maşinaning 4 ta ğildiragi!',
    category: 'numbers',
    colorBg: 'bg-purple-100/90 text-purple-900',
    borderColor: 'border-purple-400',
    cardBgHex: '#8B5CF6',
    cardShadowHex: '#7C3AED',
    textShadowHex: '#4C1D95',
    detailItems: [
      { name: '4 Ğildirak', emoji: '🚗', voice: 'Törtta ğildirak!' },
    ],
  },
  {
    id: 'n-5',
    name: 'Beş (5)',
    emoji: '5️⃣',
    voice: 'Beş! Bir qölda beşta barmoq!',
    category: 'numbers',
    colorBg: 'bg-pink-100/90 text-pink-900',
    borderColor: 'border-pink-400',
    cardBgHex: '#EC4899',
    cardShadowHex: '#DB2777',
    textShadowHex: '#831843',
    detailItems: [
      { name: '5 Barmoq', emoji: '🖐️', voice: 'Beşta barmoq!' },
    ],
  },
  {
    id: 'n-6',
    name: 'Olti (6)',
    emoji: '6️⃣',
    voice: 'Olti! Oltita kapalak!',
    category: 'numbers',
    colorBg: 'bg-orange-100/90 text-orange-900',
    borderColor: 'border-orange-400',
    cardBgHex: '#F97316',
    cardShadowHex: '#EA580C',
    textShadowHex: '#7C2D12',
    detailItems: [
      { name: '6 Kapalak', emoji: '🦋', voice: 'Oltita çiroyli kapalak!' },
    ],
  },
  {
    id: 'n-7',
    name: 'Yetti (7)',
    emoji: '7️⃣',
    voice: 'Yetti! Kamalakning 7 ta rangi!',
    category: 'numbers',
    colorBg: 'bg-cyan-100/90 text-cyan-900',
    borderColor: 'border-cyan-400',
    cardBgHex: '#06B6D4',
    cardShadowHex: '#0891B2',
    textShadowHex: '#164E63',
    detailItems: [
      { name: '7 Rang', emoji: '🌈', voice: 'Kamalakning yettita rangi!' },
    ],
  },
  {
    id: 'n-8',
    name: 'Sakkiz (8)',
    emoji: '8️⃣',
    voice: 'Sakkiz! Sakkizoyoqning sakkiz oyoği!',
    category: 'numbers',
    colorBg: 'bg-fuchsia-100/90 text-fuchsia-900',
    borderColor: 'border-fuchsia-400',
    cardBgHex: '#D946EF',
    cardShadowHex: '#C026D3',
    textShadowHex: '#701A75',
    detailItems: [
      { name: '8 Oyoq', emoji: '🐙', voice: 'Sakkizta oyoqça!' },
    ],
  },
  {
    id: 'n-9',
    name: 'Töqqiz (9)',
    emoji: '9️⃣',
    voice: 'Töqqiz! Töqqizta şarik!',
    category: 'numbers',
    colorBg: 'bg-indigo-100/90 text-indigo-900',
    borderColor: 'border-indigo-400',
    cardBgHex: '#6366F1',
    cardShadowHex: '#4F46E5',
    textShadowHex: '#312E81',
    detailItems: [
      { name: '9 Şar', emoji: '🎈', voice: 'Töqqizta havo şari!' },
    ],
  },
  {
    id: 'n-10',
    name: 'Ön (10)',
    emoji: '🔟',
    voice: 'Ön! Ikkita qölda önta barmoq!',
    category: 'numbers',
    colorBg: 'bg-yellow-100/90 text-yellow-900',
    borderColor: 'border-yellow-400',
    cardBgHex: '#EAB308',
    cardShadowHex: '#CA8A04',
    textShadowHex: '#713F12',
    detailItems: [
      { name: '10 Barmoq', emoji: '🙌', voice: 'Önta baxtli barmoqça!' },
    ],
  },

  // MEVALAR
  {
    id: 'f-apple',
    name: 'Olma',
    emoji: '🍎',
    voice: 'Şirin qizil olma!',
    category: 'fruits',
    colorBg: 'bg-rose-100/90 text-rose-900',
    borderColor: 'border-rose-400',
    cardBgHex: '#FF4D6D',
    cardShadowHex: '#C9184A',
    textShadowHex: '#800F2F',
    detailItems: [
      { name: 'Mazzali', emoji: '🍎', voice: 'Şirin qizil olma!' },
    ],
  },
  {
    id: 'f-banana',
    name: 'Banan',
    emoji: '🍌',
    voice: 'Mazzali sariq banan!',
    category: 'fruits',
    colorBg: 'bg-amber-100/90 text-amber-900',
    borderColor: 'border-amber-400',
    cardBgHex: '#FFB703',
    cardShadowHex: '#FB8500',
    textShadowHex: '#9A4C00',
    detailItems: [
      { name: 'Sariq', emoji: '🍌', voice: 'Iliq quyoşli banan!' },
    ],
  },
  {
    id: 'f-watermelon',
    name: 'Tarvuz',
    emoji: '🍉',
    voice: 'Katta şirin tarvuz!',
    category: 'fruits',
    colorBg: 'bg-emerald-100/90 text-emerald-900',
    borderColor: 'border-emerald-400',
    cardBgHex: '#2EC4B6',
    cardShadowHex: '#0E9587',
    textShadowHex: '#065F56',
    detailItems: [
      { name: 'Muzdek', emoji: '🍉', voice: 'Muzdek qizil tarvuz!' },
    ],
  },
  {
    id: 'f-grape',
    name: 'Uzum',
    emoji: '🍇',
    voice: 'Totli uzum!',
    category: 'fruits',
    colorBg: 'bg-purple-100/90 text-purple-900',
    borderColor: 'border-purple-400',
    cardBgHex: '#8338EC',
    cardShadowHex: '#5A189A',
    textShadowHex: '#3C096C',
    detailItems: [
      { name: 'Şingil', emoji: '🍇', voice: 'Şirin uzum!' },
    ],
  },
  {
    id: 'f-strawberry',
    name: 'Qulupnay',
    emoji: '🍓',
    voice: 'Xuşböy qizil qulupnay!',
    category: 'fruits',
    colorBg: 'bg-rose-100/90 text-rose-900',
    borderColor: 'border-rose-400',
    cardBgHex: '#FF5E7E',
    cardShadowHex: '#D81159',
    textShadowHex: '#8F0B3A',
    detailItems: [
      { name: 'Şirin', emoji: '🍓', voice: 'Mazzali qulupnay!' },
    ],
  },
  {
    id: 'f-orange',
    name: 'Apelsin',
    emoji: '🍊',
    voice: 'Sersuv va foydali apelsin!',
    category: 'fruits',
    colorBg: 'bg-orange-100/90 text-orange-900',
    borderColor: 'border-orange-400',
    cardBgHex: '#FB8500',
    cardShadowHex: '#D95D00',
    textShadowHex: '#7A3400',
    detailItems: [
      { name: 'Vitamin', emoji: '🍊', voice: 'Vitaminlarga boy apelsin!' },
    ],
  },
  {
    id: 'f-pineapple',
    name: 'Ananas',
    emoji: '🍍',
    voice: 'Tropik sehrli ananas!',
    category: 'fruits',
    colorBg: 'bg-amber-100/90 text-amber-900',
    borderColor: 'border-amber-400',
    cardBgHex: '#FFB703',
    cardShadowHex: '#CC8A00',
    textShadowHex: '#7A5200',
    detailItems: [
      { name: 'Tropik', emoji: '🍍', voice: 'Tropik ananas!' },
    ],
  },
];
