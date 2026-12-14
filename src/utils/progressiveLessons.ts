import { PictureCard } from '../data/lessonsData';
import { ALL_SHAPES_DATA } from '../data/shapesData';

export interface ProgressiveSet {
  setIndex: number;
  title: string;
  subtitle: string;
  badge: string;
  difficultyLevel: number;
  cards: PictureCard[];
}

export const PROGRESSIVE_CATEGORIES = [
  { id: 'all', name: 'Barça töplamlar', emoji: '🌟', color: 'from-amber-400 to-orange-500' },
  { id: 'shapes', name: 'Şakllar (3 tilda)', emoji: '📐', color: 'from-blue-400 to-indigo-500' },
  { id: 'numbers', name: 'Sonlar (Çeksiz)', emoji: '🔢', color: 'from-purple-400 to-violet-500' },
  { id: 'words', name: 'Katta sözlar', emoji: '📖', color: 'from-rose-400 to-pink-500' },
  { id: 'birds', name: 'Quşlar saltanati', emoji: '🦅', color: 'from-sky-400 to-blue-500' },
];

// Helper to convert any number 1..999 to Uzbek text
export function getUzbekNumberWord(num: number): string {
  if (num === 0) return 'Nol';
  const ONLIKLAR = ['', 'Ön', 'Yigirma', 'Öttiz', 'Qirq', 'Ellik', 'Oltmiş', 'Yetmiş', 'Sakson', 'Töqson'];
  const BIRLIKLAR = ['', 'bir', 'ikki', 'uç', 'tört', 'beş', 'olti', 'yetti', 'sakkiz', 'töqqiz'];

  if (num < 10) return BIRLIKLAR[num].charAt(0).toUpperCase() + BIRLIKLAR[num].slice(1);
  if (num < 100) {
    const tens = Math.floor(num / 10);
    const ones = num % 10;
    return ones === 0 ? ONLIKLAR[tens] : `${ONLIKLAR[tens]} ${BIRLIKLAR[ones]}`;
  }
  if (num === 100) return 'Yuz';
  const hundreds = Math.floor(num / 100);
  const remainder = num % 100;
  const hText = hundreds === 1 ? 'Bir yuz' : `${BIRLIKLAR[hundreds]} yuz`;
  if (remainder === 0) return hText;
  return `${hText} ${getUzbekNumberWord(remainder).toLowerCase()}`;
}

