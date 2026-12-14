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
    voiceLabel: 'mevalar savatçasi',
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
    voiceLabel: 'sabzavotlar savatçasi',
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
    voiceLabel: 'hayvonlar uyçasi',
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
    title: 'Uçadiganlar',
    emoji: '🕊️',
    bgGradient: 'from-cyan-400 to-sky-500',
    borderHex: '#A5F3FC',
    shadowHex: '#0369A1',
    badgeBg: 'bg-cyan-100 text-cyan-800',
    textColor: 'text-white',
    voiceLabel: 'osmon savatçasi',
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
    voiceLabel: 'dengiz savatçasi',
  },
  qish: {
    id: 'qish',
    title: 'Qiş narsalari',
    emoji: '❄️',
    bgGradient: 'from-indigo-400 to-blue-600',
    borderHex: '#C7D2FE',
    shadowHex: '#3730A3',
    badgeBg: 'bg-indigo-100 text-indigo-800',
    textColor: 'text-white',
    voiceLabel: 'qiş sandiqçasi',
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
    voiceLabel: 'yoz savatçasi',
  },
  qushlar: {
    id: 'qushlar',
    title: 'Quşlar',
    emoji: '🦜',
    bgGradient: 'from-teal-400 to-emerald-600',
    borderHex: '#99F6E4',
    shadowHex: '#0F766E',
    badgeBg: 'bg-teal-100 text-teal-800',
    textColor: 'text-white',
    voiceLabel: 'quşlar iniçasi',
  },
  hasharotlar: {
    id: 'hasharotlar',
    title: 'Haşarotlar',
    emoji: '🦋',
    bgGradient: 'from-lime-400 to-green-500',
    borderHex: '#BEF264',
    shadowHex: '#4D7C0F',
    badgeBg: 'bg-lime-100 text-lime-800',
    textColor: 'text-white',
    voiceLabel: 'haşarotlar gullari',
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
    title: "Öyinçoqlar",
    emoji: '🧸',
    bgGradient: 'from-pink-400 to-rose-500',
    borderHex: '#FBCFE8',
    shadowHex: '#BE185D',
    badgeBg: 'bg-pink-100 text-pink-800',
    textColor: 'text-white',
    voiceLabel: "öyinçoqlar qutisi",
  },
  shirinliklar: {
    id: 'shirinliklar',
    title: 'Şirinliklar',
    emoji: '🧁',
    bgGradient: 'from-fuchsia-400 to-pink-600',
    borderHex: '#F5D0FE',
    shadowHex: '#9D174D',
    badgeBg: 'bg-fuchsia-100 text-fuchsia-800',
    textColor: 'text-white',
    voiceLabel: 'şirinliklar likopçasi',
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
    voiceLabel: 'tabiat boği',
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
    voiceLabel: 'musiqa va sport burçagi',
  },
};

