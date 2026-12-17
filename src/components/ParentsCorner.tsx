"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  Clock,
  GraduationCap,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { PARENT_FAQS } from "@/lib/kidsfun-data";
import { useSound } from "./SoundProvider";

const TRUST_PILLARS = [
  {
    title: "100% Ad-Free Zone",
    description:
      "Zero third-party banners, zero external links, and zero surprise pop-ups while kids explore.",
    icon: ShieldCheck,
    bg: "#D1FAE5",
  },
  {
    title: "Educator Crafted",
    description:
      "Every puzzle builds number sense, curiosity, and creative confidence through active play.",
    icon: GraduationCap,
    bg: "#FEF3C7",
  },
  {
    title: "Healthy Screen Pacing",
    description:
      "Short 3–5 minute adventures with natural pause cues instead of endless addictive feeds.",
    icon: Clock,
    bg: "#E0F2FE",
  },
  {
    title: "Privacy First",
    description:
      "Kids can play all mini-games immediately with no account required and zero behavioral tracking.",
    icon: Lock,
    bg: "#EDE9FE",
  },
];

export function ParentsCorner() {
  const [openFaqId, setOpenFaqId] = useState<string>(PARENT_FAQS[0].id);
  const { playPop } = useSound();

  return (
    <section id="parents" className="py-14 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D1FAE5] border-2 border-[#1E1B4B] font-bold text-sm mb-3">
            <ShieldCheck className="w-4 h-4 text-[#1E1B4B]" aria-hidden="true" />
            For Parents &amp; Educators
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E1B4B] mb-3">
            Safe for Kids. Stress-Free for You.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] font-semibold">
            Thoughtfully designed so children build real-world curiosity without
            noisy distractions.
          </p>
        </div>

        {/* 4 Trust Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                style={{ backgroundColor: pillar.bg }}
                className="rounded-[1.75rem] p-6 kf-card"
              >
                <div className="w-12 h-12 rounded-2xl bg-white border-2 border-[#1E1B4B] flex items-center justify-center mb-4 shadow-[0_3px_0_#1E1B4B]">
                  <Icon className="w-6 h-6 text-[#1E1B4B]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#1E1B4B] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm font-semibold text-[#1E1B4B]/85 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Interactive Parent FAQ */}
        <div className="max-w-3xl mx-auto bg-white rounded-[2rem] p-6 sm:p-8 kf-card">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B4B] mb-5 text-center">
            Parent Questions, Answered
          </h3>

          <div className="space-y-3">
            {PARENT_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border-2 border-[#1E1B4B] bg-[#FFFDF7] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      playPop();
                      setOpenFaqId((curr) => (curr === faq.id ? "" : faq.id));
                    }}
                    className="w-full min-h-[54px] px-5 py-3.5 text-left font-display font-bold text-base sm:text-lg text-[#1E1B4B] flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FFF4D6]/70 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 pt-1 text-sm sm:text-base font-semibold text-[#475569] leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