// -------------------------------------------------------------
// Curated Sets 0 to 7 (Progressively getting harder!)
// -------------------------------------------------------------
const CURATED_SETS: ProgressiveSet[] = [
  // -----------------------------------------------------------
  // SET 0: 1-to'plam: Boshlang'ich (Sodda 1-5 sonlar, asosiy ranglar, yoqimtoy hayvonlar)
  // -----------------------------------------------------------
  {
    setIndex: 0,
    title: '1-töplam: Boşlanğiç Dunyo',
    subtitle: 'Sodda 1-5 sonlar, sevimli ranglar va jajji hayvonlar',
    badge: '🌱 1-bosqiç: Boşlanğiç',
    difficultyLevel: 1,
    cards: [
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
        detailItems: [{ name: '1 Quyoş', emoji: '☀️', voice: 'Bitta quyoş!' }],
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
        detailItems: [{ name: '2 Köz', emoji: '👀', voice: 'Ikkita köz!' }],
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
        detailItems: [{ name: '3 Yulduz', emoji: '⭐', voice: 'Uçta yulduzça!' }],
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
        detailItems: [{ name: '4 Ğildirak', emoji: '🚗', voice: 'Törtta ğildirak!' }],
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
        detailItems: [{ name: '5 Barmoq', emoji: '🖐️', voice: 'Beşta barmoq!' }],
      },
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
        detailItems: [{ name: 'Olma', emoji: '🍎', voice: 'Qizil olma!' }],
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
        detailItems: [{ name: 'Quyoş', emoji: '☀️', voice: 'Sariq quyoş!' }],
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
        detailItems: [{ name: 'Barg', emoji: '🍃', voice: 'Yaşil barg!' }],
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
        detailItems: [{ name: 'Osmon', emoji: '🌤️', voice: 'Moviy osmon!' }],
      },
      {
        id: 'a-cat',
        name: 'Muşukça',
        emoji: '🐱',
        voice: 'Miyov-miyov! Yoqimtoy va muloyim muşukça!',
        category: 'animals',
        colorBg: 'bg-amber-100/90 text-amber-900',
        borderColor: 'border-amber-400',
        cardBgHex: '#FFAA00',
        cardShadowHex: '#CC8800',
        textShadowHex: '#7A5200',
        detailItems: [{ name: 'Miyov', emoji: '🐱', voice: 'Miyovlagan muşukça!' }],
      },
      {
        id: 'a-dog',
        name: 'Kuçukça',
        emoji: '🐶',
        voice: 'Vov-vov! Vafodor döst kuçukça!',
        category: 'animals',
        colorBg: 'bg-orange-100/90 text-orange-900',
        borderColor: 'border-orange-400',
        cardBgHex: '#FF7700',
        cardShadowHex: '#CC5F00',
        textShadowHex: '#803B00',
        detailItems: [{ name: 'Vafodor', emoji: '🐶', voice: 'Vafodor kuçukça!' }],
      },
      {
        id: 'a-rabbit',
        name: 'Quyonça',
        emoji: '🐰',
        voice: 'Çaqqon oq quyonça, sabzi yeyişni yaxşi köradi!',
        category: 'animals',
        colorBg: 'bg-pink-100/90 text-pink-900',
        borderColor: 'border-pink-400',
        cardBgHex: '#FF6EA7',
        cardShadowHex: '#D94580',
        textShadowHex: '#8A1B4B',
        detailItems: [{ name: 'Sabzi', emoji: '🥕', voice: 'Mazali sabzivoy!' }],
      },
    ],
  },

  // -----------------------------------------------------------
  // SET 1: 2-to'plam: O'rmon, Shakllar va 6-10 sonlar
  // -----------------------------------------------------------
  {
    setIndex: 1,
    title: '2-töplam: Örmon va Şakllar',
    subtitle: '6-10 gaça sonlar, geometrik şakllar va örmon jonivorlari',
    badge: '🌿 2-bosqiç: Örmon sirlari',
    difficultyLevel: 2,
    cards: [
      {
        id: 'n-6',
        name: 'Olti (6)',
        emoji: '6️⃣',
        voice: 'Olti! Oltita gözal kapalak!',
        category: 'numbers',
        colorBg: 'bg-orange-100/90 text-orange-900',
        borderColor: 'border-orange-400',
        cardBgHex: '#F97316',
        cardShadowHex: '#EA580C',
        textShadowHex: '#7C2D12',
        detailItems: [{ name: '6 Kapalak', emoji: '🦋', voice: 'Oltita kapalak!' }],
      },
      {
        id: 'n-7',
        name: 'Yetti (7)',
        emoji: '7️⃣',
        voice: 'Yetti! Kamalakning 7 ta yorqin rangi!',
        category: 'numbers',
        colorBg: 'bg-cyan-100/90 text-cyan-900',
        borderColor: 'border-cyan-400',
        cardBgHex: '#06B6D4',
        cardShadowHex: '#0891B2',
        textShadowHex: '#164E63',
        detailItems: [{ name: '7 Rang', emoji: '🌈', voice: 'Yetti rangli kamalak!' }],
      },
      {
        id: 'n-8',
        name: 'Sakkiz (8)',
        emoji: '8️⃣',
        voice: 'Sakkiz! Sakkizoyoqning sakkizta oyoği!',
        category: 'numbers',
        colorBg: 'bg-fuchsia-100/90 text-fuchsia-900',
        borderColor: 'border-fuchsia-400',
        cardBgHex: '#D946EF',
        cardShadowHex: '#C026D3',
        textShadowHex: '#701A75',
        detailItems: [{ name: '8 Oyoq', emoji: '🐙', voice: 'Sakkizta oyoq!' }],
      },
      {
        id: 'n-9',
        name: 'Töqqiz (9)',
        emoji: '9️⃣',
        voice: 'Töqqiz! Töqqizta yorqin havo şarlari!',
        category: 'numbers',
        colorBg: 'bg-indigo-100/90 text-indigo-900',
        borderColor: 'border-indigo-400',
        cardBgHex: '#6366F1',
        cardShadowHex: '#4F46E5',
        textShadowHex: '#312E81',
        detailItems: [{ name: '9 Şar', emoji: '🎈', voice: 'Töqqizta şar!' }],
      },
      {
        id: 'n-10',
        name: 'Ön (10)',
        emoji: '🔟',
        voice: 'Ön! Ikkala qölda jami önta barmoq!',
        category: 'numbers',
        colorBg: 'bg-yellow-100/90 text-yellow-900',
        borderColor: 'border-yellow-400',
        cardBgHex: '#EAB308',
        cardShadowHex: '#CA8A04',
        textShadowHex: '#713F12',
        detailItems: [{ name: '10 Barmoq', emoji: '🙌', voice: 'Önta barmoq!' }],
      },
      {
        id: 's-circle',
        name: 'Doira (Dumaloq)',
        emoji: '⭕',
        voice: 'Doira şakli! Dumaloq koptok va quyoş!',
        category: 'shapes',
        colorBg: 'bg-rose-100/90 text-rose-900',
        borderColor: 'border-rose-400',
        cardBgHex: '#E11D48',
        cardShadowHex: '#BE123C',
        textShadowHex: '#881337',
        detailItems: [{ name: 'Koptok', emoji: '⚽', voice: 'Dumaloq koptok!' }],
      },
      {
        id: 's-square',
        name: 'Kvadrat',
        emoji: '⏹️',
        voice: 'Kvadrat! Törtta tomoni teng törtburçak!',
        category: 'shapes',
        colorBg: 'bg-emerald-100/90 text-emerald-900',
        borderColor: 'border-emerald-400',
        cardBgHex: '#059669',
        cardShadowHex: '#047857',
        textShadowHex: '#064E3B',
        detailItems: [{ name: 'Deraza', emoji: '🪟', voice: 'Törtburçak deraza!' }],
      },
      {
        id: 's-triangle',
        name: 'Uçburçak',
        emoji: '🔺',
        voice: 'Uçburçak! Uçta burçagi bor bayroqça!',
        category: 'shapes',
        colorBg: 'bg-amber-100/90 text-amber-900',
        borderColor: 'border-amber-400',
        cardBgHex: '#D97706',
        cardShadowHex: '#B45309',
        textShadowHex: '#78350F',
        detailItems: [{ name: 'Bayroq', emoji: '🚩', voice: 'Uçburçak bayroq!' }],
      },
      {
        id: 'a-bear',
        name: 'Ayiqça',
        emoji: '🐻',
        voice: 'Asalxör polvon ayiqça örmonda yaşaydi!',
        category: 'animals',
        colorBg: 'bg-amber-100/90 text-amber-900',
        borderColor: 'border-amber-400',
        cardBgHex: '#8D5B4C',
        cardShadowHex: '#663B2F',
        textShadowHex: '#3E1C14',
        detailItems: [{ name: 'Asal', emoji: '🍯', voice: 'Şirin asal!' }],
      },
      {
        id: 'a-fox',
        name: 'Tulkiça',
        emoji: '🦊',
        voice: 'Ayyor va çaqqon çiroyli tulkivoy!',
        category: 'animals',
        colorBg: 'bg-orange-100/90 text-orange-900',
        borderColor: 'border-orange-400',
        cardBgHex: '#EA580C',
        cardShadowHex: '#C2410C',
        textShadowHex: '#7C2D12',
        detailItems: [{ name: 'Dumça', emoji: '🦊', voice: 'Patli dumça!' }],
      },
      {
        id: 'a-wolf',
        name: 'Böri',
        emoji: '🐺',
        voice: 'Örmon sarhadlarida yuguruvçi jasur kulrang böri!',
        category: 'animals',
        colorBg: 'bg-slate-100/90 text-slate-900',
        borderColor: 'border-slate-400',
        cardBgHex: '#475569',
        cardShadowHex: '#334155',
        textShadowHex: '#0F172A',
        detailItems: [{ name: 'Örmon', emoji: '🌲', voice: 'Qalin örmon!' }],
      },
      {
        id: 'f-apple',
        name: 'Olma',
        emoji: '🍎',
        voice: 'Şirin va qarsildoq qizil olma!',
        category: 'fruits',
        colorBg: 'bg-rose-100/90 text-rose-900',
        borderColor: 'border-rose-400',
        cardBgHex: '#E11D48',
        cardShadowHex: '#9F1239',
        textShadowHex: '#4C0519',
        detailItems: [{ name: 'Vitamin', emoji: '🍎', voice: 'Vitaminlarga boy olma!' }],
      },
    ],
  },

  // -----------------------------------------------------------
  // SET 2: 3-to'plam: 2 XONALI SONLAR (11-15), QUSHLAR va KATTA SO'ZLAR
  // -----------------------------------------------------------
  {
    setIndex: 2,
    title: '3-töplam: 2 Xonali Sonlar va Quşlar',
    subtitle: '11 dan 15 gaça 2 xonali sonlar, mağrur quşlar va birinçi katta sözlar',
    badge: '🦅 3-bosqiç: Quşlar & 2 xonali sonlar',
    difficultyLevel: 3,
    cards: [
      {
        id: 'num-11',
        name: 'Ön bir (11)',
        emoji: '1️⃣1️⃣',
        voice: 'Ön bir! Ikki xonali son: 1 va 1! Jami ön bitta yulduzça!',
        category: 'numbers',
        colorBg: 'bg-indigo-100/90 text-indigo-900',
        borderColor: 'border-indigo-400',
        cardBgHex: '#6366F1',
        cardShadowHex: '#4338CA',
        textShadowHex: '#312E81',
        detailItems: [
          { name: '10 + 1', emoji: '⭐', voice: 'Ön qöşuv bir teng ön bir!' },
          { name: 'Yulduzlar', emoji: '✨', voice: 'Ön bitta yorqin yulduzça!' },
        ],
      },
      {
        id: 'num-12',
        name: 'Ön ikki (12)',
        emoji: '🔢',
        voice: 'Ön ikki! Ikki xonali son: Bir yilda 12 oy bor!',
        category: 'numbers',
        colorBg: 'bg-violet-100/90 text-violet-900',
        borderColor: 'border-violet-400',
        cardBgHex: '#7C3AED',
        cardShadowHex: '#5B21B6',
        textShadowHex: '#2E1065',
        detailItems: [
          { name: '12 Oy', emoji: '📅', voice: 'Bir yilda ön ikki oy bor!' },
          { name: 'Soat', emoji: '⏰', voice: 'Soatda ön ikkita raqam bor!' },
        ],
      },
      {
        id: 'num-13',
        name: 'Ön uç (13)',
        emoji: '🔢',
        voice: 'Ön uç! Ikki xonali son: Önta va yana uçta — ön uç!',
        category: 'numbers',
        colorBg: 'bg-cyan-100/90 text-cyan-900',
        borderColor: 'border-cyan-400',
        cardBgHex: '#0891B2',
        cardShadowHex: '#0E7490',
        textShadowHex: '#164E63',
        detailItems: [{ name: '13 Qalam', emoji: '✏️', voice: 'Ön uçta rangli qalam!' }],
      },
      {
        id: 'num-14',
        name: 'Ön tört (14)',
        emoji: '🔢',
        voice: 'Ön tört! Ikki xonali son: Ön törtta şirin şokolad!',
        category: 'numbers',
        colorBg: 'bg-teal-100/90 text-teal-900',
        borderColor: 'border-teal-400',
        cardBgHex: '#0D9488',
        cardShadowHex: '#0F766E',
        textShadowHex: '#134E4A',
        detailItems: [{ name: '14 Şar', emoji: '🎈', voice: 'Ön törtta şarlar!' }],
      },
      {
        id: 'num-15',
        name: 'Ön beş (15)',
        emoji: '🔢',
        voice: 'Ön beş! Ikki xonali son: Ön va beş birlaşib ön beş böladi!',
        category: 'numbers',
        colorBg: 'bg-emerald-100/90 text-emerald-900',
        borderColor: 'border-emerald-400',
        cardBgHex: '#059669',
        cardShadowHex: '#047857',
        textShadowHex: '#064E3B',
        detailItems: [{ name: '15 Meva', emoji: '🍎', voice: 'Ön beşta mazali meva!' }],
      },
      {
        id: 'bird-eagle',
        name: 'Burgut',
        emoji: '🦅',
        voice: 'Burgut! Yuksak çöqqilarda uçuvçi, köriş qobiliyati juda ötkir va qudratli quş!',
        category: 'animals',
        colorBg: 'bg-amber-100/90 text-amber-900',
        borderColor: 'border-amber-400',
        cardBgHex: '#B45309',
        cardShadowHex: '#92400E',
        textShadowHex: '#451A03',
        detailItems: [
          { name: 'Ötkir köz', emoji: '👁️', voice: 'Juda uzoqdan köra oladi!' },
          { name: 'Keng qanot', emoji: '🪶', voice: 'Ikki metrli bahaybat qanotlar!' },
        ],
      },
      {
        id: 'bird-peacock',
        name: 'Tovus',
        emoji: '🦚',
        voice: 'Tovus! Yetti xil kamalak rangida jilvalanuvçi, dunyodagi eng nafis va gözal quş!',
        category: 'animals',
        colorBg: 'bg-teal-100/90 text-teal-900',
        borderColor: 'border-teal-400',
        cardBgHex: '#0F766E',
        cardShadowHex: '#115E59',
        textShadowHex: '#042F2E',
        detailItems: [
          { name: 'Rangin dum', emoji: '🦚', voice: 'Kamalakdek tovlanuvçi patlar!' },
          { name: 'Nafis toj', emoji: '👑', voice: 'Boşida şohona toji bor!' },
        ],
      },
      {
        id: 'bird-owl',
        name: 'Boyquş',
        emoji: '🦉',
        voice: 'Boyquş! Katta donişmand közlari bilan keçasi hamma narsani aniq köradigan aqlli quş!',
        category: 'animals',
        colorBg: 'bg-sky-100/90 text-sky-900',
        borderColor: 'border-sky-400',
        cardBgHex: '#0284C7',
        cardShadowHex: '#0369A1',
        textShadowHex: '#082F49',
        detailItems: [
          { name: 'Katta köz', emoji: '🦉', voice: 'Keçasi aniq köradi!' },
          { name: 'Aqlli', emoji: '🧠', voice: 'Donişmand quş!' },
        ],
      },
      {
        id: 'bird-swallow',
        name: 'Qaldirğoç',
        emoji: '🐦',
        voice: 'Qaldirğoç! Bahor faslining xuşxabar elçisi, tez va çaqqon parvoz qiluvçi döst quş!',
        category: 'animals',
        colorBg: 'bg-blue-100/90 text-blue-900',
        borderColor: 'border-blue-400',
        cardBgHex: '#2563EB',
        cardShadowHex: '#1D4ED8',
        textShadowHex: '#1E3A8A',
        detailItems: [
          { name: 'Bahor', emoji: '🌸', voice: 'Bahor kelganidan darak beradi!' },
          { name: 'Uya', emoji: '🪺', voice: 'Loydan uya yasaydi!' },
        ],
      },
      {
        id: 'w-kitob',
        name: 'Kitob',
        emoji: '📖',
        voice: 'Kitob! Bizga barça dunyo sirlarini, ezgulik va ilmni örgatuvçi eng yaqin döst!',
        category: 'animals',
        colorBg: 'bg-emerald-100/90 text-emerald-900',
        borderColor: 'border-emerald-400',
        cardBgHex: '#059669',
        cardShadowHex: '#047857',
        textShadowHex: '#064E3B',
        detailItems: [
          { name: 'Sahifalar', emoji: '📄', voice: 'Varaqlab bilim örganamiz!' },
          { name: 'Ertaklar', emoji: '✨', voice: 'Sehrli ertaklar maskani!' },
        ],
      },
      {
        id: 'w-maktab',
        name: 'Maktab',
        emoji: '🏫',
        voice: 'Maktab! Bolajonlar yangi harflar, sonlar va qiziqarli fanlarni örganadigan qadrdon bilim maskani!',
        category: 'animals',
        colorBg: 'bg-amber-100/90 text-amber-900',
        borderColor: 'border-amber-400',
        cardBgHex: '#D97706',
        cardShadowHex: '#B45309',
        textShadowHex: '#78350F',
        detailItems: [
          { name: 'Sinfxona', emoji: '🎒', voice: 'Partalar va doska bor joy!' },
          { name: 'Döstlar', emoji: '👫', voice: 'Yangi döstlar orttiramiz!' },
        ],
      },
      {
        id: 's-pentagon',
        name: 'Beşburçak',
        emoji: '⬠',
        voice: 'Beşburçak! Beşta töğri tomoni va beşta burçakka ega bölgan qiziqarli şakl!',
        category: 'shapes',
        colorBg: 'bg-purple-100/90 text-purple-900',
        borderColor: 'border-purple-400',
        cardBgHex: '#7C3AED',
        cardShadowHex: '#6D28D9',
        textShadowHex: '#4C1D95',
        detailItems: [{ name: '5 Burçak', emoji: '⬠', voice: 'Beşta mustahkam burçak!' }],
      },
    ],
  },

  // -----------------------------------------------------------
  // SET 3: 4-to'plam: 2 XONALI SONLAR (16-20), SAYROQI QUSHLAR va YOVOYI TABIAT
  // -----------------------------------------------------------
  {
    setIndex: 3,
    title: '4-töplam: Yovvoyi Tabiat va Sonlar',
    subtitle: '16 dan 20 gaça sonlar, sayroqi quşlar va jasur yovvoyi jonivorlar',
    badge: '🦁 4-bosqiç: Yovvoyi Jonivorlar',
    difficultyLevel: 4,
    cards: [
      {
        id: 'num-16',
        name: 'Ön olti (16)',
        emoji: '🔢',
        voice: 'Ön olti! Ikki xonali son: Ön oltita yangi bilim kitobi!',
        category: 'numbers',
        colorBg: 'bg-purple-100/90 text-purple-900',
        borderColor: 'border-purple-400',
        cardBgHex: '#9333EA',
        cardShadowHex: '#7E22CE',
        textShadowHex: '#581C87',
        detailItems: [{ name: '16 Kitob', emoji: '📚', voice: 'Ön oltita kitob!' }],
      },
      {
        id: 'num-17',
        name: 'Ön yetti (17)',
        emoji: '🔢',
        voice: 'Ön yetti! Ikki xonali son: Ön yettita gözal kapalak!',
        category: 'numbers',
        colorBg: 'bg-pink-100/90 text-pink-900',
        borderColor: 'border-pink-400',
        cardBgHex: '#DB2777',
        cardShadowHex: '#BE185D',
        textShadowHex: '#831843',
        detailItems: [{ name: '17 Kapalak', emoji: '🦋', voice: 'Ön yettita kapalak!' }],
      },
      {
        id: 'num-18',
        name: 'Ön sakkiz (18)',
        emoji: '🔢',
        voice: 'Ön sakkiz! Ikki xonali son: Ön sakkizta şirin qulupnay!',
        category: 'numbers',
        colorBg: 'bg-rose-100/90 text-rose-900',
        borderColor: 'border-rose-400',
        cardBgHex: '#E11D48',
        cardShadowHex: '#BE123C',
        textShadowHex: '#881337',
        detailItems: [{ name: '18 Qulupnay', emoji: '🍓', voice: 'Ön sakkizta qulupnay!' }],
      },
      {
        id: 'num-19',
        name: 'Ön töqqiz (19)',
        emoji: '🔢',
        voice: 'Ön töqqiz! Yigirmadan bitta oldingi ikki xonali son!',
        category: 'numbers',
        colorBg: 'bg-orange-100/90 text-orange-900',
        borderColor: 'border-orange-400',
        cardBgHex: '#EA580C',
        cardShadowHex: '#C2410C',
        textShadowHex: '#7C2D12',
        detailItems: [{ name: '19 Yulduz', emoji: '⭐', voice: 'Ön töqqizta yulduzça!' }],
      },
      {
        id: 'num-20',
        name: 'Yigirma (20)',
        emoji: '🔢',
        voice: 'Yigirma! Katta ikki xonali son: Ikkita önlik birlaşib yigirma böladi!',
        category: 'numbers',
        colorBg: 'bg-amber-100/90 text-amber-900',
        borderColor: 'border-amber-400',
        cardBgHex: '#D97706',
        cardShadowHex: '#B45309',
        textShadowHex: '#78350F',
        detailItems: [
          { name: '10 + 10', emoji: '🔢', voice: 'Ikkita önlik — yigirma!' },
          { name: '20 Konfet', emoji: '🍬', voice: 'Yigirmata şirin konfet!' },
        ],
      },
      {
        id: 'bird-cuckoo',
        name: 'Kakku',
        emoji: '🪶',
        voice: 'Kakku! Örmonlarda \'kuk-ku, kuk-ku\' deb yoqimli sayraydigan xuşovoz quş!',
        category: 'animals',
        colorBg: 'bg-emerald-100/90 text-emerald-900',
        borderColor: 'border-emerald-400',
        cardBgHex: '#059669',
        cardShadowHex: '#047857',
        textShadowHex: '#064E3B',
        detailItems: [{ name: 'Kuk-ku', emoji: '🎵', voice: 'Çiroyli sayraydi!' }],
      },
      {
        id: 'bird-stork',
        name: 'Laylak',
        emoji: '🪽',
        voice: 'Laylak! Baland minora va daraxtlarga uya quruvçi tinçlik elçisi oppoq laylak!',
        category: 'animals',
        colorBg: 'bg-cyan-100/90 text-cyan-900',
        borderColor: 'border-cyan-400',
        cardBgHex: '#0891B2',
        cardShadowHex: '#0E7490',
        textShadowHex: '#164E63',
        detailItems: [{ name: 'Uzoq parvoz', emoji: '✈️', voice: 'Issiq ölkalarga uçadi!' }],
      },
      {
        id: 'bird-flamingo',
        name: 'Flamingo',
        emoji: '🦩',
        voice: 'Flamingo! Puşti rangli patlari bilan suv böyida bir oyoqda turuvçi nafis quş!',
        category: 'animals',
        colorBg: 'bg-pink-100/90 text-pink-900',
        borderColor: 'border-pink-400',
        cardBgHex: '#DB2777',
        cardShadowHex: '#BE185D',
        textShadowHex: '#831843',
        detailItems: [{ name: 'Puşti pat', emoji: '🦩', voice: 'Jozibador puşti rang!' }],
      },
      {
        id: 'bird-parrot',
        name: 'Tötiquş',
        emoji: '🦜',
        voice: 'Tötiquş! Insonlar sözini tez örganib, quvnoq gapiruvçi aqlli quş!',
        category: 'animals',
        colorBg: 'bg-lime-100/90 text-lime-900',
        borderColor: 'border-lime-400',
        cardBgHex: '#65A30D',
        cardShadowHex: '#4D7C0F',
        textShadowHex: '#365314',
        detailItems: [{ name: 'Gapiruvçi', emoji: '🗣️', voice: 'Sözlarni takrorlaydi!' }],
      },
      {
        id: 'a-lion',
        name: 'Şer (Arslon)',
        emoji: '🦁',
        voice: 'Şer! Hayvonlar şohi, jasur, qalin yoli bor qudratli arslon!',
        category: 'animals',
        colorBg: 'bg-amber-100/90 text-amber-900',
        borderColor: 'border-amber-400',
        cardBgHex: '#D97706',
        cardShadowHex: '#B45309',
        textShadowHex: '#78350F',
        detailItems: [{ name: 'Şohona yol', emoji: '🦁', voice: 'Hayvonlar qiroli!' }],
      },
      {
        id: 'a-giraffe',
        name: 'Jirafa',
        emoji: '🦒',
        voice: 'Jirafa! Dunyodagi eng uzun böyinli, baland daraxt şoxlaridan yaproq yeyuvçi mehribon jonivor!',
        category: 'animals',
        colorBg: 'bg-yellow-100/90 text-yellow-900',
        borderColor: 'border-yellow-400',
        cardBgHex: '#CA8A04',
        cardShadowHex: '#A16207',
        textShadowHex: '#713F12',
        detailItems: [{ name: 'Uzun böyin', emoji: '🦒', voice: 'Eng baland daraxtlarga yetadi!' }],
      },
      {
        id: 'w-qalam',
        name: 'Qalam',
        emoji: '✏️',
        voice: 'Qalam! Oq qoğozga çiroyli harflar yozuvçi va sehrli rasmlar çizuvçi asbob!',
        category: 'animals',
        colorBg: 'bg-blue-100/90 text-blue-900',
        borderColor: 'border-blue-400',
        cardBgHex: '#2563EB',
        cardShadowHex: '#1D4ED8',
        textShadowHex: '#1E3A8A',
        detailItems: [{ name: 'Rasm çiziş', emoji: '🎨', voice: 'Rang-barang çizamiz!' }],
      },
    ],
  },

  // -----------------------------------------------------------
  // SET 4: 5-to'plam: 2 XONALI O'NLIKLAR (25-50), SUV OSTI OLAMI va KATTA SO'ZLAR
  // -----------------------------------------------------------
  {
    setIndex: 4,
    title: '5-töplam: Suv Osti Olami va Önliklar',
    subtitle: '25 dan 50 gaça sonlar, okean kiti, delfin va döstlik qadriyati',
    badge: '🐋 5-bosqiç: Suv Osti & Önliklar',
    difficultyLevel: 5,
    cards: [
      {
        id: 'num-25',
        name: 'Yigirma beş (25)',
        emoji: '🔢',
        voice: 'Yigirma beş! Ikki xonali son: 25 ta ğoliblik oltin yulduzi!',
        category: 'numbers',
        colorBg: 'bg-yellow-100/90 text-yellow-900',
        borderColor: 'border-yellow-400',
        cardBgHex: '#EAB308',
        cardShadowHex: '#CA8A04',
        textShadowHex: '#713F12',
        detailItems: [{ name: 'Çorak yuz', emoji: '⭐', voice: 'Yuzning törtdan biri — 25!' }],
      },
      {
        id: 'num-30',
        name: 'Öttiz (30)',
        emoji: '🔢',
        voice: 'Öttiz! Katta ikki xonali son: Bir oyda öttiz kun bor! Uçtalik önlik!',
        category: 'numbers',
        colorBg: 'bg-sky-100/90 text-sky-900',
        borderColor: 'border-sky-400',
        cardBgHex: '#0284C7',
        cardShadowHex: '#0369A1',
        textShadowHex: '#082F49',
        detailItems: [{ name: '30 Kun', emoji: '🗓️', voice: 'Bir oy öttiz kun!' }],
      },
      {
        id: 'num-35',
        name: 'Öttiz beş (35)',
        emoji: '🔢',
        voice: 'Öttiz beş! Ikki xonali son: 35 ta qiziqarli bolalar ertagi!',
        category: 'numbers',
        colorBg: 'bg-indigo-100/90 text-indigo-900',
        borderColor: 'border-indigo-400',
        cardBgHex: '#6366F1',
        cardShadowHex: '#4F46E5',
        textShadowHex: '#312E81',
        detailItems: [{ name: '35 Ertak', emoji: '📖', voice: 'Öttiz beşta ertak!' }],
      },
      {
        id: 'num-40',
        name: 'Qirq (40)',
        emoji: '🔢',
        voice: 'Qirq! Katta ikki xonali son: Törtta önlik — qirq böladi!',
        category: 'numbers',
        colorBg: 'bg-teal-100/90 text-teal-900',
        borderColor: 'border-teal-400',
        cardBgHex: '#0D9488',
        cardShadowHex: '#0F766E',
        textShadowHex: '#134E4A',
        detailItems: [{ name: '4 x 10', emoji: '🔢', voice: 'Törtta önlik teng qirq!' }],
      },
      {
        id: 'num-50',
        name: 'Ellik (50)',
        emoji: '🔢',
        voice: 'Ellik! Katta ikki xonali son: Yuzning teng yarmi — ellik!',
        category: 'numbers',
        colorBg: 'bg-purple-100/90 text-purple-900',
        borderColor: 'border-purple-400',
        cardBgHex: '#7C3AED',
        cardShadowHex: '#6D28D9',
        textShadowHex: '#4C1D95',
        detailItems: [{ name: 'Yarim yuz', emoji: '💯', voice: 'Yuzning yarmi ellik!' }],
      },
      {
        id: 'sea-whale',
        name: 'Kit',
        emoji: '🐋',
        voice: 'Kit! Okeanlarning eng ulkan, bağrikeng va qudratli suv jonzoti!',
        category: 'animals',
        colorBg: 'bg-blue-100/90 text-blue-900',
        borderColor: 'border-blue-400',
        cardBgHex: '#1D4ED8',
        cardShadowHex: '#1E40AF',
        textShadowHex: '#172554',
        detailItems: [
          { name: 'Favvora', emoji: '💦', voice: 'Suv favvorasi otadi!' },
          { name: 'Eng ulkan', emoji: '🌊', voice: 'Dunyodagi eng katta jonivor!' },
        ],
      },
      {
        id: 'sea-dolphin',
        name: 'Delfin',
        emoji: '🐬',
        voice: 'Delfin! Suvdan baland sakrovçi, juda aqlli va insonlarning sevimli sodiq dösti!',
        category: 'animals',
        colorBg: 'bg-cyan-100/90 text-cyan-900',
        borderColor: 'border-cyan-400',
        cardBgHex: '#06B6D4',
        cardShadowHex: '#0891B2',
        textShadowHex: '#164E63',
        detailItems: [
          { name: 'Aqlli', emoji: '🐬', voice: 'Döstona va çaqqon!' },
          { name: 'Baland sakraş', emoji: '✨', voice: 'Suv ustida quvnoq öynaydi!' },
        ],
      },
      {
        id: 'sea-shark',
        name: 'Akula',
        emoji: '🦈',
        voice: 'Akula! Ötkir tişli, suv tubida tez suzuvçi okean sayyohi!',
        category: 'animals',
        colorBg: 'bg-slate-100/90 text-slate-900',
        borderColor: 'border-slate-400',
        cardBgHex: '#475569',
        cardShadowHex: '#334155',
        textShadowHex: '#0F172A',
        detailItems: [{ name: 'Tez suzar', emoji: '🌊', voice: 'Tezkor suzuvçi!' }],
      },
      {
        id: 'sea-turtle',
        name: 'Dengiz toşbaqasi',
        emoji: '🐢',
        voice: 'Dengiz toşbaqasi! Yuz yildan ortiq vaqt okean tölqinlarida sayr qiluvçi xotirjam jonivor!',
        category: 'animals',
        colorBg: 'bg-emerald-100/90 text-emerald-900',
        borderColor: 'border-emerald-400',
        cardBgHex: '#059669',
        cardShadowHex: '#047857',
        textShadowHex: '#064E3B',
        detailItems: [{ name: 'Mustahkam kosa', emoji: '🛡️', voice: 'Toşdek mustahkam uyçasi!' }],
      },
      {
        id: 'sea-octopus',
        name: 'Sakkizoyoq',
        emoji: '🐙',
        voice: 'Sakkizoyoq! Sakkizta epçil paypaslagiçga ega, rangini özgartiruvçi ğaroyib jonzot!',
        category: 'animals',
        colorBg: 'bg-fuchsia-100/90 text-fuchsia-900',
        borderColor: 'border-fuchsia-400',
        cardBgHex: '#C026D3',
        cardShadowHex: '#A21CAF',
        textShadowHex: '#701A75',
        detailItems: [{ name: '8 Paypaslagiç', emoji: '🐙', voice: 'Har bir oyoği çaqqon!' }],
      },
      {
        id: 'w-dostlik',
        name: 'Döstlik',
        emoji: '🤝',
        voice: 'Döstlik! Bir-birini qöllab-quvvatlaydigan, samimiy va mehrli insonlarning gözal riştasi!',
        category: 'animals',
        colorBg: 'bg-amber-100/90 text-amber-900',
        borderColor: 'border-amber-400',
        cardBgHex: '#F59E0B',
        cardShadowHex: '#D97706',
        textShadowHex: '#78350F',
        detailItems: [
          { name: 'Hamjihatlik', emoji: '❤️', voice: 'Birga öynaymiz va örganamiz!' },
          { name: 'Yordam', emoji: '🌟', voice: 'Doim bir-birimizga kömaklaşamiz!' },
        ],
      },
      {
        id: 's-hexagon',
        name: 'Oltiburçak',
        emoji: '⬡',
        voice: 'Oltiburçak! Oltita tomoni bor şakl! Asalarilar öz uyasini aynan şu şaklda quradi!',
        category: 'shapes',
        colorBg: 'bg-yellow-100/90 text-yellow-900',
        borderColor: 'border-yellow-400',
        cardBgHex: '#EAB308',
        cardShadowHex: '#CA8A04',
        textShadowHex: '#713F12',
        detailItems: [{ name: 'Asalari uyasi', emoji: '🍯', voice: 'Tabiatdagi mukammal şakl!' }],
      },
    ],
  },

  // -----------------------------------------------------------
  // SET 5: 6-to'plam: 2 XONALI KATTA SONLAR (60-100), EKZOTIK JONIVORLAR
  // -----------------------------------------------------------
  {
    setIndex: 5,
    title: '6-töplam: Katta Sonlar va Ekzotik Hayvonlar',
    subtitle: '60 dan 100 gaça sonlar, karkidon, begemot, gepard va şimpanze',
    badge: '🦏 6-bosqiç: Katta Sonlar & Ekzotiklar',
    difficultyLevel: 6,
    cards: [
      {
        id: 'num-60',
        name: 'Oltmiş (60)',
        emoji: '🔢',
        voice: 'Oltmiş! Katta son: Bir soatda oltmiş daqiqa vaqt bor!',
        category: 'numbers',
        colorBg: 'bg-blue-100/90 text-blue-900',
        borderColor: 'border-blue-400',
        cardBgHex: '#2563EB',
        cardShadowHex: '#1D4ED8',
        textShadowHex: '#1E3A8A',
        detailItems: [{ name: '60 Daqiqa', emoji: '⏱️', voice: 'Bir soat vaqt!' }],
      },
      {
        id: 'num-70',
        name: 'Yetmiş (70)',
        emoji: '🔢',
        voice: 'Yetmiş! Ikki xonali son: Yetmişta parvoz qilgan kabutarlar!',
        category: 'numbers',
        colorBg: 'bg-teal-100/90 text-teal-900',
        borderColor: 'border-teal-400',
        cardBgHex: '#0D9488',
        cardShadowHex: '#0F766E',
        textShadowHex: '#134E4A',
        detailItems: [{ name: '7 x 10', emoji: '🔢', voice: 'Yettita önlik!' }],
      },
      {
        id: 'num-80',
        name: 'Sakson (80)',
        emoji: '🔢',
        voice: 'Sakson! Ikki xonali son: Saksonta yaşil arçazor daraxti!',
        category: 'numbers',
        colorBg: 'bg-emerald-100/90 text-emerald-900',
        borderColor: 'border-emerald-400',
        cardBgHex: '#059669',
        cardShadowHex: '#047857',
        textShadowHex: '#064E3B',
        detailItems: [{ name: '80 Daraxt', emoji: '🌲', voice: 'Saksonta arça!' }],
      },
      {
        id: 'num-90',
        name: 'Töqson (90)',
        emoji: '🔢',
        voice: 'Töqson! Katta ikki xonali son: Töqsonta yangi örganilgan söz!',
        category: 'numbers',
        colorBg: 'bg-amber-100/90 text-amber-900',
        borderColor: 'border-amber-400',
        cardBgHex: '#D97706',
        cardShadowHex: '#B45309',
        textShadowHex: '#78350F',
        detailItems: [{ name: '9 x 10', emoji: '🔢', voice: 'Töqqizta önlik!' }],
      },
      {
        id: 'num-99',
        name: 'Töqson töqqiz (99)',
        emoji: '🔢',
        voice: 'Töqson töqqiz! Eng katta ikki xonali son — 99!',
        category: 'numbers',
        colorBg: 'bg-rose-100/90 text-rose-900',
        borderColor: 'border-rose-400',
        cardBgHex: '#E11D48',
        cardShadowHex: '#BE123C',
        textShadowHex: '#881337',
        detailItems: [{ name: 'Eng katta 2 xonali', emoji: '🏆', voice: 'Yuzdan bitta oldingi son!' }],
      },
      {
        id: 'num-100',
        name: 'Yuz (100)',
        emoji: '💯',
        voice: 'Yuz! Birinçi uç xonali son: Yuz foiz bilimdonlik va ğalaba!',
        category: 'numbers',
        colorBg: 'bg-yellow-100/90 text-yellow-900',
        borderColor: 'border-yellow-400',
        cardBgHex: '#EAB308',
        cardShadowHex: '#CA8A04',
        textShadowHex: '#713F12',
        detailItems: [{ name: '100 Foiz', emoji: '💯', voice: 'Töliq ğalaba!' }],
      },
      {
        id: 'a-rhino',
        name: 'Karkidon',
        emoji: '🦏',
        voice: 'Karkidon! Burnida mustahkam şoxi bölgan ulkan va kuçli jonivor!',
        category: 'animals',
        colorBg: 'bg-slate-100/90 text-slate-900',
        borderColor: 'border-slate-400',
        cardBgHex: '#475569',
        cardShadowHex: '#334155',
        textShadowHex: '#0F172A',
        detailItems: [{ name: 'Kuçli şox', emoji: '🦏', voice: 'Qattiq şoxi bor!' }],
      },
      {
        id: 'a-hippo',
        name: 'Begemot',
        emoji: '🦛',
        voice: 'Begemot! Katta oğzi bilan suvda salqinlanişni yoqtiruvçi bahaybat hayvon!',
        category: 'animals',
        colorBg: 'bg-indigo-100/90 text-indigo-900',
        borderColor: 'border-indigo-400',
        cardBgHex: '#4F46E5',
        cardShadowHex: '#4338CA',
        textShadowHex: '#312E81',
        detailItems: [{ name: 'Suvda suzar', emoji: '🌊', voice: 'Salqin suvni sevadi!' }],
      },
      {
        id: 'a-cheetah',
        name: 'Gepard',
        emoji: '🐆',
        voice: 'Gepard! Dunyodagi eng tez yuguruvçi epçil va çaqqon jonivor!',
        category: 'animals',
        colorBg: 'bg-amber-100/90 text-amber-900',
        borderColor: 'border-amber-400',
        cardBgHex: '#D97706',
        cardShadowHex: '#B45309',
        textShadowHex: '#78350F',
        detailItems: [{ name: 'Şamoldek tez', emoji: '⚡', voice: 'Maşinadan tez yuguradi!' }],
      },
      {
        id: 'a-chimp',
        name: 'Şimpanze',
        emoji: '🐵',
        voice: 'Şimpanze! Daraxtlarda çaqqon sakrovçi, aql-idroki yuqori döstona maymun!',
        category: 'animals',
        colorBg: 'bg-stone-100/90 text-stone-900',
        borderColor: 'border-stone-400',
        cardBgHex: '#78716C',
        cardShadowHex: '#57534E',
        textShadowHex: '#1C1917',
        detailItems: [{ name: 'Epçil', emoji: '🍌', voice: 'Banan yeyişni yaxşi köradi!' }],
      },
      {
        id: 'a-kangaroo',
        name: 'Kenguru',
        emoji: '🦘',
        voice: 'Kenguru! Baland sakrovçi va mitti bolasini oldidagi xaltasida olib yuruvçi jonivor!',
        category: 'animals',
        colorBg: 'bg-orange-100/90 text-orange-900',
        borderColor: 'border-orange-400',
        cardBgHex: '#EA580C',
        cardShadowHex: '#C2410C',
        textShadowHex: '#7C2D12',
        detailItems: [{ name: 'Sehrli xalta', emoji: '🦘', voice: 'Bolasini xaltasida asraydi!' }],
      },
      {
        id: 'w-quyosh',
        name: 'Quyoş',
        emoji: '☀️',
        voice: 'Quyoş! Butun yer yuzini yorituvçi, ösimliklarni östiruvçi va iliqlik beruvçi buyuk yulduz!',
        category: 'animals',
        colorBg: 'bg-yellow-100/90 text-yellow-900',
        borderColor: 'border-yellow-400',
        cardBgHex: '#EAB308',
        cardShadowHex: '#CA8A04',
        textShadowHex: '#713F12',
        detailItems: [{ name: 'Nurli ziyo', emoji: '✨', voice: 'Hayot manbai!' }],
      },
    ],
  },

  // -----------------------------------------------------------
  // SET 6: 7-to'plam: KATTA SO'ZLAR, HASHAROTLAR, FAN VA TABIAT
  // -----------------------------------------------------------
  {
    setIndex: 6,
    title: '7-töplam: Fan, Tabiat va Katta Sözlar',
    subtitle: 'Öqituvçi, kosmonavt, samolyot, astronomiya va mehnatkaş haşarotlar',
    badge: '🚀 7-bosqiç: Fan va Katta Sözlar',
    difficultyLevel: 7,
    cards: [
      {
        id: 'w-oqituvchi',
        name: 'Öqituvçi',
        emoji: '👩‍🏫',
        voice: 'Öqituvçi! Bolajonlarga mehr bilan öqiş, yoziş va çiroyli odobni örgatuvçi mehribon ustoz!',
        category: 'animals',
        colorBg: 'bg-indigo-100/90 text-indigo-900',
        borderColor: 'border-indigo-400',
        cardBgHex: '#4F46E5',
        cardShadowHex: '#4338CA',
        textShadowHex: '#312E81',
        detailItems: [{ name: 'Ustoz', emoji: '📚', voice: 'Bizga bilim beruvçi inson!' }],
      },
      {
        id: 'w-kosmonavt',
        name: 'Kosmonavt',
        emoji: '👨‍🚀',
        voice: 'Kosmonavt! Skafandr kiyib, raketa bilan yulduzlar va koinotga sayohat qiluvçi jasur inson!',
        category: 'animals',
        colorBg: 'bg-violet-100/90 text-violet-900',
        borderColor: 'border-violet-400',
        cardBgHex: '#7C3AED',
        cardShadowHex: '#6D28D9',
        textShadowHex: '#4C1D95',
        detailItems: [{ name: 'Raketa', emoji: '🚀', voice: 'Yulduzlar tomon uçadi!' }],
      },
      {
        id: 'w-samolyot',
        name: 'Samolyot',
        emoji: '✈️',
        voice: 'Samolyot! Bulutlar ustidan uçib, odamlarni uzoq şaharlarga tez eltuvçi pölat qanotli havo kemasi!',
        category: 'animals',
        colorBg: 'bg-sky-100/90 text-sky-900',
        borderColor: 'border-sky-400',
        cardBgHex: '#0284C7',
        cardShadowHex: '#0369A1',
        textShadowHex: '#082F49',
        detailItems: [{ name: 'Bulutlar', emoji: '☁️', voice: 'Osmon böylab parvoz qiladi!' }],
      },
      {
        id: 'w-astronomiya',
        name: 'Astronomiya',
        emoji: '🔭',
        voice: 'Astronomiya! Osmondagi yulduzlar, oy, quyoş va sirli sayyoralarni örganuvçi ajoyib fan!',
        category: 'animals',
        colorBg: 'bg-purple-100/90 text-purple-900',
        borderColor: 'border-purple-400',
        cardBgHex: '#9333EA',
        cardShadowHex: '#7E22CE',
        textShadowHex: '#581C87',
        detailItems: [{ name: 'Teleskop', emoji: '🔭', voice: 'Yulduzlarni kuzatamiz!' }],
      },
      {
        id: 'w-kamalak',
        name: 'Kamalak',
        emoji: '🌈',
        voice: 'Kamalak! Yomğirdan söng quyoş çiqqanda osmonda paydo böladigan yetti xil rangli sehrli köprik!',
        category: 'animals',
        colorBg: 'bg-cyan-100/90 text-cyan-900',
        borderColor: 'border-cyan-400',
        cardBgHex: '#06B6D4',
        cardShadowHex: '#0891B2',
        textShadowHex: '#164E63',
        detailItems: [{ name: '7 Rang', emoji: '🌈', voice: 'Yetti nafis rang!' }],
      },
      {
        id: 'w-kapalak',
        name: 'Kapalak',
        emoji: '🦋',
        voice: 'Kapalak! Naqşdor rangli qanotlari bilan gullar uzra raqs tuşuvçi nozik jonivor!',
        category: 'animals',
        colorBg: 'bg-pink-100/90 text-pink-900',
        borderColor: 'border-pink-400',
        cardBgHex: '#DB2777',
        cardShadowHex: '#BE185D',
        textShadowHex: '#831843',
        detailItems: [{ name: 'Gullar', emoji: '🌸', voice: 'Gullarda raqsga tuşadi!' }],
      },
      {
        id: 'ins-bee',
        name: 'Asalari',
        emoji: '🐝',
        voice: 'Asalari! Ertalabdan keçgaça gullardan şira yiğib, şifobaxş asal tayyorlovçi mehnatkaş qunt!',
        category: 'animals',
        colorBg: 'bg-amber-100/90 text-amber-900',
        borderColor: 'border-amber-400',
        cardBgHex: '#D97706',
        cardShadowHex: '#B45309',
        textShadowHex: '#78350F',
        detailItems: [{ name: 'Şirin asal', emoji: '🍯', voice: 'Foydali asal!' }],
      },
      {
        id: 'ins-dragonfly',
        name: 'Ninaçi',
        emoji: '🪰',
        voice: 'Ninaçi! Çiroyli şaffof qanotli, havoda töxtab tura oladigan çaqqon uçar jonivor!',
        category: 'animals',
        colorBg: 'bg-teal-100/90 text-teal-900',
        borderColor: 'border-teal-400',
        cardBgHex: '#0D9488',
        cardShadowHex: '#0F766E',
        textShadowHex: '#134E4A',
        detailItems: [{ name: 'Şaffof qanot', emoji: '✨', voice: 'Miltirab turuvçi qanotlar!' }],
      },
      {
        id: 'ins-ladybug',
        name: 'Xonqizi',
        emoji: '🐞',
        voice: 'Xonqizi! Qizil qanotlarida qora xollari bor yoqimtoy zararsiz qönğizça!',
        category: 'animals',
        colorBg: 'bg-rose-100/90 text-rose-900',
        borderColor: 'border-rose-400',
        cardBgHex: '#E11D48',
        cardShadowHex: '#BE123C',
        textShadowHex: '#881337',
        detailItems: [{ name: 'Qora xollar', emoji: '🐞', voice: 'Qanotida qora nuqtaçalar!' }],
      },
      {
        id: 'bird-ostrich',
        name: 'Tuyaquş',
        emoji: '🪶',
        voice: 'Tuyaquş! Qanotlari bölsa-da uçmaydigan, lekin juda tez yuguruvçi Afrika quşi!',
        category: 'animals',
        colorBg: 'bg-stone-100/90 text-stone-900',
        borderColor: 'border-stone-400',
        cardBgHex: '#78716C',
        cardShadowHex: '#57534E',
        textShadowHex: '#1C1917',
        detailItems: [{ name: 'Tezkor oyoq', emoji: '💨', voice: 'Juda tez yuguradi!' }],
      },
      {
        id: 'a-koala',
        name: 'Koala',
        emoji: '🐨',
        voice: 'Koala! Avstraliyadagi yevkalipt daraxtlarida xuşçaqçaq uxlaşni sevadigan yoqimtoy jonivor!',
        category: 'animals',
        colorBg: 'bg-slate-100/90 text-slate-900',
        borderColor: 'border-slate-400',
        cardBgHex: '#64748B',
        cardShadowHex: '#475569',
        textShadowHex: '#0F172A',
        detailItems: [{ name: 'Yevkalipt', emoji: '🍃', voice: 'Yaşil yaproqlarni sevadi!' }],
      },
      {
        id: 's-diamond',
        name: 'Romb (Olmos)',
        emoji: '🔷',
        voice: 'Romb! Qimmatbaho javohirdek yaltiroq törtta teng tomonli geometrik figura!',
        category: 'shapes',
        colorBg: 'bg-cyan-100/90 text-cyan-900',
        borderColor: 'border-cyan-400',
        cardBgHex: '#0891B2',
        cardShadowHex: '#0E7490',
        textShadowHex: '#164E63',
        detailItems: [{ name: 'Olmos', emoji: '💎', voice: 'Yaltiroq javohir!' }],
      },
    ],
  },

  // -----------------------------------------------------------
  // SET 7: 8-to'plam: TABIAT MO'JIZALARI, GEOMETRIYA VA VATANPARVARLIK
  // -----------------------------------------------------------
  {
    setIndex: 7,
    title: '8-töplam: Tabiat Möjizalari va Geometriya',
    subtitle: 'Şarşara, vulqon, okean, sayyoralar, trapetsiya va silindr',
    badge: '🌋 8-bosqiç: Tabiat Möjizalari',
    difficultyLevel: 8,
    cards: [
      {
        id: 'w-sharshara',
        name: 'Şarşara',
        emoji: '🌊',
        voice: 'Şarşara! Baland toğ qoyalaridan şiddat bilan şildirab oqib tuşuvçi gözal toza suv oqimi!',
        category: 'animals',
        colorBg: 'bg-cyan-100/90 text-cyan-900',
        borderColor: 'border-cyan-400',
        cardBgHex: '#0891B2',
        cardShadowHex: '#0E7490',
        textShadowHex: '#164E63',
        detailItems: [{ name: 'Kumuş suv', emoji: '💦', voice: 'Muzdek tiniq suv!' }],
      },
      {
        id: 'w-vulqon',
        name: 'Vulqon',
        emoji: '🌋',
        voice: 'Vulqon! Yer qa\'ridan qizigan olovli lava va tutun otilib çiquvçi sirli qadimiy toğ!',
        category: 'animals',
        colorBg: 'bg-orange-100/90 text-orange-900',
        borderColor: 'border-orange-400',
        cardBgHex: '#EA580C',
        cardShadowHex: '#C2410C',
        textShadowHex: '#7C2D12',
        detailItems: [{ name: 'Lava', emoji: '🔥', voice: 'Qizigan olovli toğ!' }],
      },
      {
        id: 'w-okean',
        name: 'Okean',
        emoji: '🌊',
        voice: 'Okean! Yer kurrasining katta qismini egallagan ulkan va tubsiz şör suv havzasi!',
        category: 'animals',
        colorBg: 'bg-blue-100/90 text-blue-900',
        borderColor: 'border-blue-400',
        cardBgHex: '#1D4ED8',
        cardShadowHex: '#1E40AF',
        textShadowHex: '#172554',
        detailItems: [{ name: 'Tölqinlar', emoji: '🌊', voice: 'Mavj uruvçi ulkan tölqinlar!' }],
      },
      {
        id: 'w-sayyora',
        name: 'Sayyora',
        emoji: '🪐',
        voice: 'Sayyora! Quyoş atrofida aylanuvçi şar şaklidagi Yer, Mars, Yupiter kabi samoviy jismlar!',
        category: 'animals',
        colorBg: 'bg-violet-100/90 text-violet-900',
        borderColor: 'border-violet-400',
        cardBgHex: '#7C3AED',
        cardShadowHex: '#6D28D9',
        textShadowHex: '#4C1D95',
        detailItems: [{ name: 'Koinot', emoji: '🌌', voice: 'Çeksiz fazo jismi!' }],
      },
      {
        id: 'w-vatan',
        name: 'Vatanparvar',
        emoji: '🇺🇿',
        voice: 'Vatanparvar! Öz ona vatanini sevadigan, uni asrab-avaylaydigan va rivojlantiruvçi vafodor inson!',
        category: 'animals',
        colorBg: 'bg-sky-100/90 text-sky-900',
        borderColor: 'border-sky-400',
        cardBgHex: '#0284C7',
        cardShadowHex: '#0369A1',
        textShadowHex: '#082F49',
        detailItems: [{ name: 'Ona Vatan', emoji: '🇺🇿', voice: 'Biz sevgan Özbekiston!' }],
      },
      {
        id: 'w-muhandis',
        name: 'Muhandis',
        emoji: '👷',
        voice: 'Muhandis! Mustahkam köpriklar, baland uylar va aqlli maşinalarni loyihalaştiruvçi usta kişi!',
        category: 'animals',
        colorBg: 'bg-amber-100/90 text-amber-900',
        borderColor: 'border-amber-400',
        cardBgHex: '#D97706',
        cardShadowHex: '#B45309',
        textShadowHex: '#78350F',
        detailItems: [{ name: 'Çizma', emoji: '📐', voice: 'Baland binolar quruvçi!' }],
      },
      {
        id: 'a-chameleon',
        name: 'Xameleon',
        emoji: '🦎',
        voice: 'Xameleon! Rangini atrof-muhitga qarab sehrgarlardek özgartira oladigan nozik kaltakesak!',
        category: 'animals',
        colorBg: 'bg-emerald-100/90 text-emerald-900',
        borderColor: 'border-emerald-400',
        cardBgHex: '#059669',
        cardShadowHex: '#047857',
        textShadowHex: '#064E3B',
        detailItems: [{ name: 'Rang özgarişi', emoji: '🎨', voice: 'Sehrli kamuflaj!' }],
      },
      {
        id: 'bird-penguin',
        name: 'Pingvin',
        emoji: '🐧',
        voice: 'Pingvin! Qutb muzliklarida yaşovçi, sovuqdan qörqmaydigan va çaqqon suzuvçi quş!',
        category: 'animals',
        colorBg: 'bg-slate-100/90 text-slate-900',
        borderColor: 'border-slate-400',
        cardBgHex: '#334155',
        cardShadowHex: '#1E293B',
        textShadowHex: '#020617',
        detailItems: [{ name: 'Muzlik', emoji: '❄️', voice: 'Muz ustida sirpanadi!' }],
      },
      {
        id: 'w-oila',
        name: 'Oila',
        emoji: '👨‍👩‍👧‍👦',
        voice: 'Oila! Bizni çeksiz sevadigan ota-onamiz, aka-uka va opa-singillarimiz jamlangan eng issiq maskan!',
        category: 'animals',
        colorBg: 'bg-rose-100/90 text-rose-900',
        borderColor: 'border-rose-400',
        cardBgHex: '#E11D48',
        cardShadowHex: '#BE123C',
        textShadowHex: '#881337',
        detailItems: [{ name: 'Mehr', emoji: '❤️', voice: 'Eng qadrdon insonlarimiz!' }],
      },
      {
        id: 's-trapezoid',
        name: 'Trapetsiya',
        emoji: '⏢',
        voice: 'Trapetsiya! Pastki va ustki tomonlari bir-biriga parallel bölgan geometrik şakl!',
        category: 'shapes',
        colorBg: 'bg-teal-100/90 text-teal-900',
        borderColor: 'border-teal-400',
        cardBgHex: '#0D9488',
        cardShadowHex: '#0F766E',
        textShadowHex: '#134E4A',
        detailItems: [{ name: 'Parallel tomon', emoji: '⏢', voice: 'Geometrik figura!' }],
      },
      {
        id: 's-cylinder',
        name: 'Silindr',
        emoji: '🛢️',
        voice: 'Silindr! Ikkala asosi doiradan iborat bölgan dumaloq fazoviy jism!',
        category: 'shapes',
        colorBg: 'bg-indigo-100/90 text-indigo-900',
        borderColor: 'border-indigo-400',
        cardBgHex: '#4F46E5',
        cardShadowHex: '#4338CA',
        textShadowHex: '#312E81',
        detailItems: [{ name: 'Dumaloq hajm', emoji: '🛢️', voice: '3D fazoviy şakl!' }],
      },
      {
        id: 'c-gold',
        name: 'Oltinrang',
        emoji: '✨',
        voice: 'Oltinrang! Quyoşdek porlovçi, eng qadrli va yorqin jilvador rang!',
        category: 'colors',
        colorBg: 'bg-amber-100/90 text-amber-900',
        borderColor: 'border-amber-400',
        cardBgHex: '#D97706',
        cardShadowHex: '#B45309',
        textShadowHex: '#78350F',
        detailItems: [{ name: 'Quyoş jilosi', emoji: '☀️', voice: 'Porlab turuvçi jilo!' }],
      },
    ],
  },
];