const CATEGORY_ITEM_POOLS: Record<string, Array<{ name: string; emoji: string }>> = {
  mevalar: [
    { name: 'Qizil olma', emoji: '🍎' },
    { name: 'Sariq banan', emoji: '🍌' },
    { name: 'Şirin uzum', emoji: '🍇' },
    { name: 'Qulupnay', emoji: '🍓' },
    { name: 'Tarvuz', emoji: '🍉' },
    { name: 'Nok', emoji: '🍐' },
    { name: 'Şaftoli', emoji: '🍑' },
    { name: 'Olça', emoji: '🍒' },
  ],
  sabzavotlar: [
    { name: 'Sabzi', emoji: '🥕' },
    { name: 'Pomidor', emoji: '🍅' },
    { name: 'Bodring', emoji: '🥒' },
    { name: "Makkajöxori", emoji: '🌽' },
    { name: 'Baqlajon', emoji: '🍆' },
    { name: 'Qalampir', emoji: '🫑' },
    { name: 'Kartoşka', emoji: '🥔' },
    { name: 'Piyoz', emoji: '🧅' },
  ],
  hayvonlar: [
    { name: 'Kuçukça', emoji: '🐶' },
    { name: 'Muşukça', emoji: '🐱' },
    { name: 'Sigir', emoji: '🐄' },
    { name: "Qöy", emoji: '🐑' },
    { name: 'Ot', emoji: '🐴' },
    { name: 'Quyonça', emoji: '🐰' },
    { name: 'Ayiq', emoji: '🐻' },
    { name: 'Fil', emoji: '🐘' },
  ],
  transport: [
    { name: 'Maşina', emoji: '🚗' },
    { name: 'Avtobus', emoji: '🚌' },
    { name: 'Poyezd', emoji: '🚆' },
    { name: 'Velosiped', emoji: '🚲' },
    { name: 'Traktor', emoji: '🚜' },
    { name: 'Yuk maşinasi', emoji: '🚚' },
    { name: 'Mototsikl', emoji: '🏍️' },
  ],
  uchadiganlar: [
    { name: 'Samolyot', emoji: '✈️' },
    { name: 'Vertolyot', emoji: '🚁' },
    { name: 'Raketa', emoji: '🚀' },
    { name: 'Havo şari', emoji: '🎈' },
    { name: 'Kapalak', emoji: '🦋' },
    { name: 'Burgut', emoji: '🦅' },
  ],
  suv_olami: [
    { name: 'Baliqça', emoji: '🐟' },
    { name: 'Delfin', emoji: '🐬' },
    { name: 'Kit', emoji: '🐳' },
    { name: 'Sakkizoyoq', emoji: '🐙' },
    { name: 'Kema', emoji: '🚢' },
    { name: 'Qayiq', emoji: '⛵' },
  ],
  qish: [
    { name: 'Issiq palto', emoji: '🧥' },
    { name: "Qölqop", emoji: '🧤' },
    { name: 'Şarf', emoji: '🧣' },
    { name: 'Qorbobo', emoji: '⛄' },
    { name: 'Konki', emoji: '⛸️' },
    { name: 'Çana', emoji: '🛷' },
  ],
  yoz: [
    { name: "Quyoş közoynak", emoji: '🕶️' },
    { name: 'Sohil soyaboni', emoji: '🏖️' },
    { name: 'Şortik', emoji: '🩳' },
    { name: 'Suziş doirasi', emoji: '🛟' },
    { name: 'Kepka', emoji: '🧢' },
    { name: 'Şipak', emoji: '🩴' },
  ],
  qushlar: [
    { name: "Tötiquş", emoji: '🦜' },
    { name: "Ördak", emoji: '🦆' },
    { name: 'Burgut', emoji: '🦅' },
    { name: 'Boyquş', emoji: '🦉' },
    { name: 'Tovus', emoji: '🦚' },
    { name: "Jöja", emoji: '🐥' },
  ],
  hasharotlar: [
    { name: 'Kapalak', emoji: '🦋' },
    { name: 'Asalari', emoji: '🐝' },
    { name: 'Xonqizi', emoji: '🐞' },
    { name: 'Çigirtka', emoji: '🦗' },
    { name: 'Çumoli', emoji: '🐜' },
  ],
  maktab: [
    { name: 'Kitob', emoji: '📖' },
    { name: 'Qalam', emoji: '✏️' },
    { name: 'Maktab sumkasi', emoji: '🎒' },
    { name: 'Qayçi', emoji: '✂️' },
    { name: "Çizğiç", emoji: '📏' },
    { name: "Möyqalam", emoji: '🖌️' },
  ],
  oyinchoqlar: [
    { name: 'Ayiqça', emoji: '🧸' },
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
    { name: 'Pişiriq', emoji: '🍩' },
    { name: 'Şokolad', emoji: '🍫' },
    { name: 'Peçenye', emoji: '🍪' },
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
    { name: 'Çoynak', emoji: '🫖' },
    { name: 'Çiroq', emoji: '💡' },
    { name: 'Soat', emoji: '🕰️' },
  ],
  tabiat: [
    { name: 'Daraxt', emoji: '🌳' },
    { name: 'Gul', emoji: '🌸' },
    { name: "Toğ", emoji: '⛰️' },
    { name: 'Bulut', emoji: '☁️' },
    { name: "Qöziqorin", emoji: '🍄' },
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
    voicePrompt: "Qani bolajon, mevalarni bir savatçaga, sabzavotlarni boşqa savatçaga ajratib qöyaylik!",
    difficulty: 'oson',
    categoryIds: ['mevalar', 'sabzavotlar'],
    itemsPerCategory: 3,
  },
  {
    title: 'Hayvonlar va Transport',
    voicePrompt: "Hayvonlarni öz uyçasiga, maşina va poyezdlarni transportlar garajiga joylaştiring!",
    difficulty: 'oson',
    categoryIds: ['hayvonlar', 'transport'],
    itemsPerCategory: 3,
  },
  {
    title: 'Osmonda va Suvda',
    voicePrompt: "Uçadigan narsalarni osmon savatçasiga, suvda suzadiganlarni dengiz savatçasiga soling!",
    difficulty: 'oson',
    categoryIds: ['uchadiganlar', 'suv_olami'],
    itemsPerCategory: 3,
  },
  // Tier 2: O'rtacha (2-3 savat)
  {
    title: 'Qiş va Yoz narsalari',
    voicePrompt: "Qişda kiyiladigan narsalarni qiş sandiqçasiga, yoz narsalarini yoz savatçasiga qöying!",
    difficulty: 'ortacha',
    categoryIds: ['qish', 'yoz'],
    itemsPerCategory: 4,
  },
  {
    title: 'Hayvonlar, Quşlar va Haşarotlar',
    voicePrompt: "Endi uçta savatçamiz bor! Hayvonlar, quşlar va haşarotlarni ajratib joylang!",
    difficulty: 'ortacha',
    categoryIds: ['hayvonlar', 'qushlar', 'hasharotlar'],
    itemsPerCategory: 3,
  },
  {
    title: "Maktab, Öyinçoq va Şirinliklar",
    voicePrompt: "Maktab buyumlarini sumkaga, öyinçoqlarni qutiga, şirinliklarni likopçaga qöying!",
    difficulty: 'ortacha',
    categoryIds: ['maktab', 'oyinchoqlar', 'shirinliklar'],
    itemsPerCategory: 3,
  },
  // Tier 3: Qiyinroq (3-4 savat)
  {
    title: 'Tabiat, Kosmos va Uy jihozlari',
    voicePrompt: "Tabiat, kosmos va uy jihozlarini diqqat bilan öz joyiga ajratib çiqing!",
    difficulty: 'qiyin',
    categoryIds: ['tabiat', 'kosmos', 'uy_jihozlari'],
    itemsPerCategory: 3,
  },
  {
    title: 'Katta Bozor va Sayohat',
    voicePrompt: "Barakalla! Endi törtta savatçani töldiramiz: mevalar, sabzavotlar, transport va şirinliklar!",
    difficulty: 'qiyin',
    categoryIds: ['mevalar', 'sabzavotlar', 'transport', 'shirinliklar'],
    itemsPerCategory: 2,
  },
  {
    title: 'Zukko Çempion Saralaşi',
    voicePrompt: "Maktab buyumlari, öyinçoqlar, musiqa va sport hamda kosmos narsalarini töğri joyiga qöying!",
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
      title: `${levelIdx + 1}-bosqiç: Katta Saralaş`,
      voicePrompt: `Ajoyib çempion! Endi barça narsalarni ajrating: ${namesText}!`,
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
