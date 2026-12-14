// Audio encouragement & voice reinforcement helper for child profiles and achievements
import { speakUzbek, soundFx } from './audio';

// Profile Entry Greetings
const PROFILE_WELCOME_MESSAGES = [
  (name: string) => `Salom, ${name}! Xuş kelibsan! Bugun ajoyib yangi bilimlarni örganamiz, sen albatta uddalaysan!`,
  (name: string) => `Xuş kelibsan, azizim ${name}! Yangi ğalabalarga tayyormisan? Sen juda zukko va aqlli bolajonsan!`,
  (name: string) => `Salom, ${name}! Qani, birgalikda quvnoq sarguzaştni boşlaymiz! Sen eng yaxşisisan!`,
  (name: string) => `Xuş kördik, ${name}! Bugun juda köp yulduzçalar yiğamiz! Olğa, kiçik qahramon!`,
  (name: string) => `Barakalla, ${name}! Seni körib juda quvondik! Bugun ajoyib öyinlar va darslar seni kutmoqda!`,
];

// Gift Achievement Messages
const GIFT_ACHIEVEMENT_MESSAGES = [
  (name: string, giftName?: string) =>
    giftName
      ? `Qoyilmaqom, ${name}! Yangi sovğa — ${giftName}ni qölga kiritding! Sen haqiqiy çempionsan!`
      : `Qoyilmaqom, ${name}! Yangi ajoyib sovğani qölga kiritding! Sen haqiqiy çempionsan!`,
  (name: string) => `Ofarin, ${name}! Yangi sehrli sovğa seniki böldi! Sening harakating tahsinga loyiq!`,
  (name: string) => `Barakalla, ${name}! Yana bir ajoyib yutuq! Sen bilan faxrlanamiz!`,
  (name: string) => `Ğalaba muborak, ${name}! Senga ajoyib yangi sovğa taqdim etildi! Şunday davom et!`,
];

// Certificate / Diploma Achievement Messages
const CERTIFICATE_ACHIEVEMENT_MESSAGES = [
  (name: string) =>
    `Tabriklaymiz, ${name}! Bugungi barça vazifalarni a'lo darajada bajarib, faxriy diplom bilan taqdirlanding! Barakalla, sen haqiqiy ğolabsan!`,
  (name: string) =>
    `Qoyil, ${name}! Barça dars va öyinlarni muvaffaqiyatli tugatib, oliy diplomga sazovor bölding! Biz sen bilan faxrlanamiz!`,
];

// Stars Milestone Messages
const STARS_ACHIEVEMENT_MESSAGES = [
  (name: string, count: number) =>
    `Ofarin, ${name}! Sening oltin yulduzçalaring soni ${count} taga yetdi! Sen haqiqiy yulduz bolajonsan!`,
  (name: string, count: number) =>
    `Barakalla, ${name}! ${count} ta yulduzça töplading! Harakatlaring ajoyib natija bermoqda!`,
];

// Test & Game Victory Messages
const TEST_GAME_ACHIEVEMENT_MESSAGES = [
  (name: string) => `Barakalla, ${name}! Sinovdan a'lo darajada ötding! Sening aqlu zakovatingga tasanno!`,
  (name: string) => `Ofarin, ${name}! Barça savollarga töğri javob berding! Sen juda topqir bolajonsan!`,
  (name: string) => `Ajoyib ğalaba, ${name}! Öyinda ğolib bölding, sen barçasini a'lo uddalaysan!`,
  (name: string) => `Qoyilmaqom, ${name}! Mantiqiy fikrlaşing juda kuçli! Şunday davom et!`,
];

// Random general cheerful encouragement
const GENERAL_ENCOURAGEMENT_MESSAGES = [
  (name: string) => `Sen har doim eng yaxşisisan, ${name}! Har bir urinişing seni yanada kuçli qiladi!`,
  (name: string) => `Barakalla, ${name}! Sen juda mehribon, zukko va qobiliyatli bolajonsan!`,
  (name: string) => `Biz sening muvaffaqiyatlaringga işonamiz, ${name}! Heç qaçon töxtama, olğa!`,
  (name: string) => `Ofarin, ${name}! Sen bilan örganiş juda maroqli va quvnoq!`,
];

function getRandomItem<T>(arr: T[]): T {
  const index = Math.floor(Math.random() * arr.length);
  return arr[index];
}

/**
 * Har bir profilga kirilganda aytiladigan maxsus qutlov va rag'batlantiruvchi ovozli xabar
 */
export async function playProfileWelcomeVoice(rawName?: string): Promise<void> {
  const cleanName = (rawName || 'Bolajon').trim();
  const template = getRandomItem(PROFILE_WELCOME_MESSAGES);
  const text = template(cleanName);

  // Play a soft cheerful greeting chime
  soundFx.playSuccess();
  // Announce the personalized encouragement in Uzbek
  await speakUzbek(text);
}

export type AchievementType =
  | 'gift'
  | 'certificate'
  | 'stars'
  | 'test'
  | 'lesson'
  | 'game'
  | 'quiz'
  | 'general';

/**
 * Bolajon har qanday yutuqqa erishganda (sovg'a, diplom, test g'alabasi, yulduzlar)
 * bolajonning ismini aytib rag'batlantiruvchi ovozli xabar
 */
export async function playAchievementVoice(
  type: AchievementType,
  rawName?: string,
  extraData?: { giftName?: string; starCount?: number }
): Promise<void> {
  const cleanName = (rawName || 'Bolajon').trim();
  let text = '';

  switch (type) {
    case 'gift': {
      const template = getRandomItem(GIFT_ACHIEVEMENT_MESSAGES);
      text = template(cleanName, extraData?.giftName);
      break;
    }
    case 'certificate': {
      const template = getRandomItem(CERTIFICATE_ACHIEVEMENT_MESSAGES);
      text = template(cleanName);
      break;
    }
    case 'stars': {
      const template = getRandomItem(STARS_ACHIEVEMENT_MESSAGES);
      text = template(cleanName, extraData?.starCount || 10);
      break;
    }
    case 'quiz': {
      const quizMessages = [
        (name: string) => `Ofarin, ${name}! Barça topişmoq va savollarni töğri topding! Sen juda zakiy bolajonsan!`,
        (name: string) => `Barakalla, ${name}! Qiziqarli savollarga çaqqonlik bilan javob berding! Sen eng zörisan!`,
      ];
      text = getRandomItem(quizMessages)(cleanName);
      break;
    }
    case 'game': {
      const gameMessages = [
        (name: string) => `Ajoyib ğalaba, ${name}! Öyinni muvaffaqiyatli yakunlading! Sen haqiqiy çempionsan!`,
        (name: string) => `Ofarin, ${name}! Sen juda çaqqon va topqirsan! Yangi marralar sari olğa!`,
      ];
      text = getRandomItem(gameMessages)(cleanName);
      break;
    }
    case 'test':
    case 'lesson': {
      const template = getRandomItem(TEST_GAME_ACHIEVEMENT_MESSAGES);
      text = template(cleanName);
      break;
    }
    default: {
      const template = getRandomItem(GENERAL_ENCOURAGEMENT_MESSAGES);
      text = template(cleanName);
      break;
    }
  }

  // Speak the achievement voice message
  await speakUzbek(text);
}