// -------------------------------------------------------------
// Procedural Infinite Generator (for setIndex >= 8)
// Guarantees endless progression with zero duplicates per set
// -------------------------------------------------------------
const INFINITE_ANIMALS_BIRDS = [
  { id: 'bird-pelican', name: 'Pelikan', emoji: '🦆', voice: 'Pelikan! Tumşuği ostida baliq uşlaydigan katta xaltasi bor dengiz quşi!' },
  { id: 'bird-albatross', name: 'Albatros', emoji: '🦅', voice: 'Albatros! Okeanlar uzra kunlab qanot qoqmay uça oladigan bahaybat quş!' },
  { id: 'bird-hummingbird', name: 'Kolibri', emoji: '🐦', voice: 'Kolibri! Dunyodagi eng mitti va qanotlarini soniyasiga 80 marta qoqadigan tezkor quşça!' },
  { id: 'bird-hawk', name: 'Qirğiy', emoji: '🦅', voice: 'Qirğiy! Epçil va ötkir nigohli, ovçi quş!' },
  { id: 'bird-swan', name: 'Oqquş', emoji: '🦢', voice: 'Oqquş! Moviy köllarda nafis suzuvçi va sadoqat ramzi bölgan gözal quş!' },
  { id: 'bird-dove', name: 'Kabutar', emoji: '🕊️', voice: 'Kabutar! Tinçlik va xuşxabar ramzi bölgan oq qanotli döst!' },
  { id: 'a-panther', name: 'Qora pantera', emoji: '🐆', voice: 'Qora pantera! Qoronğuda körinmaydigan, juda epçil va çaqqon yirtqiç!' },
  { id: 'a-beaver', name: 'Qunduz', emoji: '🦫', voice: 'Qunduz! Daryolarda yoğoçlardan mustahkam töğonlar quruvçi mehnatkaş muhandis jonivor!' },
  { id: 'a-walrus', name: 'Morj', emoji: '🦭', voice: 'Morj! Muzliklarda yaşovçi, ikkita uzun oq tişi bor ulkan dengiz jonivori!' },
  { id: 'a-seal', name: 'Tyulen', emoji: '🦭', voice: 'Tyulen! Suvda baliqdek suzuvçi, quloqlari silliq dengiz muşugi!' },
  { id: 'a-llama', name: 'Lama', emoji: '🦙', voice: 'Lama! Baland And toğlarida yaşovçi, qalin issiq yungi bor yoqimtoy tuyasimon jonivor!' },
  { id: 'a-alpaca', name: 'Alpaka', emoji: '🦙', voice: 'Alpaka! Mayin va ipakdek yumşoq yungi bilan maşhur döstona hayvon!' },
  { id: 'sea-seahorse', name: 'Dengiz oti', emoji: '🐡', voice: 'Dengiz oti! Suv ötlari orasida vertikal suzuvçi nafis dengiz jonzoti!' },
  { id: 'sea-crab', name: 'Qisqiçbaqa', emoji: '🦀', voice: 'Qisqiçbaqa! Qattiq sovuti va ikkita baquvvat qisqiçi bor suv jonivori!' },
  { id: 'sea-jellyfish', name: 'Meduza', emoji: '🪼', voice: 'Meduza! Suvda şaffof soyabondek suzuvçi nurli jonzot!' },
  { id: 'a-hedgehog', name: 'Tipratikan', emoji: '🦔', voice: 'Tipratikan! Ustida ötkir ignalari bor, xavf sezganda koptokdek dumalovçi jonivor!' },
];

