"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { motion } from "motion/react";
import { RefreshCw, Sparkles } from "lucide-react";
import {
  checkMathAnswer,
  createMathRound,
  type MathRound,
} from "@/lib/game-logic";
import type { DifficultyLevel } from "@/lib/kidsfun-data";
import { useSound } from "../SoundProvider";

const BUBBLE_COLORS = [
  "#38BDF8",
  "#FF6B6B",
  "#FFD166",
  "#06D6A0",
  "#8B5CF6",
  "#FB7185",
];

const INITIAL_ROUNDS: Record<DifficultyLevel, MathRound> = {
  sprouts: {
    prompt: "2 + 3 = ?",
    answer: 5,
    options: [3, 5, 7, 4, 8, 6],
    difficulty: "sprouts",
  },
  builders: {
    prompt: "7 + 6 = ?",
    answer: 13,
    options: [11, 13, 15, 12, 14, 10],
    difficulty: "builders",
  },
  inventors: {
    prompt: "4 × 6 = ?",
    answer: 24,
    options: [18, 24, 28, 20, 26, 22],
    difficulty: "inventors",
  },
};

interface BubbleMathGameProps {
  difficulty: DifficultyLevel;
  onEarnStar: () => void;
}

export function BubbleMathGame({
  difficulty,
  onEarnStar,
}: BubbleMathGameProps) {
  const [round, setRound] = useState<MathRound>(() => INITIAL_ROUNDS[difficulty]);
  const [feedback, setFeedback] = useState<{
    type: "idle" | "correct" | "oops";
    message: string;
  }>({
    type: "idle",
    message: "Pop the bubble with the matching answer!",
  });
  const [poppedWrong, setPoppedWrong] = useState<number[]>([]);
  const { playSuccess, playOops, playPop } = useSound();

  function startNextRound() {
    setRound(createMathRound(difficulty));
    setPoppedWrong([]);
    setFeedback({
      type: "idle",
      message: "Pop the bubble with the matching answer!",
    });
  }

  function handleBubbleClick(value: number) {
    if (checkMathAnswer(round, value)) {
      playSuccess();
      onEarnStar();
      setFeedback({
        type: "correct",
        message: `Awesome! ${round.prompt.replace("?", String(round.answer))} ⭐`,
      });
      void confetti({
        particleCount: 28,
        spread: 55,
        origin: { y: 0.65 },
        colors: ["#FFD166", "#06D6A0", "#38BDF8", "#FF6B6B"],
      });
      setTimeout(() => {
        startNextRound();
      }, 650);
    } else {
      playOops();
      setPoppedWrong((prev) => (prev.includes(value) ? prev : [...prev, value]));
      setFeedback({
        type: "oops",
        message: `Almost! ${value} isn't it — try another bubble!`,
      });
    }
  }

  return (
    <div className="bg-gradient-to-b from-[#E0F2FE] via-[#FFFDF7] to-[#D1FAE5] rounded-[1.75rem] border-[3px] border-[#1E1B4B] p-5 sm:p-8">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
        <div className="text-center sm:text-left">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white border-2 border-[#1E1B4B] mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#FF6B6B]" aria-hidden="true" />
            Bubble Pop Math
          </span>
          <h3
            data-testid="math-prompt"
            className="font-display text-3xl sm:text-4xl font-bold text-[#1E1B4B]"
          >
            {round.prompt}
          </h3>
        </div>

        <button
          type="button"
          onClick={() => {
            playPop();
            startNextRound();
          }}
          className="min-h-[44px] px-4 py-2 rounded-full bg-white font-bold text-sm flex items-center gap-2 kf-btn cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          <span>New Puzzle</span>
        </button>
      </div>

      {/* Bubble Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 sm:gap-5 py-4 place-items-center">
        {round.options.map((value, idx) => {
          const isWrong = poppedWrong.includes(value);
          const bg = BUBBLE_COLORS[idx % BUBBLE_COLORS.length];
          return (
            <motion.button
              key={`${round.prompt}-${value}`}
              type="button"
              disabled={isWrong}
              onClick={() => handleBubbleClick(value)}
              aria-label={`Pop bubble ${value}`}
              animate={{
                y: isWrong ? 0 : [0, -6, 0],
                scale: isWrong ? 0.85 : 1,
                opacity: isWrong ? 0.4 : 1,
              }}
              transition={{
                y: {
                  repeat: Infinity,
                  duration: 2.2 + idx * 0.25,
                  ease: "easeInOut",
                },
              }}
              whileHover={!isWrong ? { scale: 1.09 } : undefined}
              whileTap={!isWrong ? { scale: 0.9 } : undefined}
              style={{ backgroundColor: bg }}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-[3px] border-[#1E1B4B] shadow-[0_6px_0_#1E1B4B] font-display text-2xl sm:text-3xl font-bold text-[#1E1B4B] flex items-center justify-center relative cursor-pointer disabled:cursor-not-allowed"
            >
              {/* Glossy bubble highlight */}
              <span
                aria-hidden="true"
                className="absolute top-2.5 left-3.5 w-4 h-2.5 rounded-full bg-white/60 -rotate-25"
              />
              {value}
            </motion.button>
          );
        })}
      </div>

      {/* Feedback Banner */}
      <div
        role="status"
        aria-live="polite"
        className={`mt-5 rounded-2xl border-2 border-[#1E1B4B] px-4 py-3 text-center font-bold text-base transition-colors ${
          feedback.type === "correct"
            ? "bg-[#FFD166]"
            : feedback.type === "oops"
            ? "bg-[#FFE4E6]"
            : "bg-white"
        }`}
      >
        {feedback.message}
      </div>
    </div>
  );
}

