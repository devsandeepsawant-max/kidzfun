"use client";

import { motion } from "motion/react";

export type MascotMood = "happy" | "excited" | "curious";

export function KidsFunLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="18"
        fill="#FFD166"
        stroke="#1E1B4B"
        strokeWidth="4"
      />
      <path
        d="M32 13L36.9 23.6L48.5 25L39.9 33L42.2 44.5L32 38.8L21.8 44.5L24.1 33L15.5 25L27.1 23.6L32 13Z"
        fill="#FF6B6B"
        stroke="#1E1B4B"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <circle cx="27.5" cy="29" r="2.2" fill="#1E1B4B" />
      <circle cx="36.5" cy="29" r="2.2" fill="#1E1B4B" />
      <path
        d="M28.5 34C29.8 35.8 34.2 35.8 35.5 34"
        stroke="#1E1B4B"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BloopMascot({ mood = "happy" }: { mood?: MascotMood }) {
  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full drop-shadow-[0_10px_0_rgba(30,27,75,0.12)]"
      aria-label="Bloop the friendly KidsFun mascot"
    >
      {/* Floating sparkles */}
      <motion.path
        d="M38 66L42 54L46 66L58 70L46 74L42 86L38 74L26 70L38 66Z"
        fill="#FFD166"
        stroke="#1E1B4B"
        strokeWidth="3"
        animate={{ scale: [1, 1.15, 1], rotate: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
      />
      <motion.circle
        cx="222"
        cy="68"
        r="10"
        fill="#06D6A0"
        stroke="#1E1B4B"
        strokeWidth="3"
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
      />
      <motion.circle
        cx="226"
        cy="185"
        r="7"
        fill="#FF6B6B"
        stroke="#1E1B4B"
        strokeWidth="3"
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
      />

      {/* Little antenna */}
      <path
        d="M130 48V28"
        stroke="#1E1B4B"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle
        cx="130"
        cy="24"
        r="11"
        fill="#FFD166"
        stroke="#1E1B4B"
        strokeWidth="4"
      />

      {/* Feet */}
      <ellipse
        cx="95"
        cy="222"
        rx="22"
        ry="12"
        fill="#8B5CF6"
        stroke="#1E1B4B"
        strokeWidth="4"
      />
      <ellipse
        cx="165"
        cy="222"
        rx="22"
        ry="12"
        fill="#8B5CF6"
        stroke="#1E1B4B"
        strokeWidth="4"
      />

      {/* Waving arms */}
      <motion.path
        d="M54 146C34 134 26 112 36 98C45 86 64 96 66 118"
        fill="#38BDF8"
        stroke="#1E1B4B"
        strokeWidth="5"
        strokeLinecap="round"
        animate={{ rotate: mood === "excited" ? [0, -10, 6, 0] : [0, -4, 0] }}
        transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
        style={{ transformOrigin: "62px 136px" }}
      />
      <motion.path
        d="M206 146C226 134 234 112 224 98C215 86 196 96 194 118"
        fill="#38BDF8"
        stroke="#1E1B4B"
        strokeWidth="5"
        strokeLinecap="round"
        animate={{ rotate: mood === "excited" ? [0, 12, -6, 0] : [0, 4, 0] }}
        transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
        style={{ transformOrigin: "198px 136px" }}
      />

      {/* Main chunky body */}
      <rect
        x="56"
        y="48"
        width="148"
        height="168"
        rx="74"
        fill="#38BDF8"
        stroke="#1E1B4B"
        strokeWidth="5"
      />

      {/* Belly patch */}
      <ellipse
        cx="130"
        cy="172"
        rx="44"
        ry="32"
        fill="#E0F2FE"
        stroke="#1E1B4B"
        strokeWidth="3.5"
      />
      <path
        d="M130 156L134 166L144 167L136.5 174L138.5 184L130 179L121.5 184L123.5 174L116 167L126 166L130 156Z"
        fill="#FFD166"
        stroke="#1E1B4B"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Eyes */}
      <circle cx="102" cy="108" r="14" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="4" />
      <circle cx="158" cy="108" r="14" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="4" />
      <circle
        cx={mood === "curious" ? "106" : "103"}
        cy={mood === "curious" ? "105" : "108"}
        r="6.5"
        fill="#1E1B4B"
      />
      <circle
        cx={mood === "curious" ? "162" : "159"}
        cy={mood === "curious" ? "105" : "108"}
        r="6.5"
        fill="#1E1B4B"
      />
      <circle cx="106" cy="104" r="2.2" fill="#FFFFFF" />
      <circle cx="162" cy="104" r="2.2" fill="#FFFFFF" />

      {/* Cheeks */}
      <ellipse cx="80" cy="126" rx="9" ry="5.5" fill="#FF6B6B" opacity="0.7" />
      <ellipse cx="180" cy="126" rx="9" ry="5.5" fill="#FF6B6B" opacity="0.7" />

      {/* Mouth based on mood */}
      {mood === "excited" ? (
        <path
          d="M110 124C113 142 147 142 150 124Z"
          fill="#FF6B6B"
          stroke="#1E1B4B"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      ) : mood === "curious" ? (
        <circle
          cx="130"
          cy="128"
          r="7"
          fill="#FF6B6B"
          stroke="#1E1B4B"
          strokeWidth="3.5"
        />
      ) : (
        <path
          d="M112 124C118 138 142 138 148 124"
          stroke="#1E1B4B"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export function PipRocket({ className = "w-14 h-14" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M40 8C53 20 57 38 54 54H26C23 38 27 20 40 8Z"
        fill="#FF6B6B"
        stroke="#1E1B4B"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="40" cy="34" r="7.5" fill="#38BDF8" stroke="#1E1B4B" strokeWidth="3" />
      <path
        d="M26 44L14 54L24 58"
        fill="#FFD166"
        stroke="#1E1B4B"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M54 44L66 54L56 58"
        fill="#FFD166"
        stroke="#1E1B4B"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M34 55C34 63 40 72 40 72C40 72 46 63 46 55H34Z"
        fill="#FFD166"
        stroke="#1E1B4B"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