const INFINITE_BIG_WORDS = [
  { id: 'w-donolik', name: 'Donolik', emoji: '🧠', voice: 'Donolik! Köp kitob öqigan, töğri yölni biluvçi va aql bilan qaror qiluvçi fazilat!' },
  { id: 'w-saxovat', name: 'Saxovat', emoji: '🎁', voice: 'Saxovat! Boşqalarga yaxşilik ulaşuvçi, mehrli va oçiqköngil insonning xislati!' },
  { id: 'w-marifat', name: 'Ma\'rifat', emoji: '💡', voice: 'Ma\'rifat! Inson qalbini yorituvçi, ilm va odob nuri!' },
  { id: 'w-hamkorlik', name: 'Hamkorlik', emoji: '🤝', voice: 'Hamkorlik! Qiyin vazifalarni birgalikda, kuçlarni birlaştirib oson hal qiliş san\'ati!' },
  { id: 'w-tabiatshunos', name: 'Tabiatşunos', emoji: '🌿', voice: 'Tabiatşunos! Tirik tabiat, ösimliklar va hayvonot olamini mehr bilan tadqiq qiluvçi olim!' },
  { id: 'w-galaktika', name: 'Galaktika', emoji: '🌌', voice: 'Galaktika! Milliardlab yulduzlar va sayyoralarni özida jamlagan çeksiz koinot tizimi!' },
  { id: 'w-tinchlik', name: 'Tinçlik', emoji: '🕊️', voice: 'Tinçlik! Barça bolalar baxtli kulib, orom va totuvlikda yaşaydigan ezgu holat!' },
  { id: 'w-odob', name: 'Gözal Odob', emoji: '🌸', voice: 'Gözal odob! Kattalarni hurmat qiliş, şirin sözlaşiş va yaxşi amallar egasi böliş!' },
];

