import { GameMetadata } from '../types';

export const GAMES_LIST: GameMetadata[] = [
  {
    id: 'memory_matrix',
    title: 'Xotira Matritsasi',
    description: 'Kataklarda yongan çiroqlarni eslab qoling va xatosiz toping.',
    icon: 'Sparkles',
    color: 'from-sky-500 to-indigo-600',
    difficulty: 'qiziqarli',
    benefit: 'Fazoviy idrok, qisqa muddatli köriş xotirasi va diqqatni jamlaş',
  },
  {
    id: 'memory',
    title: 'Xotira Juftliklari',
    description: 'Yaşirilgan çiroyli kartalarni oçib, bir xil juftliklarni toping.',
    icon: 'Brain',
    color: 'from-amber-400 to-orange-500',
    difficulty: 'juda_oson',
    benefit: 'Diqqat, köriş xotirasi va sabr-toqatni rivojlantiradi',
  },
  {
    id: 'odd_one_out',
    title: 'Ortiqçasini Top',
    description: 'Qaysi narsa boşqalarga öxşamaydi? Mantiqiy fikrlab toping.',
    icon: 'HelpCircle',
    color: 'from-blue-400 to-indigo-500',
    difficulty: 'oson',
    benefit: 'Umumlaştiriş, tuşunçalarni farqlaş qobiliyatini oşiradi',
  },
  {
    id: 'sorting',
    title: "Saralaş (Joyiga Qöy)",
    description: "Har xil narsalarni turlarga ajratib, öz savatçasiga joylang.",
    icon: 'Layers',
    color: 'from-pink-500 to-rose-500',
    difficulty: 'oson',
    benefit: "Guruhlaş, mantiqiy saralaş va nozik motorikani rivojlantiradi",
  },
  {
    id: 'coloring',
    title: "Rasm Böyaş",
    description: "Rangsiz çizilgan rasmlarni turli xil yorqin ranglar bilan özingiz böyang.",
    icon: 'Palette',
    color: 'from-emerald-400 to-teal-500',
    difficulty: 'juda_oson',
    benefit: "Ijodkorlik, ranglarni ajratiş va nozik qöl harakatlarini rivojlantiradi",
  },
];

// Memory Game card sets
export const MEMORY_DECKS = {
  easy: [
    { id: '1', name: 'Quyoş', emoji: '☀️' },
    { id: '2', name: 'Olma', emoji: '🍎' },
  ],
  medium: [
    { id: '1', name: 'Quyoş', emoji: '☀️' },
    { id: '2', name: 'Olma', emoji: '🍎' },
    { id: '3', name: 'Kuçukça', emoji: '🐶' },
  ],
  standard: [
    { id: '1', name: 'Quyoş', emoji: '☀️' },
    { id: '2', name: 'Olma', emoji: '🍎' },
    { id: '3', name: 'Kuçukça', emoji: '🐶' },
    { id: '4', name: 'Koptok', emoji: '⚽' },
  ],
  hard: [
    { id: '1', name: 'Quyoş', emoji: '☀️' },
    { id: '2', name: 'Olma', emoji: '🍎' },
    { id: '3', name: 'Kuçukça', emoji: '🐶' },
    { id: '4', name: 'Koptok', emoji: '⚽' },
    { id: '5', name: 'Maşina', emoji: '🚗' },
    { id: '6', name: 'Yulduzça', emoji: '⭐' },
  ],
  expert: [
    { id: '1', name: 'Quyoş', emoji: '☀️' },
    { id: '2', name: 'Olma', emoji: '🍎' },
    { id: '3', name: 'Kuçukça', emoji: '🐶' },
    { id: '4', name: 'Koptok', emoji: '⚽' },
    { id: '5', name: 'Maşina', emoji: '🚗' },
    { id: '6', name: 'Yulduzça', emoji: '⭐' },
    { id: '7', name: 'Raketa', emoji: '🚀' },
    { id: '8', name: 'Kapalak', emoji: '🦋' },
  ],
};

// Odd one out levels
export interface OddOneOutLevel {
  id: number;
  question: string;
  voicePrompt: string;
  difficultyTier: 'easy' | 'medium' | 'hard' | 'expert';
  items: Array<{
    id: string;
    name: string;
    emoji: string;
    isOdd: boolean;
    reason: string;
  }>;
}

