"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Music, RotateCcw, Sparkles, Trash2 } from "lucide-react";
import { STICKER_OPTIONS, SYNTH_KEYS } from "@/lib/kidsfun-data";
import { useSound } from "../SoundProvider";

interface PlacedSticker {
  id: string;
  emoji: string;
  xPercent: number;
  yPercent: number;
  rotate: number;
}

interface MusicStickerPadProps {
  onEarnStar: () => void;
}

export function MusicStickerPad({ onEarnStar }: MusicStickerPadProps) {
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const [selectedSticker, setSelectedSticker] = useState(STICKER_OPTIONS[0]);
  const [placedStickers, setPlacedStickers] = useState<PlacedSticker[]>([
    { id: "init-1", emoji: "🌈", xPercent: 22, yPercent: 32, rotate: -6 },
    { id: "init-2", emoji: "🚀", xPercent: 72, yPercent: 28, rotate: 10 },
  ]);
  const [earnedNoteStar, setEarnedNoteStar] = useState(false);
  const { playNote, playPop } = useSound();

  function triggerKey(note: string, frequency: number) {
    setActiveNote(note);
    playNote(frequency);
    if (!earnedNoteStar) {
      setEarnedNoteStar(true);
      onEarnStar();
    }
    setTimeout(() => {
      setActiveNote((curr) => (curr === note ? null : curr));
    }, 220);
  }

  function playHappyMelody() {
    const melody = [0, 2, 3, 5, 3, 2, 0];
    melody.forEach((keyIndex, step) => {
      const key = SYNTH_KEYS[keyIndex];
      setTimeout(() => {
        triggerKey(key.note, key.frequency);
      }, step * 180);
    });
  }

  function handleBoardClick(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPercent = Math.max(
      8,
      Math.min(92, ((e.clientX - rect.left) / rect.width) * 100)
    );
    const yPercent = Math.max(
      14,
      Math.min(86, ((e.clientY - rect.top) / rect.height) * 100)
    );
    const rotate = ((placedStickers.length * 17) % 24) - 12;

    playPop();
    setPlacedStickers((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${prev.length}`,
        emoji: selectedSticker.emoji,
        xPercent,
        yPercent,
        rotate,
      },
    ]);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Rainbow Pentatonic Synth */}
      <div className="bg-[#FFF4D6] rounded-[1.75rem] border-[3px] border-[#1E1B4B] p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#1E1B4B] flex items-center gap-2">
                <Music className="w-6 h-6 text-[#FF6B6B]" aria-hidden="true" />
                Rainbow Xylophone
              </h3>
              <p className="text-sm font-semibold text-[#475569]">
                Every key plays a happy musical note!
              </p>
            </div>
            <button
              type="button"
              onClick={playHappyMelody}
              className="min-h-[44px] px-4 py-2 rounded-full bg-white font-bold text-sm kf-btn cursor-pointer shrink-0"
            >
              Play Tune
            </button>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 gap-3 my-4">
            {SYNTH_KEYS.map((key) => {
              const isActive = activeNote === key.note;
              return (
                <motion.button
                  key={key.note}
                  type="button"
                  onClick={() => triggerKey(key.note, key.frequency)}
                  aria-label={`Play note ${key.label}`}
                  animate={{ scale: isActive ? 0.94 : 1, y: isActive ? 3 : 0 }}
                  style={{ backgroundColor: key.color }}
                  className="min-h-[96px] rounded-2xl border-[3px] border-[#1E1B4B] shadow-[0_5px_0_#1E1B4B] flex flex-col items-center justify-center gap-1 cursor-pointer"
                >
                  <span className="font-display text-2xl font-bold text-[#1E1B4B]">
                    {key.label}
                  </span>
                  <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-white/75 border border-[#1E1B4B]">
                    {key.note}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <p className="text-xs font-bold text-[#475569] text-center bg-white/70 rounded-xl py-2 px-3 border border-[#1E1B4B]/20">
          Pentatonic scale: any keys you tap together sound cheerful!
        </p>
      </div>

      {/* Interactive Sticker Scene */}
      <div className="bg-[#EDE9FE] rounded-[1.75rem] border-[3px] border-[#1E1B4B] p-5 sm:p-6 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#1E1B4B] flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-[#8B5CF6]" aria-hidden="true" />
              Sticker Canvas
            </h3>
            <p className="text-sm font-semibold text-[#475569]">
              Pick a sticker, then tap anywhere on the scene!
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlacedStickers((prev) => prev.slice(0, -1))}
              aria-label="Undo last sticker"
              className="min-h-[42px] min-w-[42px] rounded-full bg-white border-2 border-[#1E1B4B] flex items-center justify-center cursor-pointer hover:bg-[#FFF4D6]"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setPlacedStickers([])}
              aria-label="Clear all stickers"
              className="min-h-[42px] min-w-[42px] rounded-full bg-white border-2 border-[#1E1B4B] flex items-center justify-center cursor-pointer hover:bg-[#FFE4E6]"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Sticker Picker */}
        <div className="flex flex-wrap gap-2 mb-3">
          {STICKER_OPTIONS.map((sticker) => {
            const active = sticker.id === selectedSticker.id;
            return (
              <button
                key={sticker.id}
                type="button"
                onClick={() => {
                  playPop();
                  setSelectedSticker(sticker);
                }}
                aria-label={`Select ${sticker.label} sticker`}
                aria-pressed={active}
                style={{ backgroundColor: active ? sticker.bg : "#FFFFFF" }}
                className={`min-h-[44px] px-3 py-1.5 rounded-full border-2 border-[#1E1B4B] font-bold text-sm flex items-center gap-1.5 cursor-pointer transition-transform ${
                  active ? "scale-105 shadow-[0_3px_0_#1E1B4B]" : ""
                }`}
              >
                <span className="text-lg">{sticker.emoji}</span>
                <span className="hidden sm:inline">{sticker.label}</span>
              </button>
            );
          })}
        </div>

        {/* Canvas */}
        <div
          data-testid="sticker-board"
          onClick={handleBoardClick}
          className="relative flex-1 min-h-[210px] rounded-2xl border-[3px] border-[#1E1B4B] bg-gradient-to-b from-[#BAE6FD] via-[#E0F2FE] to-[#A7F3D0] overflow-hidden cursor-crosshair select-none"
        >
          {/* Decorative hill & sun */}
          <div
            aria-hidden="true"
            className="absolute top-4 right-5 w-11 h-11 rounded-full bg-[#FFD166] border-2 border-[#1E1B4B]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-8 -left-6 w-48 h-20 rounded-full bg-[#6EE7B7] border-2 border-[#1E1B4B]/40"
          />

          {placedStickers.map((item) => (
            <motion.span
              key={item.id}
              initial={{ scale: 0, rotate: item.rotate - 20 }}
              animate={{ scale: 1, rotate: item.rotate }}
              transition={{ type: "spring", stiffness: 360, damping: 18 }}
              style={{
                left: `${item.xPercent}%`,
                top: `${item.yPercent}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 text-4xl drop-shadow-sm pointer-events-none"
            >
              {item.emoji}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
}

