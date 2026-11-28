export interface SortingCategory {
  id: string;
  title: string;
  emoji: string;
  bgGradient: string;
  borderHex: string;
  shadowHex: string;
  badgeBg: string;
  textColor: string;
  voiceLabel: string;
}

export interface SortingItem {
  id: string;
  name: string;
  emoji: string;
  categoryId: string;
}

export interface SortingLevel {
  id: number;
  title: string;
  voicePrompt: string;
  difficulty: 'oson' | 'ortacha' | 'qiyin' | 'chempion';
  categories: SortingCategory[];
  items: SortingItem[];
}

export const SORTING_CATEGORIES: Record<string, SortingCategory> = {
  mevalar: {
    id: 'mevalar',
    title: 'Mevalar',
    emoji: '🍎',
    bgGradient: 'from-rose-400 to-red-500',
    borderHex: '#FCA5A5',
    shadowHex: '#BE123C',
    badgeBg: 'bg-rose-100 text-rose-800',
    textColor: 'text-white',
    voiceLabel: 'mevalar savatchasi',
  },
  sabzavotlar: {
    id: 'sabzavotlar',
    title: 'Sabzavotlar',
    emoji: '🥕',
    bgGradient: 'from-emerald-400 to-green-600',
    borderHex: '#86EFAC',
    shadowHex: '#15803D',
    badgeBg: 'bg-emerald-100 text-emerald-800',
    textColor: 'text-white',
    voiceLabel: 'sabzavotlar savatchasi',
  },
  hayvonlar: {
    id: 'hayvonlar',
    title: 'Hayvonlar',
    emoji: '🐶',
    bgGradient: 'from-amber-400 to-orange-500',
    borderHex: '#FDE68A',
    shadowHex: '#C2410C',
    badgeBg: 'bg-amber-100 text-amber-800',
    textColor: 'text-white',
    voiceLabel: 'hayvonlar uychasi',
  },
  transport: {
    id: 'transport',
    title: 'Transport',
    emoji: '🚗',
    bgGradient: 'from-sky-400 to-blue-600',
    borderHex: '#93C5FD',
    shadowHex: '#1D4ED8',
    badgeBg: 'bg-sky-100 text-sky-800',
    textColor: 'text-white',
    voiceLabel: 'transportlar garaji',
  },
  uchadiganlar: {
    id: 'uchadiganlar',
    title: 'Uchadiganlar',
    emoji: '🕊️',
    bgGradient: 'from-cyan-400 to-sky-500',
    borderHex: '#A5F3FC',
    shadowHex: '#0369A1',
    badgeBg: 'bg-cyan-100 text-cyan-800',
    textColor: 'text-white',
    voiceLabel: 'osmon savatchasi',
  },
  suv_olami: {
    id: 'suv_olami',
    title: 'Suv olami',
    emoji: '🐟',
    bgGradient: 'from-blue-500 to-indigo-600',
    borderHex: '#93C5FD',
    shadowHex: '#3730A3',
    badgeBg: 'bg-blue-100 text-blue-800',
    textColor: 'text-white',
    voiceLabel: 'dengiz savatchasi',
  },
  qish: {
    id: 'qish',
    title: 'Qish narsalari',
    emoji: '❄️',
    bgGradient: 'from-indigo-400 to-blue-600',
    borderHex: '#C7D2FE',
    shadowHex: '#3730A3',
    badgeBg: 'bg-indigo-100 text-indigo-800',
    textColor: 'text-white',
    voiceLabel: 'qish sandiqchasi',
  },
  yoz: {
    id: 'yoz',
    title: 'Yoz narsalari',
    emoji: '☀️',
    bgGradient: 'from-yellow-400 to-amber-500',
    borderHex: '#FDE047',
    shadowHex: '#B45309',
    badgeBg: 'bg-yellow-100 text-yellow-800',
    textColor: 'text-white',
    voiceLabel: 'yoz savatchasi',
  },
  qushlar: {
    id: 'qushlar',
    title: 'Qushlar',
    emoji: '🦜',
    bgGradient: 'from-teal-400 to-emerald-600',
    borderHex: '#99F6E4',
    shadowHex: '#0F766E',
    badgeBg: 'bg-teal-100 text-teal-800',
    textColor: 'text-white',
    voiceLabel: 'qushlar inichasi',
  },
  hasharotlar: {
    id: 'hasharotlar',
    title: 'Hasharotlar',
    emoji: '🦋',
    bgGradient: 'from-lime-400 to-green-500',
    borderHex: '#BEF264',
    shadowHex: '#4D7C0F',
    badgeBg: 'bg-lime-100 text-lime-800',
    textColor: 'text-white',
    voiceLabel: 'hasharotlar gullari',
  },
  maktab: {
    id: 'maktab',
    title: 'Maktab buyumlari',
    emoji: '🎒',
    bgGradient: 'from-violet-500 to-purple-600',
    borderHex: '#DDD6FE',
    shadowHex: '#5B21B6',
    badgeBg: 'bg-violet-100 text-violet-800',
    textColor: 'text-white',
    voiceLabel: 'maktab sumkasi',
  },
  oyinchoqlar: {
    id: 'oyinchoqlar',
    title: "O'yinchoqlar",
    emoji: '🧸',
    bgGradient: 'from-pink-400 to-rose-500',
    borderHex: '#FBCFE8',
    shadowHex: '#BE185D',
    badgeBg: 'bg-pink-100 text-pink-800',
    textColor: 'text-white',
    voiceLabel: "o'yinchoqlar qutisi",
  },
  shirinliklar: {
    id: 'shirinliklar',
    title: 'Shirinliklar',
    emoji: '🧁',
    bgGradient: 'from-fuchsia-400 to-pink-600',
    borderHex: '#F5D0FE',
    shadowHex: '#9D174D',
    badgeBg: 'bg-fuchsia-100 text-fuchsia-800',
    textColor: 'text-white',
    voiceLabel: 'shirinliklar likopchasi',
  },
  kosmos: {
    id: 'kosmos',
    title: 'Kosmos',
    emoji: '🪐',
    bgGradient: 'from-purple-600 to-indigo-800',
    borderHex: '#D8B4FE',
    shadowHex: '#3B0764',
    badgeBg: 'bg-purple-100 text-purple-800',
    textColor: 'text-white',
    voiceLabel: 'kosmos kemasi',
  },
  uy_jihozlari: {
    id: 'uy_jihozlari',
    title: 'Uy jihozlari',
    emoji: '🛋️',
    bgGradient: 'from-orange-400 to-amber-600',
    borderHex: '#FED7AA',
    shadowHex: '#B45309',
    badgeBg: 'bg-orange-100 text-orange-800',
    textColor: 'text-white',
    voiceLabel: 'uy xonasi',
  },
  tabiat: {
    id: 'tabiat',
    title: 'Tabiat',
    emoji: '🌳',
    bgGradient: 'from-green-500 to-teal-600',
    borderHex: '#86EFAC',
    shadowHex: '#047857',
    badgeBg: 'bg-green-100 text-green-800',
    textColor: 'text-white',
    voiceLabel: 'tabiat bog\'i',
  },
  musiqa_sport: {
    id: 'musiqa_sport',
    title: 'Musiqa & Sport',
    emoji: '🎸',
    bgGradient: 'from-indigo-500 to-purple-600',
    borderHex: '#C7D2FE',
    shadowHex: '#4338CA',
    badgeBg: 'bg-indigo-100 text-indigo-800',
    textColor: 'text-white',
    voiceLabel: 'musiqa va sport burchagi',
  },
};