export const ODD_ONE_OUT_LEVELS: OddOneOutLevel[] = [
  // Tier 1: Oson (1-4)
  {
    id: 1,
    question: 'Qaysi biri MEVA EMAS?',
    voicePrompt: 'Qani toping-çi, quyidagilardan qaysi biri MEVA EMAS?',
    difficultyTier: 'easy',
    items: [
      { id: 'a', name: 'Qizil olma', emoji: '🍎', isOdd: false, reason: 'Olma — şirin meva' },
      { id: 'b', name: 'Sariq banan', emoji: '🍌', isOdd: false, reason: 'Banan — mazzali meva' },
      { id: 'c', name: 'Maşina', emoji: '🚗', isOdd: true, reason: 'Maşina — transport, u meva emas!' },
      { id: 'd', name: 'Uzum', emoji: '🍇', isOdd: false, reason: 'Uzum — meva' },
    ],
  },
  {
    id: 2,
    question: 'Qaysi biri HAYVON EMAS?',
    voicePrompt: 'Bu yerda kim hayvon emas?',
    difficultyTier: 'easy',
    items: [
      { id: 'a', name: 'Muşukça', emoji: '🐱', isOdd: false, reason: 'Muşukça — döstimiz' },
      { id: 'b', name: 'Kuçukça', emoji: '🐶', isOdd: false, reason: 'Kuçukça — hayvon' },
      { id: 'c', name: 'Kitob', emoji: '📚', isOdd: true, reason: 'Kitob — öqiş uçun buyum, hayvon emas!' },
      { id: 'd', name: 'Quyonça', emoji: '🐰', isOdd: false, reason: 'Quyonça — hayvon' },
    ],
  },
  {
    id: 3,
    question: 'Qaysi biri QIZIL EMAS?',
    voicePrompt: 'Qaysi buyum qizil rangda emas?',
    difficultyTier: 'easy',
    items: [
      { id: 'a', name: 'Yurakça', emoji: '❤️', isOdd: false, reason: 'Qizil yurak' },
      { id: 'b', name: 'Barg', emoji: '🍃', isOdd: true, reason: 'Barg yaşil rangda, qizil emas!' },
      { id: 'c', name: 'Pomidor', emoji: '🍅', isOdd: false, reason: 'Qizil pomidor' },
      { id: 'd', name: 'Qulupnay', emoji: '🍓', isOdd: false, reason: 'Qizil qulupnay' },
    ],
  },
  {
    id: 4,
    question: 'Qaysi biri UÇMAYDI?',
    voicePrompt: 'Qaysi biri osmonda uçmaydi?',
    difficultyTier: 'easy',
    items: [
      { id: 'a', name: 'Quşça', emoji: '🐦', isOdd: false, reason: 'Quşça qanot qoqib uçadi' },
      { id: 'b', name: 'Kapalak', emoji: '🦋', isOdd: false, reason: 'Kapalak uçadi' },
      { id: 'c', name: 'Samolyot', emoji: '✈️', isOdd: false, reason: 'Samolyot osmonda uçadi' },
      { id: 'd', name: 'Baliqça', emoji: '🐟', isOdd: true, reason: 'Baliqça suvda suzadi, uçmaydi!' },
    ],
  },
  // Tier 2: O'rtacha (5-8)
  {
    id: 5,
    question: 'Qaysi biri ŞIRINLIK EMAS?',
    voicePrompt: 'Qani toping-çi, qaysi biri şirinlik yoki meva emas?',
    difficultyTier: 'medium',
    items: [
      { id: 'a', name: 'Tort', emoji: '🎂', isOdd: false, reason: 'Tort — şirin taom' },
      { id: 'b', name: 'Muzqaymoq', emoji: '🍦', isOdd: false, reason: 'Muzqaymoq — şirin' },
      { id: 'c', name: 'Şokolad', emoji: '🍫', isOdd: false, reason: 'Şokolad — şirinlik' },
      { id: 'd', name: 'Piyoz', emoji: '🧅', isOdd: true, reason: 'Piyoz — aççiq sabzavot, şirinlik emas!' },
    ],
  },
  {
    id: 6,
    question: 'Qaysi biri SUVDA SUZMAYDI?',
    voicePrompt: 'Qaysi biri suv tubida yoki kölda suzmaydi?',
    difficultyTier: 'medium',
    items: [
      { id: 'a', name: 'Kit', emoji: '🐳', isOdd: false, reason: 'Kit ulkan suv hayvoni' },
      { id: 'b', name: 'Baliq', emoji: '🐠', isOdd: false, reason: 'Baliq suvda suzadi' },
      { id: 'c', name: 'Kema', emoji: '🚢', isOdd: false, reason: 'Kema suvda suzadi' },
      { id: 'd', name: 'Velosiped', emoji: '🚲', isOdd: true, reason: 'Velosiped quruqlikda yuradi, suvda suzmaydi!' },
    ],
  },
  {
    id: 7,
    question: 'Qaysi biri KIYIM EMAS?',
    voicePrompt: 'Ustimizga kiyilmaydigan buyumni toping!',
    difficultyTier: 'medium',
    items: [
      { id: 'a', name: 'Futbolka', emoji: '👕', isOdd: false, reason: 'Futbolka — kiyim' },
      { id: 'b', name: 'Köylak', emoji: '👗', isOdd: false, reason: 'Köylak — çiroyli kiyim' },
      { id: 'c', name: 'Kurtka', emoji: '🧥', isOdd: false, reason: 'Kurtka — iliq kiyim' },
      { id: 'd', name: 'Çoynak', emoji: '🫖', isOdd: true, reason: 'Çoynak — idiş, kiyim emas!' },
    ],
  },
  {
    id: 8,
    question: 'Qaysi biri UY HAYVONI EMAS?',
    voicePrompt: 'Qaysi biri örmonda yaşovçi yovvoyi yirtqiç?',
    difficultyTier: 'medium',
    items: [
      { id: 'a', name: 'Sigirvoy', emoji: '🐮', isOdd: false, reason: 'Sigir — uy hayvoni' },
      { id: 'b', name: 'Qöziçoq', emoji: '🐑', isOdd: false, reason: 'Qözi — uy hayvoni' },
      { id: 'c', name: 'Ot', emoji: '🐴', isOdd: false, reason: 'Ot — uy hayvoni' },
      { id: 'd', name: 'Yölbars', emoji: '🐯', isOdd: true, reason: 'Yölbars — yovvoyi örmon yirtqiçi!' },
    ],
  },
  // Tier 3: Qiyinroq (9-12)
  {
    id: 9,
    question: 'Qaysi biri ISIQ EMAS (SOVUQ)?',
    voicePrompt: 'Qaysi narsa muzdek va sovuq?',
    difficultyTier: 'hard',
    items: [
      { id: 'a', name: 'Quyoş', emoji: '☀️', isOdd: false, reason: 'Quyoş juda issiq' },
      { id: 'b', name: 'Olov', emoji: '🔥', isOdd: false, reason: 'Olov ötkir issiq' },
      { id: 'c', name: 'Çoy', emoji: '☕', isOdd: false, reason: 'Issiq qaynoq çoy' },
      { id: 'd', name: 'Muz parçasi', emoji: '🧊', isOdd: true, reason: 'Muz sovuq va muzdek, issiq emas!' },
      { id: 'e', name: 'Çiroq', emoji: '💡', isOdd: false, reason: 'Çiroq nuri issiqlik taratadi' },
    ],
  },
  {
    id: 10,
    question: 'Qaysi birida BURÇAK YÖQ (Dumaloq)?',
    voicePrompt: 'Qaysi şaklda burçaklar yöq?',
    difficultyTier: 'hard',
    items: [
      { id: 'a', name: 'Kvadrat', emoji: '⬛', isOdd: false, reason: 'Kvadratda 4 ta burçak bor' },
      { id: 'b', name: 'Uçburçak', emoji: '🔺', isOdd: false, reason: 'Uçburçakda 3 ta burçak bor' },
      { id: 'c', name: 'Yulduz', emoji: '⭐', isOdd: false, reason: 'Yulduzda 5 ta ötkir burçak bor' },
      { id: 'd', name: 'Doira', emoji: '⚪', isOdd: true, reason: 'Doira silliq va dumaloq, burçagi yöq!' },
      { id: 'e', name: 'Ğiştça', emoji: '🧱', isOdd: false, reason: 'Ğiştda burçaklar bor' },
    ],
  },
  {
    id: 11,
    question: 'Qaysi biri ELEKTR TALAB QILMAYDI?',
    voicePrompt: 'Tok va batareyaga ulanmaydigan asbobni toping!',
    difficultyTier: 'hard',
    items: [
      { id: 'a', name: 'Telefon', emoji: '📱', isOdd: false, reason: 'Telefon elektr bilan quvvatlanadi' },
      { id: 'b', name: 'Televizor', emoji: '📺', isOdd: false, reason: 'Televizor tok bilan işlaydi' },
      { id: 'c', name: 'Noutbuk', emoji: '💻', isOdd: false, reason: 'Noutbuk elektr bilan işlaydi' },
      { id: 'd', name: 'Bolğa', emoji: '🔨', isOdd: true, reason: 'Bolğa oddiy qöl mehnati asbobi, elektr kerakmas!' },
      { id: 'e', name: 'Muzlatgiç', emoji: '🧊', isOdd: false, reason: 'Muzlatgiç elektr bilan muzlatadi' },
    ],
  },
  {
    id: 12,
    question: 'Qaysi biri TUNDA KÖRINMAYDI?',
    voicePrompt: 'Tunda osmonda qaysi biri bölmaydi?',
    difficultyTier: 'hard',
    items: [
      { id: 'a', name: 'Yarim oy', emoji: '🌙', isOdd: false, reason: 'Oy tunda çaraqlaydi' },
      { id: 'b', name: 'Yulduzlar', emoji: '✨', isOdd: false, reason: 'Yulduzlar tunda miltillaydi' },
      { id: 'c', name: 'Boyöğli', emoji: '🦉', isOdd: false, reason: 'Boyöğli tunda uyğoq böladi' },
      { id: 'd', name: 'Qizğin Quyoş', emoji: '☀️', isOdd: true, reason: 'Quyoş faqat kunduzi porlaydi, tunda emas!' },
      { id: 'e', name: 'Körşapalak', emoji: '🦇', isOdd: false, reason: 'Körşapalak tunda uçadi' },
    ],
  },
  // Tier 4: Murakkab Mantiq (13-16)
  {
    id: 13,
    question: 'Qaysi biri SABZAVOT (Meva emas)?',
    voicePrompt: 'Qaysi biri sabzavotlar oilasiga kiradi?',
    difficultyTier: 'expert',
    items: [
      { id: 'a', name: 'Olma', emoji: '🍎', isOdd: false, reason: 'Olma — meva' },
      { id: 'b', name: 'Nok', emoji: '🍐', isOdd: false, reason: 'Nok — meva' },
      { id: 'c', name: 'Sabzi', emoji: '🥕', isOdd: true, reason: 'Sabzi — poliz sabzavoti, daraxtda ösadigan meva emas!' },
      { id: 'd', name: 'Şaftoli', emoji: '🍑', isOdd: false, reason: 'Şaftoli — meva' },
      { id: 'e', name: 'Olça', emoji: '🍒', isOdd: false, reason: 'Olça — meva' },
    ],
  },
  {
    id: 14,
    question: 'Qaysi biri QANOTLI QUŞ EMAS?',
    voicePrompt: 'Qaysi jonivor quşlar guruhiga kirmaydi?',
    difficultyTier: 'expert',
    items: [
      { id: 'a', name: 'Burgut', emoji: '🦅', isOdd: false, reason: 'Burgut — yirik quş' },
      { id: 'b', name: 'Töti', emoji: '🦜', isOdd: false, reason: 'Töti — quş' },
      { id: 'c', name: 'Oqquş', emoji: '🦢', isOdd: false, reason: 'Oqquş — gözal quş' },
      { id: 'd', name: 'Maymunça', emoji: '🐒', isOdd: true, reason: 'Maymun — sutemizuvçi jonivor, quş emas!' },
      { id: 'e', name: 'Flamingo', emoji: '🦩', isOdd: false, reason: 'Flamingo — quş' },
    ],
  },
  {
    id: 15,
    question: 'Qaysi biri OSMONDA UÇADIGAN TRANSPORT EMAS?',
    voicePrompt: 'Havoda emas, relslarda yuradigan transportni toping!',
    difficultyTier: 'expert',
    items: [
      { id: 'a', name: 'Samolyot', emoji: '✈️', isOdd: false, reason: 'Samolyot osmonda uçadi' },
      { id: 'b', name: 'Vertolyot', emoji: '🚁', isOdd: false, reason: 'Vertolyot havoda uçadi' },
      { id: 'c', name: 'Raketa', emoji: '🚀', isOdd: false, reason: 'Raketa fazoga uçadi' },
      { id: 'd', name: 'Poyezd', emoji: '🚂', isOdd: true, reason: 'Poyezd temir yölda yuradi, uçmaydi!' },
      { id: 'e', name: 'Paraşyut', emoji: '🪂', isOdd: false, reason: 'Paraşyut havoda uçadi' },
    ],
  },
  {
    id: 16,
    question: 'Qaysi biri ÖSIMLIK EMAS?',
    voicePrompt: 'Ösib unmaydigan jonsiz narsani toping!',
    difficultyTier: 'expert',
    items: [
      { id: 'a', name: 'Atirgul', emoji: '🌹', isOdd: false, reason: 'Atirgul — tirik gul' },
      { id: 'b', name: 'Daraxt', emoji: '🌳', isOdd: false, reason: 'Daraxt — ösimlik' },
      { id: 'c', name: 'Kaktus', emoji: '🌵', isOdd: false, reason: 'Kaktus — ösimlik' },
      { id: 'd', name: 'Qoyatoş', emoji: '🪨', isOdd: true, reason: 'Qoya toş — jonsiz toğ jinsi, ösimlik emas!' },
      { id: 'e', name: 'Moyçeçak', emoji: '🌼', isOdd: false, reason: 'Moyçeçak — gul' },
    ],
  },
];

