import { AppLanguage } from './alphabetNumbersData';
import { BAYROQ_TOTAL_STEPS, GERB_TOTAL_STEPS, PatrioticArtworkType } from '../components/writing/PatrioticArtworkSvg';

export interface RaceMathQuestion {
  id: string;
  stepIndex: number;
  artwork: PatrioticArtworkType;
  tier: 1 | 2 | 3 | 4;
  num1: number;
  num2: number;
  operation: '+' | '-';
  result: number;
  options: number[];
}

export const TOTAL_RACE_QUESTIONS = GERB_TOTAL_STEPS + BAYROQ_TOTAL_STEPS; // 8 Gerb + 6 Bayroq = 14

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function buildOptions(answer: number): number[] {
  const set = new Set<number>([answer]);
  const offsets = [-3, -2, -1, 1, 2, 3, 4];
  let safety = 0;

  while (set.size < 3 && safety < 40) {
    safety++;
    const delta = offsets[Math.floor(Math.random() * offsets.length)];
    const candidate = answer + delta;
    if (candidate >= 0 && candidate !== answer) {
      set.add(candidate);
    }
  }

  // Fallback if needed
  let extra = answer + 1;
  while (set.size < 3) {
    set.add(extra++);
  }

  // Fisher-Yates shuffle
  const arr = Array.from(set);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createQuestionForStep(
  stepIndex: number,
  artwork: PatrioticArtworkType,
  filterOp: '+' | '-' | 'all',
  playerKey: string
): RaceMathQuestion {
  const op: '+' | '-' =
    filterOp === 'all' ? (stepIndex % 2 === 0 ? '+' : '-') : filterOp;

  let tier: 1 | 2 | 3 | 4 = 1;
  let num1 = 1;
  let num2 = 1;

  if (stepIndex < 3) {
    // Stage 1: Easy (1..5)
    tier = 1;
    if (op === '+') {
      num1 = randInt(1, 3);
      num2 = randInt(1, 5 - num1);
    } else {
      num1 = randInt(2, 5);
      num2 = randInt(1, num1 - 1);
    }
  } else if (stepIndex < 6) {
    // Stage 2: Medium (up to 10)
    tier = 2;
    if (op === '+') {
      num1 = randInt(3, 6);
      num2 = randInt(2, 10 - num1);
    } else {
      num1 = randInt(6, 10);
      num2 = randInt(2, num1 - 2);
    }
  } else if (stepIndex < 10) {
    // Stage 3: Challenging (10..15)
    tier = 3;
    if (op === '+') {
      num1 = randInt(5, 9);
      num2 = randInt(4, 7);
    } else {
      num1 = randInt(11, 15);
      num2 = randInt(4, 8);
    }
  } else {
    // Stage 4: Master (Bayroq finale: up to 24)
    tier = 4;
    if (op === '+') {
      num1 = randInt(8, 15);
      num2 = randInt(5, 9);
    } else {
      num1 = randInt(15, 22);
      num2 = randInt(6, 11);
    }
  }

  const result = op === '+' ? num1 + num2 : num1 - num2;

  return {
    id: `${playerKey}_q_${stepIndex}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    stepIndex,
    artwork,
    tier,
    num1,
    num2,
    operation: op,
    result,
    options: buildOptions(result),
  };
}

/**
 * Generates an ordered 14-question progressive race sequence:
 * Steps 0..7 fill Gerb (8 segments)
 * Steps 8..13 fill Bayroq (6 segments)
 */
export function generateProgressiveMathRace(
  filterOp: '+' | '-' | 'all' = 'all',
  playerKey: string = 'p1'
): RaceMathQuestion[] {
  const questions: RaceMathQuestion[] = [];
  for (let i = 0; i < TOTAL_RACE_QUESTIONS; i++) {
    const artwork: PatrioticArtworkType = i < GERB_TOTAL_STEPS ? 'gerb' : 'bayroq';
    questions.push(createQuestionForStep(i, artwork, filterOp, playerKey));
  }
  return questions;
}

export function getMathRaceText(lang: AppLanguage) {
  if (lang === 'ru') {
    return {
      gerb: 'Герб',
      bayroq: 'Флаг',
      player1: '1-Игрок',
      player2: '2-Игрок',
      winner: 'Победитель',
      gerbDone: 'Герб раскрашен! Теперь Флаг!',
      allDone1P: 'Молодец! Герб и Флаг полностью раскрашены!',
      allDone2P: (p: 1 | 2) => `Ура! ${p}-й игрок победил первым!`,
      restart: 'Играть снова',
      stageEasy: 'Легко',
      stageMedium: 'Средне',
      stageHard: 'Сложнее',
      stageExpert: 'Финал',
    };
  }
  if (lang === 'en') {
    return {
      gerb: 'Emblem',
      bayroq: 'Flag',
      player1: 'Player 1',
      player2: 'Player 2',
      winner: 'Winner',
      gerbDone: 'Emblem colored! Now the Flag!',
      allDone1P: 'Awesome! Both Emblem and Flag are complete!',
      allDone2P: (p: 1 | 2) => `Hooray! Player ${p} wins the race!`,
      restart: 'Play again',
      stageEasy: 'Easy',
      stageMedium: 'Medium',
      stageHard: 'Harder',
      stageExpert: 'Final',
    };
  }
  return {
    gerb: 'Gerb',
    bayroq: 'Bayroq',
    player1: '1-Bola',
    player2: '2-Bola',
    winner: "G'olib",
    gerbDone: "Barakalla! Gerb to'ldi, endi Bayroq!",
    allDone1P: "Ofarin! Gerb va Bayrog'imizni to'liq bo'yadingiz!",
    allDone2P: (p: 1 | 2) => `Barakalla! ${p}-bola birinchi bo'lib tugatdi!`,
    restart: "Qayta o'ynash",
    stageEasy: 'Oson',
    stageMedium: "O'rta",
    stageHard: 'Qiyinroq',
    stageExpert: 'Yakuniy',
  };
}
