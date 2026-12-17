import { Heart, ShieldCheck, Sparkles } from "lucide-react";
import { KidsFunLogo } from "./MascotIllustrations";

export function Footer() {
  return (
    <footer className="relative mt-16 bg-[#1E1B4B] text-[#FFFDF7] pt-14 pb-10 px-4 sm:px-6 overflow-hidden">
      {/* Playful scalloped top edge */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-5 bg-[#FFFDF7]"
        style={{
          clipPath:
            "polygon(0 0, 100% 0, 100% 35%, 95% 100%, 90% 35%, 85% 100%, 80% 35%, 75% 100%, 70% 35%, 65% 100%, 60% 35%, 55% 100%, 50% 35%, 45% 100%, 40% 35%, 35% 100%, 30% 35%, 25% 100%, 20% 35%, 15% 100%, 10% 35%, 5% 100%, 0 35%)",
        }}
      />

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <KidsFunLogo className="w-11 h-11" />
            <span className="font-display text-3xl font-bold tracking-tight">
              Kids<span className="text-[#FFD166]">Fun</span>
            </span>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed max-w-xs">
            Play-first learning adventures crafted for curious explorers aged
            3–10 and trusted by parents everywhere.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <h3 className="font-display text-base font-bold text-[#FFD166] mb-3">
              Explore
            </h3>
            <ul className="space-y-2 text-slate-200">
              <li>
                <a href="#worlds" className="hover:text-[#FFD166] transition-colors">
                  Learning Worlds
                </a>
              </li>
              <li>
                <a href="#play-lab" className="hover:text-[#FFD166] transition-colors">
                  Interactive Play Lab
                </a>
              </li>
              <li>
                <a href="#parents" className="hover:text-[#FFD166] transition-colors">
                  Parent Safety Hub
                </a>
              </li>
              <li>
                <a href="#join" className="hover:text-[#FFD166] transition-colors">
                  Free Starter Pass
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-[#06D6A0] mb-3">
              Promise
            </h3>
            <ul className="space-y-2 text-slate-200">
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#06D6A0]" aria-hidden="true" />
                <span>100% Ad-Free</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#FFD166]" aria-hidden="true" />
                <span>Zero Pop-Ups</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-[#FF6B6B]" aria-hidden="true" />
                <span>Kid-Safe Design</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-white/10 rounded-3xl p-5 border-2 border-white/15">
          <p className="font-display text-lg font-bold text-[#FFD166] mb-1">
            Tip for Parents
          </p>
          <p className="text-sm text-slate-200 leading-relaxed">
            Toggle <strong>SFX On</strong> in the top bar for gentle musical chimes
            while kids play in the Bubble Math &amp; Rainbow Synth labs!
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-300">
        <p>© 2026 KidsFun Learning Studio. Made for curious minds.</p>
        <p>Safe • Playful • Responsive on Mobile, Tablet &amp; Desktop</p>
      </div>
    </footer>
  );
}