const INFINITE_SHAPES_COLORS = [
  { id: 's-parallelogram', name: 'Parallelogramm', emoji: '▱', voice: 'Parallelogramm! Qarama-qarşi tomonlari bir-biriga teng va parallel törtburçak!' },
  { id: 's-pyramid', name: 'Piramida', emoji: '🔺', voice: 'Piramida! Çöqqisi bitta nuqtada birlaşgan mustahkam qadimiy fazoviy şakl!' },
  { id: 's-cone', name: 'Konus', emoji: '🍦', voice: 'Konus! Asosi doira bölib, muzqaymoq idişidek yuqoriga torayib boruvçi şakl!' },
  { id: 'c-emerald', name: 'Zumrad Yaşil', emoji: '❇️', voice: 'Zumrad yaşil! Qimmatbaho javohirdek jilvalanuvçi töq va boy yaşil rang!' },
  { id: 'c-turquoise', name: 'Firuza (Zangori)', emoji: '💠', voice: 'Firuza rang! Musaffo dengiz tölqinlaridek nafis moviy-yaşil rang!' },
  { id: 'c-violet', name: 'Binafşarang', emoji: '🟣', voice: 'Binafşarang! Şoxona va sirli, kök bilan qizilning uyğunlaşgan rangi!' },
];

