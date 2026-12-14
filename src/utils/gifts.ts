export interface GiftItem {
  id: string;
  name: string;
  emoji: string;
  category: 'toys' | 'fruits' | 'trophies' | 'treats' | 'vehicles';
  colorBgHex: string;
  shadowHex: string;
  textShadowHex: string;
  voiceText: string;
  cheerLine: string;
}

export const ALL_GIFTS_CATALOG: GiftItem[] = [
  {
    id: 'gift-trophy',
    name: 'Oltin Kubok',
    emoji: '🏆',
    category: 'trophies',
    colorBgHex: '#FFB82E',
    shadowHex: '#D18A08',
    textShadowHex: '#784A00',
    voiceText: 'Oltin kubok! Siz haqiqiy çempionsiz!',
    cheerLine: 'Ğoliblik kubogi! 🌟',
  },
  {
    id: 'gift-car',
    name: 'Tezkor Maşinaça',
    emoji: '🏎️',
    category: 'vehicles',
    colorBgHex: '#FF5376',
    shadowHex: '#D92348',
    textShadowHex: '#8A0D26',
    voiceText: 'Tezkor maşinaça! Vrum-vrum!',
    cheerLine: 'Vrum-vrum! Juda çaqqon poyga maşinasi! 🏁',
  },
  {
    id: 'gift-airplane',
    name: 'Sehrli Samolyot',
    emoji: '✈️',
    category: 'vehicles',
    colorBgHex: '#38BDF8',
    shadowHex: '#0284C7',
    textShadowHex: '#0369A1',
    voiceText: 'Sehrli samolyot! Vuuuş, osmonga uçamiz!',
    cheerLine: 'Bulutlar ustida baland parvoz! ✈️',
  },
  {
    id: 'gift-teddy',
    name: 'Yumşoq Ayiqça',
    emoji: '🧸',
    category: 'toys',
    colorBgHex: '#FFA35C',
    shadowHex: '#D97023',
    textShadowHex: '#7A3606',
    voiceText: 'Yumşoq ayiqça! Şirin döstingiz!',
    cheerLine: 'Yumşoq va mehribon ayiqça! 💖',
  },
  {
    id: 'gift-rocket',
    name: 'Sehrli Roketa',
    emoji: '🚀',
    category: 'vehicles',
    colorBgHex: '#388DFF',
    shadowHex: '#1764D1',
    textShadowHex: '#0D3D8A',
    voiceText: 'Sehrli roketa! Yulduzlar sari uçamiz!',
    cheerLine: 'Fazo sari parvoz! 🌌',
  },
  {
    id: 'gift-gem',
    name: 'Yaltiroq Olmos',
    emoji: '💎',
    category: 'trophies',
    colorBgHex: '#42DDF2',
    shadowHex: '#16B4CA',
    textShadowHex: '#096976',
    voiceText: 'Yaltiroq qimmatbaho olmos!',
    cheerLine: 'Közni qamaştiruvçi billur olmos! ✨',
  },
  {
    id: 'gift-crown',
    name: 'Şahzoda Toji',
    emoji: '👑',
    category: 'trophies',
    colorBgHex: '#FFCA28',
    shadowHex: '#D19C08',
    textShadowHex: '#7A5B00',
    voiceText: 'Oltin toj! Bilimlar şohi!',
    cheerLine: 'Şohona oltin toj! 👑',
  },
  {
    id: 'gift-robot',
    name: 'Quvnoq Robot',
    emoji: '🤖',
    category: 'toys',
    colorBgHex: '#64E2AF',
    shadowHex: '#2EB37E',
    textShadowHex: '#106342',
    voiceText: 'Aqlli robot! Bip-bop, salom bolajon!',
    cheerLine: 'Bip-bop! Aqlli döstingiz! ⚡',
  },
  {
    id: 'gift-balloon',
    name: 'Kamalak Şarlari',
    emoji: '🎈',
    category: 'toys',
    colorBgHex: '#FF6EA7',
    shadowHex: '#D63B78',
    textShadowHex: '#7A133E',
    voiceText: 'Rang-barang bayram şarlari!',
    cheerLine: 'Şodlik va bayram kayfiyati! 🌈',
  },
  {
    id: 'gift-ufo',
    name: 'Uçuvçi Likopça',
    emoji: '🛸',
    category: 'vehicles',
    colorBgHex: '#9784FF',
    shadowHex: '#6650D9',
    textShadowHex: '#3A2891',
    voiceText: 'Uçuvçi likopça! Fazo möjizasi!',
    cheerLine: 'Koinotdan kelgan sirli kema! 🛸',
  },
  {
    id: 'gift-icecream',
    name: 'Şirin Muzqaymoq',
    emoji: '🍦',
    category: 'treats',
    colorBgHex: '#FF99C8',
    shadowHex: '#D9659A',
    textShadowHex: '#7A2251',
    voiceText: 'Mazzali qulupnayli muzqaymoq!',
    cheerLine: 'Muzdek va şirin lazzat! 🍦',
  },
  {
    id: 'gift-medal',
    name: 'Oltin Medal',
    emoji: '🏅',
    category: 'trophies',
    colorBgHex: '#FFBE26',
    shadowHex: '#D49206',
    textShadowHex: '#784E00',
    voiceText: 'A\'loçi bolajon uçun oltin medal!',
    cheerLine: 'Birinçi örin medali! 🥇',
  },
  {
    id: 'gift-dino',
    name: 'Kiçik Dinozavr',
    emoji: '🦖',
    category: 'toys',
    colorBgHex: '#54D66E',
    shadowHex: '#24A640',
    textShadowHex: '#0F5E22',
    voiceText: 'Kiçik yaşil dinozavr!',
    cheerLine: 'Quvnoq mitti Dino! 🦕',
  },
  {
    id: 'gift-candy',
    name: 'Sehrli Konfet',
    emoji: '🍬',
    category: 'treats',
    colorBgHex: '#FF6699',
    shadowHex: '#D13B71',
    textShadowHex: '#7A1239',
    voiceText: 'Şirin kamalak konfet!',
    cheerLine: 'Şirin va quvnoq konfetça! 🍭',
  },
  {
    id: 'gift-ball',
    name: 'Futbol Töpi',
    emoji: '⚽',
    category: 'toys',
    colorBgHex: '#38D4A8',
    shadowHex: '#14A37C',
    textShadowHex: '#075D45',
    voiceText: 'Oltin futbol töpi! Gol!',
    cheerLine: 'Goool! Zör zarba! ⚽',
  },
  {
    id: 'gift-magic-wand',
    name: 'Sehrli Tayoqça',
    emoji: '🪄',
    category: 'toys',
    colorBgHex: '#B57CFF',
    shadowHex: '#8042D4',
    textShadowHex: '#4C1B8A',
    voiceText: 'Sehrli tayoqça! Möjizalar yaratamiz!',
    cheerLine: 'Abrakadabra! Möjizaviy tayoqça! ✨',
  },
  {
    id: 'gift-cake',
    name: 'Bayram Torti',
    emoji: '🎂',
    category: 'treats',
    colorBgHex: '#FFA8B8',
    shadowHex: '#D66D80',
    textShadowHex: '#7A2434',
    voiceText: 'Mazzali mevali bayram torti!',
    cheerLine: 'Şirin şirin bayram torti! 🍰',
  },
  // --- MEVALAR (Fruits) ---
  {
    id: 'gift-apple',
    name: 'Qizil Olma',
    emoji: '🍎',
    category: 'fruits',
    colorBgHex: '#FF4D6D',
    shadowHex: '#C9184A',
    textShadowHex: '#800F2F',
    voiceText: 'Mazzali qizil olma! Vitaminlarga boy meva!',
    cheerLine: 'Şirin va qarsildoq olma! 🍎',
  },
  {
    id: 'gift-banana',
    name: 'Sariq Banan',
    emoji: '🍌',
    category: 'fruits',
    colorBgHex: '#FFB703',
    shadowHex: '#FB8500',
    textShadowHex: '#9A4C00',
    voiceText: 'Sariq şirin banan! Quvvat beruvçi mazzali meva!',
    cheerLine: 'Totli va xuşböy banan! 🍌',
  },
  {
    id: 'gift-watermelon',
    name: 'Şirin Tarvuz',
    emoji: '🍉',
    category: 'fruits',
    colorBgHex: '#2EC4B6',
    shadowHex: '#0E9587',
    textShadowHex: '#065F56',
    voiceText: 'Muzdek va suvli qizil tarvuz!',
    cheerLine: 'Yozgi mazzali va totli tarvuz! 🍉',
  },
  {
    id: 'gift-strawberry',
    name: 'Qizil Qulupnay',
    emoji: '🍓',
    category: 'fruits',
    colorBgHex: '#FF5E7E',
    shadowHex: '#D81159',
    textShadowHex: '#8F0B3A',
    voiceText: 'Xuşböy qizil qulupnay! Bolalarning sevimli mevasi!',
    cheerLine: 'Mazzali qulupnayça! 🍓',
  },
  {
    id: 'gift-grape',
    name: 'Şirin Uzum',
    emoji: '🍇',
    category: 'fruits',
    colorBgHex: '#8338EC',
    shadowHex: '#5A189A',
    textShadowHex: '#3C096C',
    voiceText: 'Şingil şirin uzum! Bolajonlar uçun juda foydali!',
    cheerLine: 'Quyoş nuriga töla totli uzum! 🍇',
  },
  {
    id: 'gift-orange',
    name: 'Quyoşli Apelsin',
    emoji: '🍊',
    category: 'fruits',
    colorBgHex: '#FB8500',
    shadowHex: '#D95D00',
    textShadowHex: '#7A3400',
    voiceText: 'Sersuv va foydali quyoşli apelsin!',
    cheerLine: 'Vitamin C ga töla apelsin! 🍊',
  },
  {
    id: 'gift-pineapple',
    name: 'Tropik Ananas',
    emoji: '🍍',
    category: 'fruits',
    colorBgHex: '#FFB703',
    shadowHex: '#CC8A00',
    textShadowHex: '#7A5200',
    voiceText: 'Tropik sehrli ananas! Ajoyib meva!',
    cheerLine: 'Qiziqarli ekzotik ananas! 🍍',
  },
  {
    id: 'gift-train',
    name: 'Çug-çug Poyezd',
    emoji: '🚂',
    category: 'vehicles',
    colorBgHex: '#06D6A0',
    shadowHex: '#05A379',
    textShadowHex: '#036349',
    voiceText: 'Çug-çug poyezd! Quvnoq sayohat!',
    cheerLine: 'Poyezd jönamoqda! Çöq-çöq! 🚂',
  },
  {
    id: 'gift-helicopter',
    name: 'Mitti Vertolyot',
    emoji: '🚁',
    category: 'vehicles',
    colorBgHex: '#FFB703',
    shadowHex: '#D49206',
    textShadowHex: '#7A5300',
    voiceText: 'Qanotlarini aylantiruvçi vertolyotça!',
    cheerLine: 'Osmon böylab uçamiz! 🚁',
  },
  {
    id: 'gift-lollipop',
    name: 'Rangli Lolipop',
    emoji: '🍭',
    category: 'treats',
    colorBgHex: '#F72585',
    shadowHex: '#B5179E',
    textShadowHex: '#7209B7',
    voiceText: 'Kamalakdek rangli lolipop konfeti!',
    cheerLine: 'Totli lolipop! 🍭',
  },
  {
    id: 'gift-kite',
    name: 'Uçar Varrak',
    emoji: '🪁',
    category: 'toys',
    colorBgHex: '#48CAE4',
    shadowHex: '#0096C7',
    textShadowHex: '#023E8A',
    voiceText: 'Osmonda uçuvçi rangli varrak!',
    cheerLine: 'Baland-baland uçsin! 🪁',
  },
];

