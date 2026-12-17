"use client";

import { useState } from "react";
import { RotateCw, Sparkles } from "lucide-react";
import { WONDER_CARDS } from "@/lib/kidsfun-data";
import { useSound } from "../SoundProvider";

interface WonderFlipCardsProps {
  onEarnStar: () => void;
}

export function WonderFlipCards({ onEarnStar }: WonderFlipCardsProps) {
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [rewardedIds, setRewardedIds] = useState<string[]>([]);
  const { playPop, playSuccess } = useSound();

  function toggleCard(id: string) {
    const willFlipOpen = !flippedIds.includes(id);
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );

    if (willFlipOpen && !rewardedIds.includes(id)) {
      setRewardedIds((prev) => [...prev, id]);
      playSuccess();
      onEarnStar();
    } else {
      playPop();
    }
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {WONDER_CARDS.map((card) => {
        const isFlipped = flippedIds.includes(card.id);
        return (
          <div key={card.id} className="perspective-1000 h-72">
            <button
              type="button"
              onClick={() => toggleCard(card.id)}
              aria-pressed={isFlipped}
              className={`relative w-full h-full text-left preserve-3d transition-transform duration-500 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#38BDF8] rounded-[1.75rem] ${
                isFlipped ? "rotate-y-180" : ""
              }`}
            >
              {/* Front */}
              <div
                style={{ backgroundColor: card.color }}
                className="absolute inset-0 backface-hidden rounded-[1.75rem] p-5 flex flex-col justify-between kf-card"
              >
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white border-2 border-[#1E1B4B] text-xs font-extrabold uppercase">
                    {card.category}
                  </span>
                  <span className="text-3xl" aria-hidden="true">
                    {card.emoji}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#1E1B4B] bg-white/85 rounded-2xl p-3.5 border-2 border-[#1E1B4B]">
                  {card.question}
                </h3>

                <div className="flex items-center justify-center gap-1.5 text-sm font-extrabold text-[#1E1B4B] bg-white/75 rounded-full py-1.5 border border-[#1E1B4B]">
                  <RotateCw className="w-4 h-4" aria-hidden="true" />
                  <span>Tap to Flip!</span>
                </div>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-[1.75rem] bg-white p-5 flex flex-col justify-between kf-card">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold px-2.5 py-1 rounded-full bg-[#FFD166] border-2 border-[#1E1B4B]">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    Discovery!
                  </span>
                  <span className="text-3xl" aria-hidden="true">
                    {card.emoji}
                  </span>
                </div>

                <div>
                  <p className="font-display text-2xl font-bold text-[#FF6B6B] mb-2">
                    {card.answer}
                  </p>
                  <p className="text-sm font-semibold text-[#475569] leading-relaxed">
                    {card.funFact}
                  </p>
                </div>

                <span className="text-xs font-extrabold text-center text-[#8B5CF6]">
                  Tap again to flip back
                </span>
              </div>
            </button>
          </div>
        );
      })}
    </div>
  );
}

