import type {
  AgeBand,
  DifficultyLevel,
  LearningWorld,
} from "./kidsfun-data";

export interface MathRound {
  prompt: string;
  answer: number;
  options: number[];
  difficulty: DifficultyLevel;
}

export interface StarterPassInput {
  childName: string;
  parentEmail: string;
  ageBand: AgeBand;
}

export interface StarterPassValidation {
  valid: boolean;
  errors: {
    childName?: string;
    parentEmail?: string;
  };
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Generates a single Bubble Pop Math round tailored to the chosen difficulty.
 * Guarantees 6 unique positive integer options including the exact answer.
 */
export function createMathRound(difficulty: DifficultyLevel): MathRound {
  let a: number;
  let b: number;
  let answer: number;
  let prompt: string;

  if (difficulty === "sprouts") {
    a = randomInt(1, 5);
    b = randomInt(1, 5);
    answer = a + b;
    prompt = `${a} + ${b} = ?`;
  } else if (difficulty === "builders") {
    a = randomInt(3, 12);
    b = randomInt(2, 9);
    answer = a + b;
    prompt = `${a} + ${b} = ?`;
  } else {
    const useMultiply = Math.random() > 0.45;
    if (useMultiply) {
      a = randomInt(2, 9);
      b = randomInt(2, 6);
      answer = a * b;
      prompt = `${a} × ${b} = ?`;
    } else {
      a = randomInt(10, 24);
      b = randomInt(4, 15);
      answer = a + b;
      prompt = `${a} + ${b} = ?`;
    }
  }

  const optionSet = new Set<number>([answer]);
  let attempts = 0;
  while (optionSet.size < 6 && attempts < 60) {
    attempts++;
    const delta = randomInt(-6, 6);
    const candidate = answer + delta;
    if (candidate > 0 && candidate !== answer) {
      optionSet.add(candidate);
    }
  }

  let fallback = 1;
  while (optionSet.size < 6) {
    if (!optionSet.has(fallback)) {
      optionSet.add(fallback);
    }
    fallback++;
  }

  return {
    prompt,
    answer,
    options: shuffle(Array.from(optionSet)),
    difficulty,
  };
}

export function checkMathAnswer(round: MathRound, pickedValue: number): boolean {
  return round.answer === pickedValue;
}

export function filterWorldsByAge(
  worlds: LearningWorld[],
  ageBand: AgeBand
): LearningWorld[] {
  return worlds.filter((world) => world.ageBands.includes(ageBand));
}

export function validateStarterPass(
  input: StarterPassInput
): StarterPassValidation {
  const errors: StarterPassValidation["errors"] = {};

  const trimmedName = input.childName.trim();
  if (trimmedName.length < 2) {
    errors.childName = "Please enter your explorer's first name (at least 2 letters).";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.parentEmail.trim())) {
    errors.parentEmail = "Please enter a valid parent email address.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

