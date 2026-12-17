"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BookOpen,
  Calculator,
  Palette,
  Rocket,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import {
  AGE_BANDS,
  type AgeBand,
  LEARNING_WORLDS,
  type LearningWorld,
} from "@/lib/kidsfun-data";
import { filterWorldsByAge } from "@/lib/game-logic";
import { useSound } from "./SoundProvider";

interface WorldsExplorerProps {
  selectedAgeBand: AgeBand;
  onSelectAgeBand: (band: AgeBand) => void;
  onLaunchPlayLab: (tab: "math" | "music" | "trivia") => void;
}

function getCategoryIcon(category: LearningWorld["category"]) {
  switch (category) {
    case "Math":
      return Calculator;
    case "Art & Music":
      return Palette;
    case "Science":
      return Rocket;
    case "Reading & Logic":
      return BookOpen;
  }
}

export function WorldsExplorer({
  selectedAgeBand,
  onSelectAgeBand,
  onLaunchPlayLab,
}: WorldsExplorerProps) {
  const [previewWorld, setPreviewWorld] = useState<LearningWorld | null>(null);
  const { playPop } = useSound();

  const visibleWorlds = filterWorldsByAge(LEARNING_WORLDS, selectedAgeBand);

  return (
    <section id="worlds" className="py-14 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E0F2FE] border-2 border-[#1E1B4B] font-bold text-sm mb-3">
            <Sparkles className="w-4 h-4 text-[#8B5CF6]" aria-hidden="true" />
            Tailored For Every Stage
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E1B4B] mb-3">
            Pick Your Learning World
          </h2>
          <p className="text-base sm:text-lg text-[#475569] font-semibold">
            Choose an age group to see adventures crafted just right for your
            child&apos;s pace.
          </p>
        </div>

        {/* Age-Band Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter worlds by child age"
          className="flex flex-wrap items-center justify-center gap-3 mb-10"
        >
          {AGE_BANDS.map((band) => {
            const active = band.id === selectedAgeBand;
            return (
              <button
                key={band.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  playPop();
                  onSelectAgeBand(band.id);
                }}
                style={{ backgroundColor: active ? band.badgeColor : "#FFFFFF" }}
                className={`min-h-[52px] px-5 py-2.5 rounded-2xl font-display font-bold text-base sm:text-lg flex flex-col sm:flex-row items-center gap-1 sm:gap-2 cursor-pointer kf-btn ${
                  active ? "ring-4 ring-[#1E1B4B]/15" : "opacity-90 hover:opacity-100"
                }`}
              >
                <span>{band.label}</span>
                <span className="text-xs font-sans font-extrabold px-2 py-0.5 rounded-full bg-white/80 border border-[#1E1B4B]">
                  {band.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Worlds Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleWorlds.map((world) => {
              const Icon = getCategoryIcon(world.category);
              return (
                <motion.article
                  key={world.id}
                  layout
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.22 }}
                  className="bg-white rounded-[2rem] p-6 flex flex-col justify-between kf-card kf-card-interactive"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div
                        style={{ backgroundColor: world.accentBg }}
                        className="w-14 h-14 rounded-2xl border-[3px] border-[#1E1B4B] flex items-center justify-center shadow-[0_3px_0_#1E1B4B]"
                      >
                        <Icon className="w-7 h-7 text-[#1E1B4B]" aria-hidden="true" />
                      </div>
                      <span
                        style={{ backgroundColor: world.accentPill }}
                        className="px-3 py-1 rounded-full border-2 border-[#1E1B4B] text-xs font-extrabold uppercase tracking-wide"
                      >
                        {world.category}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[#1E1B4B] mb-1.5">
                      {world.title}
                    </h3>
                    <p className="text-sm font-extrabold text-[#8B5CF6] mb-2">
                      {world.tagline}
                    </p>
                    <p className="text-sm sm:text-base text-[#475569] font-semibold leading-relaxed mb-5">
                      {world.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t-2 border-dashed border-slate-200 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1" aria-label={`${world.stars} star rating`}>
                      {Array.from({ length: world.stars }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-[#FFD166] text-[#1E1B4B]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          playPop();
                          setPreviewWorld(world);
                        }}
                        className="min-h-[44px] px-3.5 py-2 rounded-full bg-[#FFFDF7] border-2 border-[#1E1B4B] font-bold text-sm hover:bg-[#FFF4D6] cursor-pointer"
                      >
                        Peek Inside
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playPop();
                          onLaunchPlayLab(world.recommendedTab);
                        }}
                        style={{ backgroundColor: world.accentBg }}
                        className="min-h-[44px] px-4 py-2 rounded-full font-display font-bold text-sm text-[#1E1B4B] kf-btn cursor-pointer"
                      >
                        Play Now
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* World Peek Modal */}
      <AnimatePresence>
        {previewWorld && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#1E1B4B]/55 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setPreviewWorld(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="world-modal-title"
              initial={{ scale: 0.92, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-[#FFFDF7] rounded-[2rem] p-6 sm:p-8 kf-card"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span
                    style={{ backgroundColor: previewWorld.accentPill }}
                    className="inline-block px-3 py-1 rounded-full border-2 border-[#1E1B4B] text-xs font-extrabold mb-2"
                  >
                    {previewWorld.category} • Ages {previewWorld.ageBands.join(", ")}
                  </span>
                  <h3
                    id="world-modal-title"
                    className="font-display text-3xl font-bold text-[#1E1B4B]"
                  >
                    {previewWorld.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewWorld(null)}
                  aria-label="Close world preview"
                  className="min-h-[44px] min-w-[44px] rounded-full bg-white border-2 border-[#1E1B4B] flex items-center justify-center cursor-pointer hover:bg-[#FFE4E6]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-[#475569] font-semibold mb-5">
                {previewWorld.description}
              </p>

              <div className="bg-white rounded-2xl border-2 border-[#1E1B4B] p-4 mb-6">
                <p className="font-display font-bold text-base mb-2.5">
                  Included Mini-Adventures:
                </p>
                <ul className="space-y-2">
                  {previewWorld.sampleActivities.map((activity) => (
                    <li
                      key={activity}
                      className="flex items-center gap-2 text-sm font-bold text-[#1E1B4B]"
                    >
                      <Star
                        className="w-4 h-4 shrink-0 fill-[#FFD166] text-[#1E1B4B]"
                        aria-hidden="true"
                      />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  const tab = previewWorld.recommendedTab;
                  setPreviewWorld(null);
                  onLaunchPlayLab(tab);
                }}
                style={{ backgroundColor: previewWorld.accentBg }}
                className="w-full min-h-[52px] rounded-full font-display font-bold text-lg text-[#1E1B4B] kf-btn cursor-pointer"
              >
                Try {previewWorld.title} in Play Lab
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