const CATEGORY_ITEM_POOLS: Record<string, Array<{ name: string; emoji: string }>> = {
  mevalar: [
    { name: 'Qizil olma', emoji: '🍎' },
    { name: 'Sariq banan', emoji: '🍌' },
    { name: 'Shirin uzum', emoji: '🍇' },
    { name: 'Qulupnay', emoji: '🍓' },
    { name: 'Tarvuz', emoji: '🍉' },
    { name: 'Nok', emoji: '🍐' },
    { name: 'Shaftoli', emoji: '🍑' },
    { name: 'Olcha', emoji: '🍒' },
  ],
  sabzavotlar: [
    { name: 'Sabzi', emoji: '🥕' },
    { name: 'Pomidor', emoji: '🍅' },
    { name: 'Bodring', emoji: '🥒' },
    { name: "Makkajo'xori", emoji: '🌽' },
    { name: 'Baqlajon', emoji: '🍆' },
    { name: 'Qalampir', emoji: '🫑' },
    { name: 'Kartoshka', emoji: '🥔' },
    { name: 'Piyoz', emoji: '🧅' },
  ],
  hayvonlar: [
    { name: 'Kuchukcha', emoji: '🐶' },
    { name: 'Mushukcha', emoji: '🐱' },
    { name: 'Sigir', emoji: '🐄' },
    { name: "Qo'y", emoji: '🐑' },
    { name: 'Ot', emoji: '🐴' },
    { name: 'Quyoncha', emoji: '🐰' },
    { name: 'Ayiq', emoji: '🐻' },
    { name: 'Fil', emoji: '🐘' },
  ],
  transport: [
    { name: 'Mashina', emoji: '🚗' },
    { name: 'Avtobus', emoji: '🚌' },
    { name: 'Poyezd', emoji: '🚆' },
    { name: 'Velosiped', emoji: '🚲' },
    { name: 'Traktor', emoji: '🚜' },
    { name: 'Yuk mashinasi', emoji: '🚚' },
    { name: 'Mototsikl', emoji: '🏍️' },
  ],
  uchadiganlar: [
    { name: 'Samolyot', emoji: '✈️' },
    { name: 'Vertolyot', emoji: '🚁' },
    { name: 'Raketa', emoji: '🚀' },
    { name: 'Havo shari', emoji: '🎈' },
    { name: 'Kapalak', emoji: '🦋' },
    { name: 'Burgut', emoji: '🦅' },
  ],
  suv_olami: [
    { name: 'Baliqcha', emoji: '🐟' },
    { name: 'Delfin', emoji: '🐬' },
    { name: 'Kit', emoji: '🐳' },
    { name: 'Sakkizoyoq', emoji: '🐙' },
    { name: 'Kema', emoji: '🚢' },
    { name: 'Qayiq', emoji: '⛵' },
  ],
  qish: [
    { name: 'Issiq palto', emoji: '🧥' },
    { name: "Qo'lqop", emoji: '🧤' },
    { name: 'Sharf', emoji: '🧣' },
    { name: 'Qorbobo', emoji: '⛄' },
    { name: 'Konki', emoji: '⛸️' },
    { name: 'Chana', emoji: '🛷' },
  ],
  yoz: [
    { name: "Quyosh ko'zoynak", emoji: '🕶️' },
    { name: 'Sohil soyaboni', emoji: '🏖️' },
    { name: 'Shortik', emoji: '🩳' },
    { name: 'Suzish doirasi', emoji: '🛟' },
    { name: 'Kepka', emoji: '🧢' },
    { name: 'Shipak', emoji: '🩴' },
  ],
  qushlar: [
    { name: "To'tiqush", emoji: '🦜' },
    { name: "O'rdak", emoji: '🦆' },
    { name: 'Burgut', emoji: '🦅' },
    { name: 'Boyqush', emoji: '🦉' },
    { name: 'Tovus', emoji: '🦚' },
    { name: "Jo'ja", emoji: '🐥' },
  ],
  hasharotlar: [
    { name: 'Kapalak', emoji: '🦋' },
    { name: 'Asalari', emoji: '🐝' },
    { name: 'Xonqizi', emoji: '🐞' },
    { name: 'Chigirtka', emoji: '🦗' },
    { name: 'Chumoli', emoji: '🐜' },
  ],
  maktab: [
    { name: 'Kitob', emoji: '📖' },
    { name: 'Qalam', emoji: '✏️' },
    { name: 'Maktab sumkasi', emoji: '🎒' },
    { name: 'Qaychi', emoji: '✂️' },
    { name: "Chizg'ich", emoji: '📏' },
    { name: "Mo'yqalam", emoji: '🖌️' },
  ],
  oyinchoqlar: [
    { name: 'Ayiqcha', emoji: '🧸' },
    { name: 'Koptok', emoji: '⚽' },
    { name: 'Konstruktor', emoji: '🧱' },
    { name: 'Yo-yo', emoji: '🪀' },
    { name: 'Varrak', emoji: '🪁' },
    { name: 'Robot', emoji: '🤖' },
  ],
  shirinliklar: [
    { name: 'Tort', emoji: '🍰' },
    { name: 'Muzqaymoq', emoji: '🍨' },
    { name: 'Konfet', emoji: '🍬' },
    { name: 'Pishiriq', emoji: '🍩' },
    { name: 'Shokolad', emoji: '🍫' },
    { name: 'Pechenye', emoji: '🍪' },
  ],
  kosmos: [
    { name: 'Raketa', emoji: '🚀' },
    { name: 'Sayyora', emoji: '🪐' },
    { name: 'Yulduz', emoji: '⭐' },
    { name: 'Oy', emoji: '🌙' },
    { name: 'Kosmonavt', emoji: '🧑‍🚀' },
    { name: 'Teleskop', emoji: '🔭' },
  ],
  uy_jihozlari: [
    { name: 'Divan', emoji: '🛋️' },
    { name: 'Karavot', emoji: '🛏️' },
    { name: 'Stul', emoji: '🪑' },
    { name: 'Choynak', emoji: '🫖' },
    { name: 'Chiroq', emoji: '💡' },
    { name: 'Soat', emoji: '🕰️' },
  ],
  tabiat: [
    { name: 'Daraxt', emoji: '🌳' },
    { name: 'Gul', emoji: '🌸' },
    { name: "Tog'", emoji: '⛰️' },
    { name: 'Bulut', emoji: '☁️' },
    { name: "Qo'ziqorin", emoji: '🍄' },
    { name: 'Barg', emoji: '🍂' },
  ],
  musiqa_sport: [
    { name: 'Gitara', emoji: '🎸' },
    { name: 'Baraban', emoji: '🥁' },
    { name: 'Pianino', emoji: '🎹' },
    { name: 'Basketbol', emoji: '🏀' },
    { name: 'Tennis', emoji: '🎾' },
    { name: 'Medal', emoji: '🏅' },
  ],
};