// Procedural endless generator for level 17 and beyond so the game NEVER ends!
export function getOddOneOutLevel(levelIndex: number): OddOneOutLevel {
  if (levelIndex < ODD_ONE_OUT_LEVELS.length) {
    return ODD_ONE_OUT_LEVELS[levelIndex];
  }

  // Dynamic progressive endless generator
  const endlessCategories = [
    {
      theme: 'mevalar',
      question: 'Qaysi biri MEVA EMAS?',
      voice: 'Meva bölmagan narsani toping!',
      pool: [
        { name: 'Tarvuz', emoji: '🍉' },
        { name: 'Apelsin', emoji: '🍊' },
        { name: 'Limon', emoji: '🍋' },
        { name: 'Qovun', emoji: '🍈' },
        { name: 'Ananas', emoji: '🍍' },
      ],
      odds: [
        { name: 'Avtobus', emoji: '🚌', reason: 'Avtobus transport, meva emas!' },
        { name: 'Samolyot', emoji: '✈️', reason: 'Samolyot uçar texnika, meva emas!' },
        { name: 'Kreslo', emoji: '🪑', reason: 'Kreslo mebel, meva emas!' },
      ],
    },
    {
      theme: 'ranglar_yashil',
      question: 'Qaysi biri YAŞIL EMAS?',
      voice: 'Yaşil rangda bölmagan rasmni toping!',
      pool: [
        { name: 'Yaşil olma', emoji: '🍏' },
        { name: 'Barg', emoji: '🍃' },
        { name: 'Bodring', emoji: '🥒' },
        { name: 'Baqa', emoji: '🐸' },
      ],
      odds: [
        { name: 'Qizil qulupnay', emoji: '🍓', reason: 'Qulupnay qizil rangda, yaşil emas!' },
        { name: 'Sariq banan', emoji: '🍌', reason: 'Banan sariq rangda, yaşil emas!' },
      ],
    },
    {
      theme: 'kosmos_osmon',
      question: 'Qaysi biri OSMONDA EMAS?',
      voice: 'Osmonda va koinotda bölmaydigan narsani toping!',
      pool: [
        { name: 'Yulduz', emoji: '⭐' },
        { name: 'Bulut', emoji: '☁️' },
        { name: 'Kamalak', emoji: '🌈' },
        { name: 'Oy', emoji: '🌙' },
      ],
      odds: [
        { name: 'Suv osti kemasi', emoji: '🤿', reason: 'Ğavvos suv ostida böladi, osmonda emas!' },
        { name: 'Qöziqorin', emoji: '🍄', reason: 'Qöziqorin yerda ösadi, osmonda emas!' },
      ],
    },
    {
      theme: 'hasharotlar',
      question: 'Qaysi biri KIÇIK HAŞAROT EMAS?',
      voice: 'Kiçik haşarot bölmagan katta jonivorni toping!',
      pool: [
        { name: 'Çumoli', emoji: '🐜' },
        { name: 'Asalari', emoji: '🐝' },
        { name: 'Honqizi', emoji: '🐞' },
        { name: 'Kapalak', emoji: '🦋' },
      ],
      odds: [
        { name: 'Begemot', emoji: '🦛', reason: 'Begemot ulkan hayvon, haşarot emas!' },
        { name: 'Jirafa', emoji: '🦒', reason: 'Jirafa böyi uzun sutemizuvçi!' },
      ],
    },
  ];

  const catIdx = (levelIndex - ODD_ONE_OUT_LEVELS.length) % endlessCategories.length;
  const cat = endlessCategories[catIdx];
  const oddItem = cat.odds[(levelIndex * 3) % cat.odds.length];
  const poolSlice = cat.pool.slice(0, 4);

  const items = [
    ...poolSlice.map((p, idx) => ({
      id: `p-${idx}`,
      name: p.name,
      emoji: p.emoji,
      isOdd: false,
      reason: `${p.name} bu guruhga töliq mos keladi.`,
    })),
    {
      id: 'odd-item',
      name: oddItem.name,
      emoji: oddItem.emoji,
      isOdd: true,
      reason: oddItem.reason,
    },
  ];

  // Shuffle items deterministically
  for (let i = items.length - 1; i > 0; i--) {
    const j = (i * 7 + levelIndex) % (i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }

  return {
    id: levelIndex + 1,
    question: cat.question,
    voicePrompt: cat.voice,
    difficultyTier: 'expert',
    items,
  };
}

// Size comparison levels
export interface SizeCompareLevel {
  id: number;
  prompt: string;
  voicePrompt: string;
  target: 'big' | 'small';
  itemA: { name: string; emoji: string; sizeClass: string; isTarget: boolean };
  itemB: { name: string; emoji: string; sizeClass: string; isTarget: boolean };
}

export const SIZE_COMPARE_LEVELS: SizeCompareLevel[] = [
  {
    id: 1,
    prompt: 'Qaysi biri KATTA?',
    voicePrompt: 'Qani qarang, bu ikkitadan qaysi biri KATTAROQ?',
    target: 'big',
    itemA: { name: 'Katta fil', emoji: '🐘', sizeClass: 'text-8xl', isTarget: true },
    itemB: { name: 'Kiçik çumoli', emoji: '🐜', sizeClass: 'text-3xl', isTarget: false },
  },
  {
    id: 2,
    prompt: 'Qaysi biri KIÇIK?',
    voicePrompt: 'Ulardan qaysi biri KIÇIKROQ?',
    target: 'small',
    itemA: { name: 'Katta uy', emoji: '🏠', sizeClass: 'text-8xl', isTarget: false },
    itemB: { name: 'Kiçik kalit', emoji: '🔑', sizeClass: 'text-3xl', isTarget: true },
  },
  {
    id: 3,
    prompt: 'Qaysi koptok KATTAROQ?',
    voicePrompt: 'Qaysi koptok KATTAROQ körinyapti?',
    target: 'big',
    itemA: { name: 'Kiçik koptokça', emoji: '⚽', sizeClass: 'text-4xl', isTarget: false },
    itemB: { name: 'Katta koptok', emoji: '⚽', sizeClass: 'text-8xl', isTarget: true },
  },
  {
    id: 4,
    prompt: 'Qaysi meva KIÇIKROQ?',
    voicePrompt: 'Qaysi meva KIÇIKROQ?',
    target: 'small',
    itemA: { name: 'Katta tarvuz', emoji: '🍉', sizeClass: 'text-8xl', isTarget: false },
    itemB: { name: 'Kiçik olça', emoji: '🍒', sizeClass: 'text-3xl', isTarget: true },
  },
];

// Counting levels
export interface CountingLevel {
  id: number;
  itemName: string;
  emoji: string;
  count: number;
  options: number[];
  prompt: string;
}

export const COUNTING_LEVELS: CountingLevel[] = [
  { id: 1, itemName: 'Yulduzça', emoji: '⭐', count: 3, options: [2, 3, 4], prompt: 'Ekranda neçta yorqin yulduzça bor?' },
  { id: 2, itemName: 'Olma', emoji: '🍎', count: 2, options: [1, 2, 3], prompt: 'Neçta qizil olma turibdi?' },
  { id: 3, itemName: 'Ayronça/Ayiqça', emoji: '🧸', count: 1, options: [1, 2, 3], prompt: 'Neçta ayiqça ötiribdi?' },
  { id: 4, itemName: 'Maşina', emoji: '🚗', count: 4, options: [3, 4, 5], prompt: 'Neçta maşina bor? Bitta-bitta sanang!' },
  { id: 5, itemName: 'Gul', emoji: '🌸', count: 5, options: [4, 5, 6], prompt: 'Neçta çiroyli gul oçilibdi?' },
];
