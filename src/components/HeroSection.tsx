"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { motion } from "motion/react";
import { ArrowDown, ShieldCheck, Sparkles, Star } from "lucide-react";
import { BloopMascot, type MascotMood, PipRocket } from "./MascotIllustrations";
import { useSound } from "./SoundProvider";

const BLOOP_MESSAGES: { mood: MascotMood; text: string }[] = [
  { mood: "happy", text: "Hi explorer! Tap me for a star surprise!" },
  { mood: "excited", text: "Woohoo! High-five! Ready to pop math bubbles?" },
  { mood: "curious", text: "Ooh! Did you know octopuses have 3 hearts?" },
];

export function HeroSection() {
  const [tapIndex, setTapIndex] = useState(0);
  const [highFives, setHighFives] = useState(0);
  const { playSuccess, playPop } = useSound();

  const current = BLOOP_MESSAGES[tapIndex % BLOOP_MESSAGES.length];

  function handleMascotTap() {
    setTapIndex((prev) => prev + 1);
    setHighFives((prev) => prev + 1);
    playSuccess();
    void confetti({
      particleCount: 38,
      spread: 65,
      origin: { y: 0.55 },
      colors: ["#FFD166", "#FF6B6B", "#06D6A0", "#38BDF8", "#8B5CF6"],
    });
  }

  return (
    <section className="relative pt-8 pb-14 sm:pt-12 sm:pb-20 px-4 sm:px-6 overflow-hidden">
      {/* Soft decorative background blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-16 w-64 h-64 rounded-full bg-[#FFD166]/35 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -right-20 w-72 h-72 rounded-full bg-[#38BDF8]/25 blur-2xl"
      />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF4D6] border-2 border-[#1E1B4B] shadow-[0_3px_0_#1E1B4B] font-bold text-sm mb-5">
            <Sparkles className="w-4 h-4 text-[#FF6B6B]" aria-hidden="true" />
            <span>Play-First Learning Adventures • Ages 3–10</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-[#1E1B4B] mb-5">
            Where Big{" "}
            <span className="inline-block bg-[#FFD166] px-3 py-0.5 rounded-2xl border-[3px] border-[#1E1B4B] -rotate-1">
              Curiosity
            </span>{" "}
            Turns Into{" "}
            <span className="text-[#FF6B6B]">Playtime!</span>
          </h1>

          <p className="text-lg sm:text-xl text-[#475569] font-semibold leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">
            KidsFun blends cheerful mini-games, rainbow music studios, and
            bite-sized science wonders into a safe, ad-free playground children
            adore and parents trust.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8">
            <a
              href="#play-lab"
              onClick={() => playPop()}
              className="w-full sm:w-auto min-h-[54px] px-7 py-3.5 rounded-full bg-[#06D6A0] text-[#1E1B4B] font-display font-bold text-lg flex items-center justify-center gap-2 kf-btn"
            >
              <Star className="w-5 h-5 fill-[#FFD166]" aria-hidden="true" />
              <span>Play Mini-Games Free</span>
              <ArrowDown className="w-5 h-5" aria-hidden="true" />
            </a>

            <a
              href="#parents"
              onClick={() => playPop()}
              className="w-full sm:w-auto min-h-[54px] px-7 py-3.5 rounded-full bg-white text-[#1E1B4B] font-display font-bold text-lg flex items-center justify-center gap-2 kf-btn"
            >
              <ShieldCheck className="w-5 h-5 text-[#8B5CF6]" aria-hidden="true" />
              <span>See Parent Safety Guide</span>
            </a>
          </div>

          {/* Trust Micro-Badges */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-sm font-bold text-[#1E1B4B]">
            <span className="px-3.5 py-1.5 rounded-full bg-[#D1FAE5] border-2 border-[#1E1B4B]">
              100% Ad-Free
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-[#E0F2FE] border-2 border-[#1E1B4B]">
              Educator Designed
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-[#EDE9FE] border-2 border-[#1E1B4B]">
              No Sign-Up Needed to Try
            </span>
          </div>
        </motion.div>

        {/* Interactive Mascot Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="lg:col-span-5 flex flex-col items-center"
        >
          <div className="relative w-full max-w-[380px] bg-gradient-to-b from-[#E0F2FE] to-[#FFF4D6] rounded-[2.25rem] p-6 pt-8 kf-card">
            {/* Floating Rocket */}
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-4 bg-white rounded-2xl p-2 border-[3px] border-[#1E1B4B] shadow-[0_4px_0_#1E1B4B]"
              aria-hidden="true"
            >
              <PipRocket className="w-11 h-11" />
            </motion.div>

            {/* Speech Bubble */}
            <motion.div
              key={tapIndex}
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="bg-white rounded-2xl border-[3px] border-[#1E1B4B] px-4 py-3 text-center font-bold text-[#1E1B4B] shadow-[0_4px_0_#1E1B4B] mb-4"
            >
              {current.text}
            </motion.div>

            {/* Interactive Mascot Button */}
            <motion.button
              type="button"
              onClick={handleMascotTap}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.94, rotate: -3 }}
              aria-label="Tap Bloop the mascot for a fun surprise"
              className="w-56 h-56 sm:w-64 sm:h-64 mx-auto block cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF6B6B] rounded-full"
            >
              <BloopMascot mood={current.mood} />
            </motion.button>

            <div className="mt-3 flex items-center justify-between gap-2 bg-white/90 rounded-2xl border-2 border-[#1E1B4B] px-4 py-2.5 text-sm font-bold">
              <span>Tap Bloop to say hi!</span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFD166] border-2 border-[#1E1B4B]">
                <Star className="w-3.5 h-3.5 fill-[#FF6B6B]" aria-hidden="true" />
                {highFives} High-Fives
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