function generateProceduralSet(setIndex: number): ProgressiveSet {
  const levelNum = setIndex + 1;
  const cards: PictureCard[] = [];

  // 1. Generate 4 progressive 2-digit numbers
  // As level increases, numbers grow:
  // e.g. 21..99, or arithmetic milestone numbers
  const numberPicks = [
    20 + ((setIndex * 3 + 1) % 78),
    20 + ((setIndex * 3 + 4) % 79),
    20 + ((setIndex * 3 + 7) % 79),
    20 + ((setIndex * 3 + 11) % 79),
  ];

  numberPicks.forEach((num) => {
    const word = getUzbekNumberWord(num);
    cards.push({
      id: `num-${num}`,
      name: `${word} (${num})`,
      emoji: '🔢',
      voice: `${word}! Ikki xonali son: ${num}! Bilimdonlar uçun ajoyib qadam!`,
      category: 'numbers',
      colorBg: 'bg-indigo-100/90 text-indigo-900',
      borderColor: 'border-indigo-400',
      cardBgHex: '#6366F1',
      cardShadowHex: '#4338CA',
      textShadowHex: '#312E81',
      detailItems: [
        { name: `${num} Ta`, emoji: '⭐', voice: `${num} ta yorqin yulduz!` },
        { name: 'Son', emoji: '🔢', voice: `Ikki xonali son: ${num}!` },
      ],
    });
  });

  // 2. Pick 4 diverse animals / birds
  const animalOffset = (setIndex * 3) % INFINITE_ANIMALS_BIRDS.length;
  for (let i = 0; i < 4; i++) {
    const item = INFINITE_ANIMALS_BIRDS[(animalOffset + i) % INFINITE_ANIMALS_BIRDS.length];
    cards.push({
      id: `${item.id}-${setIndex}`,
      name: item.name,
      emoji: item.emoji,
      voice: item.voice,
      category: 'animals',
      colorBg: 'bg-emerald-100/90 text-emerald-900',
      borderColor: 'border-emerald-400',
      cardBgHex: '#059669',
      cardShadowHex: '#047857',
      textShadowHex: '#064E3B',
      detailItems: [
        { name: item.name, emoji: item.emoji, voice: `${item.name} bilan tanişdik!` },
        { name: 'Jonivor', emoji: '🐾', voice: 'Gözal tabiat dösti!' },
      ],
    });
  }

  // 3. Pick 2 advanced big words
  const wordOffset = (setIndex * 2) % INFINITE_BIG_WORDS.length;
  for (let i = 0; i < 2; i++) {
    const item = INFINITE_BIG_WORDS[(wordOffset + i) % INFINITE_BIG_WORDS.length];
    cards.push({
      id: `${item.id}-${setIndex}`,
      name: item.name,
      emoji: item.emoji,
      voice: item.voice,
      category: 'animals',
      colorBg: 'bg-amber-100/90 text-amber-900',
      borderColor: 'border-amber-400',
      cardBgHex: '#D97706',
      cardShadowHex: '#B45309',
      textShadowHex: '#78350F',
      detailItems: [
        { name: item.name, emoji: item.emoji, voice: item.name },
        { name: 'Bilim', emoji: '💡', voice: 'Çuqur ma\'noli söz!' },
      ],
    });
  }

  // 4. Pick 2 geometric shapes / colors
  const shapeOffset = (setIndex * 2) % INFINITE_SHAPES_COLORS.length;
  for (let i = 0; i < 2; i++) {
    const item = INFINITE_SHAPES_COLORS[(shapeOffset + i) % INFINITE_SHAPES_COLORS.length];
    cards.push({
      id: `${item.id}-${setIndex}`,
      name: item.name,
      emoji: item.emoji,
      voice: item.voice,
      category: 'shapes',
      colorBg: 'bg-purple-100/90 text-purple-900',
      borderColor: 'border-purple-400',
      cardBgHex: '#7C3AED',
      cardShadowHex: '#6D28D9',
      textShadowHex: '#4C1D95',
      detailItems: [
        { name: item.name, emoji: item.emoji, voice: item.name },
      ],
    });
  }

  return {
    setIndex,
    title: `${levelNum}-töplam: Ilğor Bilimlar Dunyosi`,
    subtitle: `Murakkab 2 xonali sonlar, noyob quşlar, jonivorlar va boy luğat boyligi`,
    badge: `✨ ${levelNum}-bosqiç: Çeksiz Ilm`,
    difficultyLevel: levelNum,
    cards,
  };
}

