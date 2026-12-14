// Uzbek & multilingual speech phonetics and text normalizer
// Ensures pure, clear pronunciation across every app module without foreign accent drift,
// hyphen/symbol glitches, markdown noise, or uppercase letter-by-letter spelling.

export const UZBEK_ALPHABET_LETTERS = new Set([
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'Ğ', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'O', 'Ö', 'P', 'Q', 'R', 'S', 'Ş', 'Ç', 'T', 'U', 'V', 'X', 'Y', 'Z',
  "O'", "G'", 'SH', 'CH', 'NG',
]);

// Canonical spoken Uzbek letter names (Alifbe) so TTS never pronounces bare stopped consonants
// or English letter names (e.g. "B" -> "Be", "D" -> "De", "X" -> "Xa", "Ş" -> "Sha").
const UZBEK_SPOKEN_LETTER_NAMES: Record<string, string> = {
  A: 'A',
  B: 'Be',
  C: 'Se',
  D: 'De',
  E: 'E',
  F: 'Ef',
  G: 'Ge',
  Ğ: "G'a",
  H: 'Ha',
  I: 'I',
  J: 'Je',
  K: 'Ka',
  L: 'El',
  M: 'Em',
  N: 'En',
  O: 'O',
  Ö: "O'",
  P: 'Pe',
  Q: 'Qu',
  R: 'Er',
  S: 'Es',
  Ş: 'Sha',
  Ç: 'Cha',
  T: 'Te',
  U: 'U',
  V: 'Ve',
  W: 'Ve',
  X: 'Xa',
  Y: 'Ye',
  Z: 'Ze',
  "O'": "O'",
  "G'": "G'a",
  SH: 'Sha',
  CH: 'Cha',
  NG: 'En-ge',
};

export function numberToUzbekWords(num: number): string {
  if (num === 0) return 'nol';
  if (num < 0) return 'manfiy ' + numberToUzbekWords(Math.abs(num));

  const ones = ['', 'bir', 'ikki', 'uch', "to'rt", 'besh', 'olti', 'yetti', 'sakkiz', "to'qqiz"];
  const tens = ['', "o'n", 'yigirma', "o'ttiz", 'qirq', 'ellik', 'oltmish', 'yetmish', 'sakson', "to'qson"];

  let result = '';

  if (num >= 1000) {
    const thousands = Math.floor(num / 1000);
    result += (thousands === 1 ? 'ming' : numberToUzbekWords(thousands) + ' ming') + ' ';
    num %= 1000;
  }

  if (num >= 100) {
    const hundreds = Math.floor(num / 100);
    result += (hundreds === 1 ? 'yuz' : ones[hundreds] + ' yuz') + ' ';
    num %= 100;
  }

  if (num >= 10) {
    const t = Math.floor(num / 10);
    result += tens[t] + ' ';
    num %= 10;
  }

  if (num > 0) {
    result += ones[num] + ' ';
  }

  return result.trim();
}

export function numberToUzbekOrdinal(num: number): string {
  const base = numberToUzbekWords(num);
  if (!base) return String(num);
  // Words ending with vowel take -nchi, words ending with consonant take -inchi
  const lastChar = base.slice(-1).toLowerCase();
  const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
  return vowels.has(lastChar) ? `${base}nchi` : `${base}inchi`;
}

/**
 * Converts Uzbek Latin text into standard Cyrillic phonemes for fallback synthesis.
 */
function normalizeNewUzbekToSpeechPhonetic(input: string): string {
  return input
    .replace(/Ö/g, "O'")
    .replace(/ö/g, "o'")
    .replace(/Ğ/g, "G'")
    .replace(/ğ/g, "g'")
    .replace(/Ş(?![a-zа-яöüğşç])/g, 'SH')
    .replace(/Ş/g, 'Sh')
    .replace(/ş/g, 'sh')
    .replace(/Ç(?![a-zа-яöüğşç])/g, 'CH')
    .replace(/Ç/g, 'Ch')
    .replace(/ç/g, 'ch');
}