const GIFTS_STORAGE_KEY = 'nafas_qadam_gifts_collection_v2';

export interface UnlockedGiftRecord {
  giftId: string;
  count: number;
  unlockedAt: string;
}

export function getUnlockedGifts(): UnlockedGiftRecord[] {
  try {
    const raw = localStorage.getItem(GIFTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    return [];
  } catch {
    return [];
  }
}

export function saveUnlockedGifts(records: UnlockedGiftRecord[]) {
  try {
    localStorage.setItem(GIFTS_STORAGE_KEY, JSON.stringify(records));
  } catch {
    // LocalStorage fallback
  }
}

export function getTotalGiftsCount(): number {
  const records = getUnlockedGifts();
  return records.reduce((sum, r) => sum + r.count, 0);
}

export interface AwardResult {
  gift: GiftItem;
  isFirstTime: boolean;
  totalGiftsCount: number;
  currentGiftCount: number;
}

const LAST_GIFT_STORAGE_KEY = 'nafas_qadam_last_awarded_gift_id';

/**
 * Award a gift to the kid!
 * Cycles through the catalog ensuring gifts are diverse and never repeat consecutively.
 */
export function awardKidGift(preferredGiftId?: string): AwardResult {
  const records = getUnlockedGifts();
  let gift: GiftItem | undefined;

  if (preferredGiftId) {
    gift = ALL_GIFTS_CATALOG.find((g) => g.id === preferredGiftId);
  }

  if (!gift) {
    let lastId: string | null = null;
    try {
      lastId = localStorage.getItem(LAST_GIFT_STORAGE_KEY);
    } catch {
      // LocalStorage fallback
    }

    const unlockedIds = new Set(records.map((r) => r.giftId));
    // Prioritize locked gifts that are not the same as last one
    let candidates = ALL_GIFTS_CATALOG.filter((g) => !unlockedIds.has(g.id) && g.id !== lastId);

    if (candidates.length === 0) {
      // If no fresh locked gifts, pick any gift different from the last one
      candidates = ALL_GIFTS_CATALOG.filter((g) => g.id !== lastId);
    }

    if (candidates.length === 0) {
      candidates = ALL_GIFTS_CATALOG;
    }

    gift = candidates[Math.floor(Math.random() * candidates.length)];
  }

  try {
    localStorage.setItem(LAST_GIFT_STORAGE_KEY, gift.id);
  } catch {
    // Ignore
  }

  const existingIdx = records.findIndex((r) => r.giftId === gift!.id);
  let isFirstTime = false;
  let currentGiftCount = 1;

  if (existingIdx >= 0) {
    records[existingIdx].count += 1;
    currentGiftCount = records[existingIdx].count;
  } else {
    isFirstTime = true;
    records.push({
      giftId: gift.id,
      count: 1,
      unlockedAt: new Date().toISOString(),
    });
  }

  saveUnlockedGifts(records);

  const totalGiftsCount = records.reduce((sum, r) => sum + r.count, 0);

  return {
    gift,
    isFirstTime,
    totalGiftsCount,
    currentGiftCount,
  };
}