/**
 * Main function to retrieve ANY set index (0, 1, 2, ... infinity)
 * optionally filtered by topic category.
 */
export function getProgressiveSet(setIndex: number, categoryId: string = 'all'): ProgressiveSet {
  // If 'all', retrieve from curated sets if index < 8, else dynamically generate
  if (categoryId === 'all') {
    if (setIndex < CURATED_SETS.length) {
      return CURATED_SETS[setIndex];
    }
    return generateProceduralSet(setIndex);
  }

  // If specific category is selected, provide continuous infinite progression within that theme!
  const levelNum = setIndex + 1;

  if (categoryId === 'numbers') {
    // Infinite progressive numbers
    // Set 0: 1-10
    // Set 1: 11-20
    // Set 2: 21-30
    // Set 3: 31-40 ...
    const startNum = setIndex === 0 ? 1 : (setIndex * 10) + 1;
    const cards: PictureCard[] = [];
    const count = 10;

    for (let i = 0; i < count; i++) {
      const num = startNum + i;
      const word = getUzbekNumberWord(num);
      cards.push({
        id: `num-${num}`,
        name: `${word} (${num})`,
        emoji: '🔢',
        voice: `${word}! Son: ${num}!`,
        category: 'numbers',
        colorBg: 'bg-indigo-100/90 text-indigo-900',
        borderColor: 'border-indigo-400',
        cardBgHex: '#6366F1',
        cardShadowHex: '#4338CA',
        textShadowHex: '#312E81',
        detailItems: [
          { name: `${num} Ta`, emoji: '⭐', voice: `${num} ta yulduzça!` },
        ],
      });
    }

    return {
      setIndex,
      title: `${levelNum}-töplam: ${startNum} dan ${startNum + count - 1} gaça Sonlar`,
      subtitle: `${startNum} dan ${startNum + count - 1} gaça 2 xonali sonlarni töliq örganiş`,
      badge: `🔢 ${levelNum}-bosqiç: Sonlar`,
      difficultyLevel: levelNum,
      cards,
    };
  }

  // -------------------------------------------------------------------------
  // SHAKLLAR (TRILINGUAL: UZ, RU, EN) - Progressive Sets (Oson -> Qiyinroq -> 3D)
  // -------------------------------------------------------------------------
  if (categoryId === 'shapes') {
    const cards: PictureCard[] = [];
    let title = '';
    let subtitle = '';
    let badge = '';

    if (setIndex === 0) {
      // 1-bosqich: Oson asosiy shakllar (8 ta)
      const easyShapes = ALL_SHAPES_DATA.filter((s) => s.difficulty === 'easy');
      title = `${levelNum}-töplam: Asosiy Şakllar (Doira, Kvadrat, Uçburçak...)`;
      subtitle = 'Doira, törtburçak va yulduzçalarni 3 tilda (UZ, RU, EN) örganing';
      badge = `⭕ ${levelNum}-bosqiç: Oson şakllar`;

      for (const s of easyShapes) {
        cards.push({
          id: s.id,
          name: s.translations.uz.name,
          emoji: s.emoji,
          voice: s.translations.uz.voice,
          category: 'shapes',
          difficulty: s.difficulty,
          colorBg: 'bg-indigo-100/90 text-indigo-900',
          borderColor: 'border-indigo-400',
          cardBgHex: s.colorBgHex,
          cardShadowHex: s.colorShadowHex,
          textShadowHex: s.textOutlineHex,
          translations: s.translations,
          detailItems: s.translations.uz.examples.map((ex) => ({
            name: ex.name,
            emoji: ex.emoji,
            voice: `${ex.name}!`,
          })),
        });
      }
    } else if (setIndex === 1) {
      // 2-bosqich: Qiyinroq ko'pburchaklar (Beshburchak, Oltiburchak, Trapetsiya...)
      const medShapes = ALL_SHAPES_DATA.filter((s) => s.difficulty === 'medium');
      title = `${levelNum}-töplam: Qiyinroq Şakllar (Beşburçak, Oltiburçak...)`;
      subtitle = 'Beşburçak, trapetsiya, sakkizburçak va yarim doiralar';
      badge = `📐 ${levelNum}-bosqiç: Köpburçaklar`;

      for (const s of medShapes) {
        cards.push({
          id: s.id,
          name: s.translations.uz.name,
          emoji: s.emoji,
          voice: s.translations.uz.voice,
          category: 'shapes',
          difficulty: s.difficulty,
          colorBg: 'bg-emerald-100/90 text-emerald-900',
          borderColor: 'border-emerald-400',
          cardBgHex: s.colorBgHex,
          cardShadowHex: s.colorShadowHex,
          textShadowHex: s.textOutlineHex,
          translations: s.translations,
          detailItems: s.translations.uz.examples.map((ex) => ({
            name: ex.name,
            emoji: ex.emoji,
            voice: `${ex.name}!`,
          })),
        });
      }
    } else if (setIndex === 2) {
      // 3-bosqich: Murakkab 3D Geometrik Hajmli Shakllar
      const hardShapes = ALL_SHAPES_DATA.filter((s) => s.difficulty === 'hard');
      title = `${levelNum}-töplam: 3D Geometrik Şakllar (Kub, Piramida, Silindr...)`;
      subtitle = 'Hajmli jismlar: Kub, piramida, konus, silindr va sfera';
      badge = `🧊 ${levelNum}-bosqiç: 3D Şakllar`;

      for (const s of hardShapes) {
        cards.push({
          id: s.id,
          name: s.translations.uz.name,
          emoji: s.emoji,
          voice: s.translations.uz.voice,
          category: 'shapes',
          difficulty: s.difficulty,
          colorBg: 'bg-purple-100/90 text-purple-900',
          borderColor: 'border-purple-400',
          cardBgHex: s.colorBgHex,
          cardShadowHex: s.colorShadowHex,
          textShadowHex: s.textOutlineHex,
          translations: s.translations,
          detailItems: s.translations.uz.examples.map((ex) => ({
            name: ex.name,
            emoji: ex.emoji,
            voice: `${ex.name}!`,
          })),
        });
      }
    } else {
      // 4+ bosqich: Cheksiz aralash va qiyinlashib boruvchi sinov to'plamlari
      title = `${levelNum}-töplam: Geometriya Çempioni`;
      subtitle = 'Barça şakllarni 3 tilda mukammal mustahkamlaş';
      badge = `🏆 ${levelNum}-bosqiç: Barça Şakllar`;

      const offset = (setIndex * 6) % ALL_SHAPES_DATA.length;
      for (let i = 0; i < 8; i++) {
        const s = ALL_SHAPES_DATA[(offset + i) % ALL_SHAPES_DATA.length];
        cards.push({
          id: s.id,
          name: s.translations.uz.name,
          emoji: s.emoji,
          voice: s.translations.uz.voice,
          category: 'shapes',
          difficulty: s.difficulty,
          colorBg: 'bg-amber-100/90 text-amber-900',
          borderColor: 'border-amber-400',
          cardBgHex: s.colorBgHex,
          cardShadowHex: s.colorShadowHex,
          textShadowHex: s.textOutlineHex,
          translations: s.translations,
          detailItems: s.translations.uz.examples.map((ex) => ({
            name: ex.name,
            emoji: ex.emoji,
            voice: `${ex.name}!`,
          })),
        });
      }
    }

    return {
      setIndex,
      title,
      subtitle,
      badge,
      difficultyLevel: levelNum,
      cards,
    };
  }

  // -------------------------------------------------------------------------
  // KATTA SO'ZLAR - Endless & Progressive Words (Oson -> O'rta -> Katta -> Cheksiz)
  // -------------------------------------------------------------------------
  if (categoryId === 'words') {
    const WORD_LEVELS = [
      // Level 1: 3-4 harfli so'zlar
      {
        title: `${levelNum}-töplam: Boşlanğiç Sözlar (3-4 harf)`,
        subtitle: 'Eng sodda va sevimli sözlar: Ona, Ota, Bola, Non...',
        badge: `🌱 ${levelNum}-bosqiç: Oson sözlar`,
        words: [
          { id: 'w-ona', name: 'Ona', emoji: '👩', voice: 'Ona! O-N-A. Bizning eng mehribon onajonimiz!', letters: ['O', 'N', 'A'] },
          { id: 'w-ota', name: 'Ota', emoji: '👨', voice: 'Ota! O-T-A. Toğdek suyangan otajonimiz!', letters: ['O', 'T', 'A'] },
          { id: 'w-bola', name: 'Bola', emoji: '🧒', voice: 'Bola! B-O-L-A. Şodon va baxtli bolajon!', letters: ['B', 'O', 'L', 'A'] },
          { id: 'w-non', name: 'Non', emoji: '🍞', voice: 'Non! N-O-N. Dasturxonimiz körki, tabarruk non!', letters: ['N', 'O', 'N'] },
          { id: 'w-suv', name: 'Suv', emoji: '💧', voice: 'Suv! S-U-V. Hayot manbayi toza musaffo suv!', letters: ['S', 'U', 'V'] },
          { id: 'w-gul', name: 'Gul', emoji: '🌸', voice: 'Gul! G-U-L. Xuşböy ifor taratuvçi gözal gul!', letters: ['G', 'U', 'L'] },
          { id: 'w-koz', name: 'Köz', emoji: '👀', voice: 'Köz! K-Ö-Z. Dunyoni köruvçi ziyrak köz!', letters: ['K', 'Ö', 'Z'] },
          { id: 'w-qol', name: 'Qöl', emoji: '🖐️', voice: 'Qöl! Q-Ö-L. Yozadigan va çizadigan mohir qöllar!', letters: ['Q', 'Ö', 'L'] },
        ],
      },
      // Level 2: 4-6 harfli so'zlar
      {
        title: `${levelNum}-töplam: Örta Sözlar (4-6 harf)`,
        subtitle: 'Maktab, kitob, qalam va tabiat sözlari',
        badge: `📚 ${levelNum}-bosqiç: Maktab sözlari`,
        words: [
          { id: 'w-maktab', name: 'Maktab', emoji: '🏫', voice: 'Maktab! M-A-K-T-A-B. Ilm va bilim maskani maktab!', letters: ['M', 'A', 'K', 'T', 'A', 'B'] },
          { id: 'w-kitob', name: 'Kitob', emoji: '📖', voice: 'Kitob! K-I-T-O-B. Eng sodiq va qadrdon döstimiz!', letters: ['K', 'I', 'T', 'O', 'B'] },
          { id: 'w-qalam', name: 'Qalam', emoji: '✏️', voice: 'Qalam! Q-A-L-A-M. Rang-barang çizadigan sehrli qalam!', letters: ['Q', 'A', 'L', 'A', 'M'] },
          { id: 'w-daftar', name: 'Daftar', emoji: '📒', voice: 'Daftar! D-A-F-T-A-R. Harflar va raqamlar yoziladigan oppoq daftar!', letters: ['D', 'A', 'F', 'T', 'A', 'R'] },
          { id: 'w-quyosh', name: 'Quyoş', emoji: '☀️', voice: 'Quyoş! Q-U-Y-O-Ş. Olis koinotdan nur soçuvçi oltin quyoş!', letters: ['Q', 'U', 'Y', 'O', 'Ş'] },
          { id: 'w-shamol', name: 'Şamol', emoji: '💨', voice: 'Şamol! Ş-A-M-O-L. Daraxt barglarini tebratuvçi şabada!', letters: ['Ş', 'A', 'M', 'O', 'L'] },
          { id: 'w-bahor', name: 'Bahor', emoji: '🌱', voice: 'Bahor! B-A-H-O-R. Gullar oçiladigan xuşnavo fasl!', letters: ['B', 'A', 'H', 'O', 'R'] },
          { id: 'w-daraxt', name: 'Daraxt', emoji: '🌳', voice: 'Daraxt! D-A-R-A-X-T. Katta yaşil şoxlari bor daraxt!', letters: ['D', 'A', 'R', 'A', 'X', 'T'] },
        ],
      },
      // Level 3: 6-8 harfli Katta so'zlar
      {
        title: `${levelNum}-töplam: Katta va Gözal Sözlar`,
        subtitle: 'Kamalak, tabiat, vatanparvarlik va sayohat sözlari',
        badge: `🌈 ${levelNum}-bosqiç: Katta sözlar`,
        words: [
          { id: 'w-kamalak', name: 'Kamalak', emoji: '🌈', voice: 'Kamalak! K-A-M-A-L-A-K. Yomğirdan keyin osmonda paydo böluvçi 7 rangli kamalak!', letters: ['K', 'A', 'M', 'A', 'L', 'A', 'K'] },
          { id: 'w-tabiat', name: 'Tabiat', emoji: '🏞️', voice: 'Tabiat! T-A-B-I-A-T. Toğlar, daryolar va örmonlar olami!', letters: ['T', 'A', 'B', 'I', 'A', 'T'] },
          { id: 'w-oqituvchi', name: 'Öqituvçi', emoji: '👩‍🏫', voice: 'Öqituvçi! Bizga ilm örgatuvçi muallim!', letters: ['Ö', 'Q', 'I', 'T', 'U', 'V', 'Ç', 'I'] },
          { id: 'w-samarqand', name: 'Samarqand', emoji: '🕌', voice: 'Samarqand! Qadimiy va köhna gözal şahrimiz!', letters: ['S', 'A', 'M', 'A', 'R', 'Q', 'A', 'N', 'D'] },
          { id: 'w-navroz', name: 'Navröz', emoji: '🌾', voice: 'Navröz! Bahoriy bayram, sumalaklar fasli!', letters: ['N', 'A', 'V', 'R', 'Ö', 'Z'] },
          { id: 'w-kapalak', name: 'Kapalak', emoji: '🦋', voice: 'Kapalak! Qanotlari rang-barang nafis jonivor!', letters: ['K', 'A', 'P', 'A', 'L', 'A', 'K'] },
          { id: 'w-yulduzlar', name: 'Yulduzlar', emoji: '✨', voice: 'Yulduzlar! Osmonda miltillovçi yorqin nurlar!', letters: ['Y', 'U', 'L', 'D', 'U', 'Z', 'L', 'A', 'R'] },
          { id: 'w-dostlik', name: 'Döstlik', emoji: '🤝', voice: 'Döstlik! Samimiy, ahil va vafodor böliş baxti!', letters: ['D', 'Ö', 'S', 'T', 'L', 'I', 'K'] },
        ],
      },
      // Level 4: 8-12 harfli Katta ilmiy va ma'rifiy so'zlar
      {
        title: `${levelNum}-töplam: Murakkab & Ilmiy Sözlar`,
        subtitle: 'Koinot, texnologiya, matematika va vatanimiz',
        badge: `🚀 ${levelNum}-bosqiç: Ilmiy sözlar`,
        words: [
          { id: 'w-ozbekiston', name: 'Özbekiston', emoji: '🇺🇿', voice: 'Özbekiston! Bizning tinç va obod aziz vatanimiz!', letters: ['Ö', 'Z', 'B', 'E', 'K', 'I', 'S', 'T', 'O', 'N'] },
          { id: 'w-kosmonavt', name: 'Kosmonavt', emoji: '🧑‍🚀', voice: 'Kosmonavt! Raketada koinotga uçuvçi jasur inson!', letters: ['K', 'O', 'S', 'M', 'O', 'N', 'A', 'V', 'T'] },
          { id: 'w-sayyoralar', name: 'Sayyoralar', emoji: '🪐', voice: 'Sayyoralar! Koinotda aylanuvçi yirik osmon jismlari!', letters: ['S', 'A', 'Y', 'Y', 'O', 'R', 'A', 'L', 'A', 'R'] },
          { id: 'w-texnologiya', name: 'Texnologiya', emoji: '💻', voice: 'Texnologiya! Yangi ixtirolar va zamonaviy kompyuterlar!', letters: ['T', 'E', 'X', 'N', 'O', 'L', 'O', 'G', 'I', 'Y', 'A'] },
          { id: 'w-matematika', name: 'Matematika', emoji: '🧮', voice: 'Matematika! Sonlar va hisob-kitoblar fani!', letters: ['M', 'A', 'T', 'E', 'M', 'A', 'T', 'I', 'K', 'A'] },
          { id: 'w-dunyoqarash', name: 'Dunyoqaraş', emoji: '🌍', voice: 'Dunyoqaraş! Tevarak-atrofni keng tuşuniş va anglaş!', letters: ['D', 'U', 'N', 'Y', 'O', 'Q', 'A', 'R', 'A', 'Ş'] },
          { id: 'w-kutubxona', name: 'Kutubxona', emoji: '🏛️', voice: 'Kutubxona! Minglab ajoyib kitoblar jamlangan maskan!', letters: ['K', 'U', 'T', 'U', 'B', 'X', 'O', 'N', 'A'] },
          { id: 'w-orzu-umid', name: 'Orzu-umid', emoji: '💫', voice: 'Orzu-umid! Kelajak sari dadil intiliş!', letters: ['O', 'R', 'Z', 'U'] },
        ],
      },
    ];

    const currentLevel = WORD_LEVELS[Math.min(setIndex, WORD_LEVELS.length - 1)];
    const cards: PictureCard[] = currentLevel.words.map((w, idx) => ({
      id: `${w.id}-p${setIndex}`,
      name: w.name,
      emoji: w.emoji,
      voice: w.voice,
      category: 'words',
      colorBg: 'bg-emerald-100/90 text-emerald-900',
      borderColor: 'border-emerald-400',
      cardBgHex: ['#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B', '#06B6D4', '#6366F1', '#14B8A6'][idx % 8],
      cardShadowHex: ['#059669', '#2563EB', '#7C3AED', '#DB2777', '#D97706', '#0891B2', '#4F46E5', '#0F766E'][idx % 8],
      textShadowHex: '#064E3B',
      detailItems: w.letters.map((l) => ({
        name: l,
        emoji: '🔤',
        voice: `${l} harfi!`,
      })),
    }));

    return {
      setIndex,
      title: currentLevel.title,
      subtitle: currentLevel.subtitle,
      badge: currentLevel.badge,
      difficultyLevel: levelNum,
      cards,
    };
  }

  if (categoryId === 'birds') {
    // Pure birds progression
    const allBirds = [
      { id: 'bird-eagle', name: 'Burgut', emoji: '🦅', voice: 'Burgut! Yuksak çöqqilarda uçuvçi, ötkir nigohli va qudratli quş!' },
      { id: 'bird-peacock', name: 'Tovus', emoji: '🦚', voice: 'Tovus! Yetti rangda jilvalanuvçi gözal quş!' },
      { id: 'bird-owl', name: 'Boyquş', emoji: '🦉', voice: 'Boyquş! Katta közlari bilan keçasi köruvçi aqlli quş!' },
      { id: 'bird-swallow', name: 'Qaldirğoç', emoji: '🐦', voice: 'Qaldirğoç! Bahor faslining xuşxabar elçisi!' },
      { id: 'bird-cuckoo', name: 'Kakku', emoji: '🪶', voice: 'Kakku! Örmonlarda \'kuk-ku\' deb sayraydigan sayroqi quş!' },
      { id: 'bird-stork', name: 'Laylak', emoji: '🪽', voice: 'Laylak! Baland minora va daraxtlarga uya quruvçi oq laylak!' },
      { id: 'bird-flamingo', name: 'Flamingo', emoji: '🦩', voice: 'Flamingo! Puşti rangli patlari bilan nafis quş!' },
      { id: 'bird-parrot', name: 'Tötiquş', emoji: '🦜', voice: 'Tötiquş! Insonlar sözini takrorlovçi aqlli quş!' },
      { id: 'bird-swan', name: 'Oqquş', emoji: '🦢', voice: 'Oqquş! Moviy köllarda suzuvçi oppoq quş!' },
      { id: 'bird-ostrich', name: 'Tuyaquş', emoji: '🪶', voice: 'Tuyaquş! Qanotlari bor, lekin tez yuguruvçi Afrika quşi!' },
      { id: 'bird-penguin', name: 'Pingvin', emoji: '🐧', voice: 'Pingvin! Qutb muzliklarida yaşovçi çaqqon quş!' },
      { id: 'bird-pelican', name: 'Pelikan', emoji: '🦆', voice: 'Pelikan! Tumşuği ostida baliq tutadigan xaltasi bor quş!' },
      { id: 'bird-albatross', name: 'Albatros', emoji: '🦅', voice: 'Albatros! Okeanlar uzra uzoq parvoz qiluvçi quş!' },
      { id: 'bird-hummingbird', name: 'Kolibri', emoji: '🐦', voice: 'Kolibri! Dunyodagi eng mitti va tez uçar quşça!' },
    ];

    const offset = (setIndex * 6) % allBirds.length;
    const cards: PictureCard[] = [];
    for (let i = 0; i < 8; i++) {
      const b = allBirds[(offset + i) % allBirds.length];
      cards.push({
        id: `${b.id}-p${setIndex}`,
        name: b.name,
        emoji: b.emoji,
        voice: b.voice,
        category: 'birds',
        colorBg: 'bg-sky-100/90 text-sky-900',
        borderColor: 'border-sky-400',
        cardBgHex: '#0284C7',
        cardShadowHex: '#0369A1',
        textShadowHex: '#082F49',
        detailItems: [{ name: b.name, emoji: b.emoji, voice: b.name }],
      });
    }

    return {
      setIndex,
      title: `${levelNum}-töplam: Quşlar Saltanati`,
      subtitle: 'Har xil turdagi gözal, sayroqi va yirtqiç quşlar olami',
      badge: `🦅 ${levelNum}-bosqiç: Quşlar`,
      difficultyLevel: levelNum,
      cards,
    };
  }

  // Fallback to default progressive generator
  if (setIndex < CURATED_SETS.length) {
    return CURATED_SETS[setIndex];
  }
  return generateProceduralSet(setIndex);
}