export function uzbekLatinToCyrillic(latinText: string): string {
  if (!latinText) return '';

  let s = latinText;
  s = normalizeNewUzbekToSpeechPhonetic(s.replace(/[ʻʼ‘’`]/g, "'"));

  // Initial or post-vowel Uzbek "e" sounds like Russian "э" (not "ye" as in "echki" -> "yechki")
  s = s.replace(/(^|[\s,.;:!?("']|[aeiou])e/g, '$1э');
  s = s.replace(/(^|[\s,.;:!?("'])E/g, '$1Э');

  s = s.replace(/o[']/gi, (m) => (m[0] === 'O' ? 'О' : 'о'));
  s = s.replace(/g[']/gi, (m) => (m[0] === 'G' ? 'Г' : 'г'));
  s = s.replace(/sh/gi, (m) => (m[0] === 'S' ? 'Ш' : 'ш'));
  s = s.replace(/ch/gi, (m) => (m[0] === 'C' ? 'Ч' : 'ч'));
  s = s.replace(/yo/gi, (m) => (m[0] === 'Y' ? 'Ё' : 'ё'));
  s = s.replace(/yu/gi, (m) => (m[0] === 'Y' ? 'Ю' : 'ю'));
  s = s.replace(/ya/gi, (m) => (m[0] === 'Y' ? 'Я' : 'я'));
  s = s.replace(/ye/gi, (m) => (m[0] === 'Y' ? 'Е' : 'е'));

  const charMap: Record<string, string> = {
    a: 'а', b: 'б', d: 'д', e: 'е', f: 'ф', g: 'г', h: 'х',
    i: 'и', j: 'ж', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о',
    p: 'п', q: 'к', r: 'р', s: 'с', t: 'т', u: 'у', v: 'в',
    x: 'х', y: 'й', z: 'з',
    A: 'А', B: 'Б', D: 'Д', E: 'Е', F: 'Ф', G: 'Г', H: 'Х',
    I: 'И', J: 'Ж', K: 'К', L: 'Л', M: 'М', N: 'Н', O: 'О',
    P: 'П', Q: 'К', R: 'Р', S: 'С', T: 'Т', U: 'У', V: 'В',
    X: 'Х', Y: 'Й', Z: 'З',
  };

  return s.split('').map((c) => charMap[c] || c).join('');
}

/**
 * Converts Uzbek Latin text into phonetic Turkish equivalents for Turkish fallback engines.
 */
export function uzbekLatinToTurkic(latinText: string): string {
  if (!latinText) return '';
  let s = normalizeNewUzbekToSpeechPhonetic(
    latinText
      .replace(/[ʻʼ‘’`]/g, "'")
      .replace(/[«»“”„]/g, ' ')
  );
  s = s.replace(/o[']/gi, (m) => (m[0] === 'O' ? 'O' : 'o'));
  s = s.replace(/g[']/gi, (m) => (m[0] === 'G' ? 'Ğ' : 'ğ'));
  s = s.replace(/sh/gi, (m) => (m[0] === 'S' ? 'Ş' : 'ş'));
  s = s.replace(/ch/gi, (m) => (m[0] === 'C' ? 'Ç' : 'ç'));
  s = s.replace(/q/gi, (m) => (m[0] === 'Q' ? 'K' : 'k'));
  s = s.replace(/x/gi, (m) => (m[0] === 'X' ? 'H' : 'h'));
  return s.replace(/\s+/g, ' ').trim();
}

/**
 * Formats an individual syllable cleanly for speech so it is NEVER spelled out letter-by-letter.
 * E.g., "BO" -> "Bo bo'g'ini. Bo!"
 */
export function formatSyllableForSpeech(syl: string, lang: 'uz' | 'ru' | 'en' = 'uz'): string {
  if (!syl) return '';
  const clean = syl.trim();
  const title = clean.charAt(0).toUpperCase() + clean.slice(1).toLowerCase();

  if (lang === 'ru') {
    return `Слог ${title}. ${title}!`;
  }
  if (lang === 'en') {
    return `Syllable ${title}. ${title}!`;
  }
  return `${title} bo'g'ini. ${title}!`;
}

/**
 * Formats a whole word broken down by syllables for speech.
 * E.g., ['BO', 'LA'], 'Bola' -> "Bo, la. Bola so'zi!"
 */
export function formatWordSyllablesForSpeech(
  syllables: string[],
  word: string,
  lang: 'uz' | 'ru' | 'en' = 'uz'
): string {
  const titles = syllables.map(
    (s) => s.trim().charAt(0).toUpperCase() + s.trim().slice(1).toLowerCase()
  );
  const cleanWord = word.trim().charAt(0).toUpperCase() + word.trim().slice(1).toLowerCase();

  if (lang === 'ru') {
    return `${titles.join(', ')}. Слово ${cleanWord}!`;
  }
  if (lang === 'en') {
    return `${titles.join(', ')}. Word ${cleanWord}!`;
  }
  return `${titles.join(', ')}. ${cleanWord} so'zi!`;
}

/**
 * Strips markdown tokens, decorative emojis, variation selectors, and excess symbols
 * so the neural TTS reads cleanly without stuttering or pronouncing punctuation marks.
 */
function stripMarkdownAndSymbols(input: string): string {
  let text = input;

  text = text.replace(/```[\s\S]*?```/g, ' ');
  text = text.replace(/`([^`]*)`/g, '$1');
  text = text.replace(/\*\*([^*]+)\*\*/g, '$1');
  text = text.replace(/\*([^*]+)\*/g, '$1');
  text = text.replace(/__([^_]+)__/g, '$1');
  text = text.replace(/^\s{0,3}#{1,6}\s+/gm, '');
  text = text.replace(/^\s*[-*•]\s+/gm, '');

  text = text.replace(/[\u200D\uFE0E\uFE0F]/g, '');
  text = text.replace(/[\u{1F000}-\u{1FAFF}]/gu, ' ');
  text = text.replace(/[\u{2600}-\u{27BF}]/gu, ' ');
  text = text.replace(/[\u{2300}-\u{23FF}]/gu, ' ');

  text = text.replace(/[«»“”„]/g, ' ');
  text = text.replace(/\s*[—–]\s*/g, ', ');

  return text;
}

/**
 * Transforms raw Uzbek text into clean, uniform, fluent spoken text:
 * - Preserves hyphenated Uzbek words ("rang-barang", "to'ppa-to'g'ri", "ota-ona")
 * - Expands math operators ONLY in math equations ("2 + 3 = 5", "5 - 2")
 * - Formats spelled letters ("M-A-K-T-A-B") with smooth pauses
 * - Converts ordinals ("1-bosqich", "6-daraja") into spoken Uzbek ordinals
 * - Normalizes ALL CAPS words so TTS never spells whole words letter-by-letter
 */
export function prepareUzbekSpeechText(rawText: string): string {
  if (!rawText || !rawText.trim()) return '';

  let text = rawText.trim();

  // Normalize all apostrophe variants to standard ' and map 2026 letters (Ö, Ğ, Ş, Ç) to TTS-native Uzbek phonetics
  text = text.replace(/[ʻʼ‘’`]/g, "'");
  text = normalizeNewUzbekToSpeechPhonetic(text);

  // Translate reward emojis into meaningful spoken Uzbek before stripping remaining emojis
  text = text.replace(/⭐\s*\+(\d+)/g, " qo'shimcha $1 ta yulduzcha ");
  text = text.replace(/⭐/g, ' yulduzcha ');
  text = text.replace(/🎁/g, " sovg'a ");
  text = text.replace(/🏆/g, ' kubok ');
  text = text.replace(/🧸/g, " o'yinchoq ");

  text = stripMarkdownAndSymbols(text);

  // Strip trailing punctuation for isolated letter/number checks (e.g., "A!", "O'!", "5!")
  const bareToken = text.replace(/[!?.]+$/g, '').trim();

  // Isolated pure number (e.g. "1", "15", "99")
  if (/^\d+$/.test(bareToken)) {
    const num = parseInt(bareToken, 10);
    const words = numberToUzbekWords(num);
    if (words) {
      return `${words} soni`;
    }
  }

  // Isolated alphabet letter (e.g. "A", "B", "O'", "G'", "Sh", "Ch", "Ng")
  const upperTrimmed = bareToken.toUpperCase();
  if (
    UZBEK_ALPHABET_LETTERS.has(upperTrimmed) &&
    !bareToken.includes(' ') &&
    !bareToken.toLowerCase().includes('harf')
  ) {
    const spokenLetter =
      UZBEK_SPOKEN_LETTER_NAMES[upperTrimmed] ||
      upperTrimmed.charAt(0).toUpperCase() + upperTrimmed.slice(1).toLowerCase();
    return `${spokenLetter} harfi`;
  }

  // Ordinal numbers (e.g. "1-kun", "6-bosqich", "10-daraja") -> "oltinchi bosqich"
  text = text.replace(
    /\b(\d+)-(dona|kun|sinf|daraja|bosqich|qator|rasm|sahifa)\b/gi,
    (_m, numStr, unit) => `${numberToUzbekOrdinal(parseInt(numStr, 10))} ${unit.toLowerCase()}`
  );

  // Spelled-out letter sequences with hyphens (e.g. "M-A-K-T-A-B" -> "Em, A, Ka, Te, A, Be")
  text = text.replace(
    /(?<![A-Za-z'])([A-Za-z']{1,2}(?:-[A-Za-z']{1,2}){2,})(?![A-Za-z'])/g,
    (match) =>
      match
        .split('-')
        .map((part) => UZBEK_SPOKEN_LETTER_NAMES[part.toUpperCase()] || part)
        .join(', ')
  );

  // Math equations (spaced operators) vs tight numeric ranges like "3-4 harf"
  text = text.replace(/(\d+)\s*\+\s*(\d+)/g, "$1 qo'shuv $2");
  text = text.replace(/(\d+)\s+-\s+(\d+)/g, '$1 ayruv $2');
  text = text.replace(/(\d+)\s*[x×]\s*(\d+)/gi, '$1 marta $2');
  text = text.replace(/\b(\d+)-(\d+)\b/g, '$1, $2');
  text = text.replace(/(\d+)\s*=\s*(\d+)/g, '$1 teng $2');
  text = text.replace(/(\d+)\s*=\s*\?/g, '$1 teng necha?');
  text = text.replace(/(\d+)\s*=/g, '$1 teng');

  // Unit abbreviations expansion
  text = text.replace(/\b(\d+)\s*sm\b/gi, '$1 santimetr');
  text = text.replace(/\b(\d+)\s*kg\b/gi, '$1 kilogramm');
  text = text.replace(/\b(\d+)\s*m\b/gi, '$1 metr');
  text = text.replace(/\b(\d+)\s*min\b/gi, '$1 daqiqa');
  text = text.replace(/\b(\d+)\s*sek\b/gi, '$1 soniya');

  // Common acronyms in Uzbek context
  text = text.replace(/\bOK\b/gi, 'yaxshi');

  // Normalize isolated "<LETTER> harfi" to canonical Uzbek spoken letter names
  // ("B harfi" -> "Be harfi", "D harfi" -> "De harfi", "SH harfi" -> "Sha harfi", "G' harfi" -> "G'a harfi")
  text = text.replace(
    /(^|[\s,.;:!?("'])(O'|G'|SH|CH|NG|Sh|Ch|Ng|o'|g'|sh|ch|ng|[A-Za-z])(?=\s+harfi\b)/g,
    (_m, prefix: string, letter: string) => {
      const spoken = UZBEK_SPOKEN_LETTER_NAMES[letter.toUpperCase()];
      return `${prefix}${spoken || letter}`;
    }
  );

  // Normalize digraph/word ALL CAPS tokens ("BOLALAR" -> "Bolalar")
  text = text.replace(/(?<![A-Za-z'])[A-ZА-Я][A-ZА-Я']{1,}(?![A-Za-z'])/g, (match) => {
    const clean = match.replace(/^'+|'+$/g, '');
    if (clean.length < 2) return match;
    return match.charAt(0).toUpperCase() + match.slice(1).toLowerCase();
  });

  // Punctuation and natural breath cadence (preserve word hyphens between letters)
  text = text.replace(/\s*,\s*/g, ', ');
  text = text.replace(/\s*\.\s*/g, '. ');
  text = text.replace(/\s*!\s*/g, '! ');
  text = text.replace(/\s*\?\s*/g, '? ');
  text = text.replace(/\s*;\s*/g, ', ');
  text = text.replace(/\s*:\s*/g, ', ');
  text = text.replace(/\s+-\s+/g, ', ');

  text = text.replace(/([,.!?])\s*([,.!?])+/g, '$1 ');
  text = text.replace(/\s+/g, ' ').trim();

  return text;
}

/**
 * Normalizes speech text uniformly for Uzbek, Russian, or English.
 */
export function prepareSpeechText(rawText: string, lang: 'uz' | 'ru' | 'en' = 'uz'): string {
  if (!rawText || !rawText.trim()) return '';

  if (lang === 'uz') {
    return prepareUzbekSpeechText(rawText);
  }

  let text = rawText.trim().replace(/[ʻʼ‘’`]/g, "'");
  text = stripMarkdownAndSymbols(text);
  text = text.replace(/\s*,\s*/g, ', ');
  text = text.replace(/\s*\.\s*/g, '. ');
  text = text.replace(/\s*!\s*/g, '! ');
  text = text.replace(/\s*\?\s*/g, '? ');
  text = text.replace(/\s*;\s*/g, ', ');
  text = text.replace(/\s*:\s*/g, ', ');
  text = text.replace(/\s+-\s+/g, ', ');
  text = text.replace(/([,.!?])\s*([,.!?])+/g, '$1 ');
  text = text.replace(/\s+/g, ' ').trim();

  return text;
}
