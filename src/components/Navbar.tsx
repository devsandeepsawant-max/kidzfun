"use client";

import { useState } from "react";
import {
  Compass,
  Gamepad2,
  Menu,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { KidsFunLogo } from "./MascotIllustrations";
import { useSound } from "./SoundProvider";

const NAV_ITEMS = [
  { href: "#worlds", label: "Worlds", icon: Compass, pill: "hover:bg-[#E0F2FE]" },
  { href: "#play-lab", label: "Play Lab", icon: Gamepad2, pill: "hover:bg-[#FEF3C7]" },
  { href: "#parents", label: "Parents", icon: ShieldCheck, pill: "hover:bg-[#D1FAE5]" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { soundEnabled, toggleSound, playPop } = useSound();

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3 pb-2">
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto bg-white/95 backdrop-blur-md rounded-full border-[3px] border-[#1E1B4B] shadow-[0_5px_0_#1E1B4B] px-3 sm:px-5 py-2 flex items-center justify-between gap-2"
      >
        <a
          href="#"
          onClick={() => playPop()}
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-4 focus-visible:ring-[#38BDF8] rounded-full pr-2"
        >
          <KidsFunLogo className="w-10 h-10 transition-transform group-hover:rotate-6" />
          <span className="font-display text-2xl font-bold tracking-tight text-[#1E1B4B]">
            Kids<span className="text-[#FF6B6B]">Fun</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2">
          {NAV_ITEMS.map(({ href, label, icon: Icon, pill }) => (
            <a
              key={href}
              href={href}
              onClick={() => playPop()}
              className={`min-h-[44px] px-4 py-2 rounded-full font-bold text-[#1E1B4B] flex items-center gap-2 transition-colors ${pill}`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{label}</span>
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? "Mute sound effects" : "Enable sound effects"}
            aria-pressed={soundEnabled}
            title={soundEnabled ? "Sound FX On" : "Sound FX Off"}
            className={`min-h-[44px] min-w-[44px] px-3 rounded-full border-2 border-[#1E1B4B] flex items-center gap-1.5 font-bold text-sm transition-colors cursor-pointer ${
              soundEnabled
                ? "bg-[#06D6A0] text-[#1E1B4B]"
                : "bg-[#FFF4D6] text-[#1E1B4B] hover:bg-[#FFD166]"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {soundEnabled ? "SFX On" : "SFX Off"}
            </span>
          </button>

          <a
            href="#join"
            onClick={() => playPop()}
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2 rounded-full bg-[#FFD166] text-[#1E1B4B] font-display font-bold text-base kf-btn"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Join Free</span>
          </a>

          <button
            type="button"
            onClick={() => {
              playPop();
              setMobileOpen((prev) => !prev);
            }}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="md:hidden min-h-[44px] min-w-[44px] rounded-full bg-[#E0F2FE] border-2 border-[#1E1B4B] flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="md:hidden max-w-6xl mx-auto mt-2 bg-white rounded-3xl border-[3px] border-[#1E1B4B] shadow-[0_6px_0_#1E1B4B] p-4 flex flex-col gap-2"
          >
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
              <a
                key={href}
                href={href}
                onClick={() => {
                  playPop();
                  setMobileOpen(false);
                }}
                className="min-h-[48px] px-4 py-3 rounded-2xl bg-[#FFFDF7] border-2 border-[#1E1B4B] font-display font-semibold text-lg flex items-center gap-3 active:bg-[#FFD166]"
              >
                <Icon className="w-5 h-5 text-[#FF6B6B]" aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
            <a
              href="#join"
              onClick={() => {
                playPop();
                setMobileOpen(false);
              }}
              className="min-h-[48px] px-4 py-3 rounded-2xl bg-[#FFD166] font-display font-bold text-lg flex items-center justify-center gap-2 kf-btn mt-1"
            >
              <Sparkles className="w-5 h-5" aria-hidden="true" />
              <span>Claim Free Starter Pass</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