function shuffleArray<T>(list: T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

interface LevelBlueprint {
  title: string;
  voicePrompt: string;
  difficulty: SortingLevel['difficulty'];
  categoryIds: string[];
  itemsPerCategory: number;
}

const CURATED_BLUEPRINTS: LevelBlueprint[] = [
  // Tier 1: Oson (2 savat)
  {
    title: 'Mevalar va Sabzavotlar',
    voicePrompt: "Qani bolajon, mevalarni bir savatchaga, sabzavotlarni boshqa savatchaga ajratib qo'yaylik!",
    difficulty: 'oson',
    categoryIds: ['mevalar', 'sabzavotlar'],
    itemsPerCategory: 3,
  },
  {
    title: 'Hayvonlar va Transport',
    voicePrompt: "Hayvonlarni o'z uychasiga, mashina va poyezdlarni transportlar garajiga joylashtiring!",
    difficulty: 'oson',
    categoryIds: ['hayvonlar', 'transport'],
    itemsPerCategory: 3,
  },
  {
    title: 'Osmonda va Suvda',
    voicePrompt: "Uchadigan narsalarni osmon savatchasiga, suvda suzadiganlarni dengiz savatchasiga soling!",
    difficulty: 'oson',
    categoryIds: ['uchadiganlar', 'suv_olami'],
    itemsPerCategory: 3,
  },
  // Tier 2: O'rtacha (2-3 savat)
  {
    title: 'Qish va Yoz narsalari',
    voicePrompt: "Qishda kiyiladigan narsalarni qish sandiqchasiga, yoz narsalarini yoz savatchasiga qo'ying!",
    difficulty: 'ortacha',
    categoryIds: ['qish', 'yoz'],
    itemsPerCategory: 4,
  },
  {
    title: 'Hayvonlar, Qushlar va Hasharotlar',
    voicePrompt: "Endi uchta savatchamiz bor! Hayvonlar, qushlar va hasharotlarni ajratib joylang!",
    difficulty: 'ortacha',
    categoryIds: ['hayvonlar', 'qushlar', 'hasharotlar'],
    itemsPerCategory: 3,
  },
  {
    title: "Maktab, O'yinchoq va Shirinliklar",
    voicePrompt: "Maktab buyumlarini sumkaga, o'yinchoqlarni qutiga, shirinliklarni likopchaga qo'ying!",
    difficulty: 'ortacha',
    categoryIds: ['maktab', 'oyinchoqlar', 'shirinliklar'],
    itemsPerCategory: 3,
  },
  // Tier 3: Qiyinroq (3-4 savat)
  {
    title: 'Tabiat, Kosmos va Uy jihozlari',
    voicePrompt: "Tabiat, kosmos va uy jihozlarini diqqat bilan o'z joyiga ajratib chiqing!",
    difficulty: 'qiyin',
    categoryIds: ['tabiat', 'kosmos', 'uy_jihozlari'],
    itemsPerCategory: 3,
  },
  {
    title: 'Katta Bozor va Sayohat',
    voicePrompt: "Barakalla! Endi to'rtta savatchani to'ldiramiz: mevalar, sabzavotlar, transport va shirinliklar!",
    difficulty: 'qiyin',
    categoryIds: ['mevalar', 'sabzavotlar', 'transport', 'shirinliklar'],
    itemsPerCategory: 2,
  },
  {
    title: 'Zukko Chempion Saralashi',
    voicePrompt: "Maktab buyumlari, o'yinchoqlar, musiqa va sport hamda kosmos narsalarini to'g'ri joyiga qo'ying!",
    difficulty: 'chempion',
    categoryIds: ['maktab', 'oyinchoqlar', 'musiqa_sport', 'kosmos'],
    itemsPerCategory: 2,
  },
];

// Non-overlapping category combos for endless levels 10+
const ENDLESS_COMBOS: string[][] = [
  ['mevalar', 'qushlar', 'uy_jihozlari'],
  ['sabzavotlar', 'oyinchoqlar', 'kosmos'],
  ['qish', 'yoz', 'tabiat'],
  ['transport', 'suv_olami', 'maktab'],
  ['hayvonlar', 'shirinliklar', 'musiqa_sport', 'tabiat'],
  ['mevalar', 'maktab', 'kosmos', 'qish'],
  ['sabzavotlar', 'qushlar', 'oyinchoqlar', 'uy_jihozlari'],
  ['hayvonlar', 'uchadiganlar', 'yoz', 'shirinliklar'],
];

export function buildSortingLevel(levelIdx: number): SortingLevel {
  let blueprint: LevelBlueprint;

  if (levelIdx < CURATED_BLUEPRINTS.length) {
    blueprint = CURATED_BLUEPRINTS[levelIdx];
  } else {
    const comboIdx = (levelIdx - CURATED_BLUEPRINTS.length) % ENDLESS_COMBOS.length;
    const categoryIds = ENDLESS_COMBOS[comboIdx];
    const basketCount = categoryIds.length;
    const itemsPerCategory = basketCount >= 4 ? 3 : 3;
    const namesText = categoryIds
      .map((id) => SORTING_CATEGORIES[id]?.title)
      .filter(Boolean)
      .join(', ');

    blueprint = {
      title: `${levelIdx + 1}-bosqich: Katta Saralash`,
      voicePrompt: `Ajoyib chempion! Endi barcha narsalarni ajrating: ${namesText}!`,
      difficulty: 'chempion',
      categoryIds,
      itemsPerCategory,
    };
  }

  const categories = blueprint.categoryIds
    .map((id) => SORTING_CATEGORIES[id])
    .filter((c): c is SortingCategory => Boolean(c));

  const items: SortingItem[] = [];
  for (const cat of categories) {
    const pool = shuffleArray(CATEGORY_ITEM_POOLS[cat.id] || []);
    const picked = pool.slice(0, blueprint.itemsPerCategory);
    picked.forEach((p, idx) => {
      items.push({
        id: `${levelIdx}-${cat.id}-${idx}-${p.name}`,
        name: p.name,
        emoji: p.emoji,
        categoryId: cat.id,
      });
    });
  }

  return {
    id: levelIdx + 1,
    title: blueprint.title,
    voicePrompt: blueprint.voicePrompt,
    difficulty: blueprint.difficulty,
    categories,
    items: shuffleArray(items),
  };
}
