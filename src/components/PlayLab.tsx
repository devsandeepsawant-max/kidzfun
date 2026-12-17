"use client";

import { useState } from "react";
import { Calculator, Music, Sparkles, Star } from "lucide-react";
import type { DifficultyLevel } from "@/lib/kidsfun-data";
import { useSound } from "./SoundProvider";
import { BubbleMathGame } from "./games/BubbleMathGame";
import { MusicStickerPad } from "./games/MusicStickerPad";
import { WonderFlipCards } from "./games/WonderFlipCards";

export type PlayLabTab = "math" | "music" | "trivia";

interface PlayLabProps {
  activeTab: PlayLabTab;
  onTabChange: (tab: PlayLabTab) => void;
  difficulty: DifficultyLevel;
}

const LAB_TABS: {
  id: PlayLabTab;
  label: string;
  icon: typeof Calculator;
  color: string;
}[] = [
  { id: "math", label: "Bubble Pop Math", icon: Calculator, color: "#38BDF8" },
  {
    id: "music",
    label: "Rainbow Synth & Stickers",
    icon: Music,
    color: "#FF6B6B",
  },
  { id: "trivia", label: "Wonder Flip Cards", icon: Sparkles, color: "#8B5CF6" },
];

export function PlayLab({
  activeTab,
  onTabChange,
  difficulty,
}: PlayLabProps) {
  const [stars, setStars] = useState(0);
  const { playPop } = useSound();

  function earnStar() {
    setStars((prev) => prev + 1);
  }

  return (
    <section
      id="play-lab"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-[#FFF4D6]/60 border-y-[3px] border-[#1E1B4B]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border-2 border-[#1E1B4B] font-bold text-sm mb-3">
              <Sparkles className="w-4 h-4 text-[#FF6B6B]" aria-hidden="true" />
              Interactive Play Lab
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E1B4B]">
              Try 3 Mini-Games Right Here!
            </h2>
          </div>

          {/* Live Star Counter */}
          <div className="inline-flex items-center gap-3 self-start md:self-auto px-5 py-3 rounded-2xl bg-white kf-card">
            <Star
              className="w-7 h-7 fill-[#FFD166] text-[#1E1B4B]"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#475569]">
                Stars Earned
              </p>
              <p
                data-testid="star-count"
                className="font-display text-2xl font-bold text-[#1E1B4B] leading-none"
              >
                {stars}
              </p>
            </div>
          </div>
        </div>

        {/* Game Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Play Lab mini-games"
          className="flex flex-wrap gap-3 mb-7"
        >
          {LAB_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  playPop();
                  onTabChange(tab.id);
                }}
                style={{ backgroundColor: active ? tab.color : "#FFFFFF" }}
                className={`min-h-[50px] px-5 py-2.5 rounded-2xl font-display font-bold text-base sm:text-lg flex items-center gap-2 cursor-pointer kf-btn ${
                  active ? "ring-4 ring-[#1E1B4B]/15" : ""
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Game Stage */}
        <div className="bg-white rounded-[2.25rem] p-4 sm:p-6 kf-card">
          {activeTab === "math" && (
            <BubbleMathGame
              key={difficulty}
              difficulty={difficulty}
              onEarnStar={earnStar}
            />
          )}
          {activeTab === "music" && <MusicStickerPad onEarnStar={earnStar} />}
          {activeTab === "trivia" && <WonderFlipCards onEarnStar={earnStar} />}
        </div>
      </div>
    </section>
  );
}

