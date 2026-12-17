"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { MotionConfig } from "motion/react";
import {
  playGentleOops,
  playPopSound,
  playSuccessChime,
  playTone,
} from "@/lib/sound";

interface SoundContextValue {
  soundEnabled: boolean;
  toggleSound: () => void;
  playPop: () => void;
  playSuccess: () => void;
  playOops: () => void;
  playNote: (frequency: number) => void;
}

const SoundContext = createContext<SoundContextValue>({
  soundEnabled: false,
  toggleSound: () => {},
  playPop: () => {},
  playSuccess: () => {},
  playOops: () => {},
  playNote: () => {},
});

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState(false);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        playSuccessChime();
      }
      return next;
    });
  }, []);

  const playPop = useCallback(() => {
    if (soundEnabled) playPopSound();
  }, [soundEnabled]);

  const playSuccess = useCallback(() => {
    if (soundEnabled) playSuccessChime();
  }, [soundEnabled]);

  const playOops = useCallback(() => {
    if (soundEnabled) playGentleOops();
  }, [soundEnabled]);

  const playNote = useCallback(
    (frequency: number) => {
      // Musical synth keys should always play when tapped directly by a child,
      // even if UI click sounds are muted, unless explicitly desired otherwise.
      playTone(frequency, 0.28, "triangle", 0.16);
    },
    []
  );

  return (
    <SoundContext.Provider
      value={{
        soundEnabled,
        toggleSound,
        playPop,
        playSuccess,
        playOops,
        playNote,
      }}
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </SoundContext.Provider>
  );
}

export function useSound() {
  return useContext(SoundContext);
}

