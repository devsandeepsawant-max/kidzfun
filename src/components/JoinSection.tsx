"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { motion } from "motion/react";
import { CheckCircle2, Sparkles, Star } from "lucide-react";
import { AGE_BANDS, type AgeBand } from "@/lib/kidsfun-data";
import { validateStarterPass } from "@/lib/game-logic";
import { useSound } from "./SoundProvider";

export function JoinSection() {
  const [childName, setChildName] = useState("");
  const [parentEmail, setParentEmail] = useState("");
  const [ageBand, setAgeBand] = useState<AgeBand>("6-8");
  const [errors, setErrors] = useState<{
    childName?: string;
    parentEmail?: string;
  }>({});
  const [submittedExplorer, setSubmittedExplorer] = useState<{
    childName: string;
    parentEmail: string;
    ageBand: AgeBand;
  } | null>(null);

  const { playSuccess, playOops, playPop } = useSound();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = validateStarterPass({ childName, parentEmail, ageBand });
    if (!result.valid) {
      setErrors(result.errors);
      playOops();
      return;
    }

    setErrors({});
    playSuccess();
    setSubmittedExplorer({
      childName: childName.trim(),
      parentEmail: parentEmail.trim(),
      ageBand,
    });
    void confetti({
      particleCount: 55,
      spread: 75,
      origin: { y: 0.7 },
      colors: ["#FFD166", "#FF6B6B", "#06D6A0", "#38BDF8", "#8B5CF6"],
    });
  }

  return (
    <section id="join" className="py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#FFD166] via-[#FFF4D6] to-[#BAE6FD] rounded-[2.5rem] p-6 sm:p-10 kf-card">
        {!submittedExplorer ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-[#1E1B4B] text-xs font-extrabold mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#FF6B6B]" aria-hidden="true" />
                Free Weekly Play Pack
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1B4B] mb-3">
                Claim a Free Explorer Pass!
              </h2>
              <p className="text-sm sm:text-base font-bold text-[#1E1B4B]/80 leading-relaxed">
                Get printable activity sheets, new Play Lab puzzles, and age-matched
                mini-quests sent right to your inbox.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="md:col-span-7 bg-white rounded-[1.75rem] border-[3px] border-[#1E1B4B] p-5 sm:p-6 space-y-4 shadow-[0_5px_0_#1E1B4B]"
            >
              <div>
                <label
                  htmlFor="child-name"
                  className="block font-display font-bold text-sm text-[#1E1B4B] mb-1.5"
                >
                  Explorer&apos;s First Name
                </label>
                <input
                  id="child-name"
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="e.g., Maya"
                  className="w-full min-h-[48px] px-4 rounded-xl border-2 border-[#1E1B4B] bg-[#FFFDF7] font-bold text-[#1E1B4B] focus:outline-none focus:ring-4 focus:ring-[#38BDF8]"
                />
                {errors.childName && (
                  <p className="mt-1 text-xs font-extrabold text-[#E11D48]">
                    {errors.childName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="parent-email"
                  className="block font-display font-bold text-sm text-[#1E1B4B] mb-1.5"
                >
                  Parent Email
                </label>
                <input
                  id="parent-email"
                  type="email"
                  value={parentEmail}
                  onChange={(e) => setParentEmail(e.target.value)}
                  placeholder="parent@example.com"
                  className="w-full min-h-[48px] px-4 rounded-xl border-2 border-[#1E1B4B] bg-[#FFFDF7] font-bold text-[#1E1B4B] focus:outline-none focus:ring-4 focus:ring-[#38BDF8]"
                />
                {errors.parentEmail && (
                  <p className="mt-1 text-xs font-extrabold text-[#E11D48]">
                    {errors.parentEmail}
                  </p>
                )}
              </div>

              <div>
                <span className="block font-display font-bold text-sm text-[#1E1B4B] mb-1.5">
                  Age Group
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {AGE_BANDS.map((band) => {
                    const active = ageBand === band.id;
                    return (
                      <button
                        key={band.id}
                        type="button"
                        onClick={() => {
                          playPop();
                          setAgeBand(band.id);
                        }}
                        style={{
                          backgroundColor: active ? band.badgeColor : "#FFFDF7",
                        }}
                        className="min-h-[44px] px-2 py-2 rounded-xl border-2 border-[#1E1B4B] font-bold text-xs sm:text-sm cursor-pointer"
                      >
                        {band.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[52px] rounded-full bg-[#FF6B6B] text-white font-display font-bold text-lg kf-btn cursor-pointer"
              >
                Create Free Explorer Pass ✨
              </button>
            </form>
          </div>
        ) : (
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-[2rem] border-[3px] border-[#1E1B4B] p-6 sm:p-8 text-center max-w-xl mx-auto shadow-[0_6px_0_#1E1B4B]"
          >
            <div className="w-16 h-16 rounded-full bg-[#06D6A0] border-[3px] border-[#1E1B4B] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-9 h-9 text-[#1E1B4B]" aria-hidden="true" />
            </div>
            <h3 className="font-display text-3xl font-bold text-[#1E1B4B] mb-2">
              Hooray, {submittedExplorer.childName}! 🎉
            </h3>
            <p className="font-semibold text-[#475569] mb-5">
              Your <strong>Ages {submittedExplorer.ageBand}</strong> Explorer Pass is
              ready, and weekly activity sheets are queued for{" "}
              <span className="text-[#1E1B4B] font-bold">
                {submittedExplorer.parentEmail}
              </span>
              .
            </p>
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#FFF4D6] border-2 border-[#1E1B4B] font-display font-bold mb-6">
              <Star className="w-5 h-5 fill-[#FFD166]" aria-hidden="true" />
              <span>Official KidsFun Explorer Badge Unlocked</span>
            </div>
            <div>
              <button
                type="button"
                onClick={() => {
                  setSubmittedExplorer(null);
                  setChildName("");
                  setParentEmail("");
                }}
                className="min-h-[44px] px-5 py-2 rounded-full bg-[#E0F2FE] font-bold text-sm kf-btn cursor-pointer"
              >
                Add Another Explorer
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

