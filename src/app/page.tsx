"use client";

import { useState } from "react";
import { AGE_BANDS, type AgeBand } from "@/lib/kidsfun-data";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WorldsExplorer } from "@/components/WorldsExplorer";
import { PlayLab, type PlayLabTab } from "@/components/PlayLab";
import { ParentsCorner } from "@/components/ParentsCorner";
import { JoinSection } from "@/components/JoinSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [selectedAgeBand, setSelectedAgeBand] = useState<AgeBand>("6-8");
  const [playLabTab, setPlayLabTab] = useState<PlayLabTab>("math");

  const activeBandInfo =
    AGE_BANDS.find((band) => band.id === selectedAgeBand) ?? AGE_BANDS[1];

  function handleLaunchPlayLab(tab: PlayLabTab) {
    setPlayLabTab(tab);
    const el = document.getElementById("play-lab");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="min-h-screen flex flex-col kf-dot-bg">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <WorldsExplorer
          selectedAgeBand={selectedAgeBand}
          onSelectAgeBand={setSelectedAgeBand}
          onLaunchPlayLab={handleLaunchPlayLab}
        />
        <PlayLab
          activeTab={playLabTab}
          onTabChange={setPlayLabTab}
          difficulty={activeBandInfo.difficulty}
        />
        <ParentsCorner />
        <JoinSection />
      </main>
      <Footer />
    </div>
  );
}
