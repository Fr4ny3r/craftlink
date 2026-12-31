"use client"

import { useState } from "react";
import Link from "next/link";


export default function BarMenu() {
  const [edition, setEdition] = useState<"java" | "Bedrock" | "Geyser">("Geyser")

  return (
  <header className="sticky top-0 z-40 h-14 bg-[var(--surface)] backdrop-blur-md border-b border-white/[0.06] px-4 lg:px-6 flex items-center justify-between gap-3">
    <div className="flex items-center gap-3">
      <button id="mobileMenuBtn" className="lg:hidden p-2 rounded-lg bg-[var(--surface2)] text-gray-300 hover:text-white" aria-label="Abrir menú">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
      </button>
      <Link href="/" className="flex items-center gap-2.5 cursor-pointer" > 
        <div className="w-9 h-9 rounded-xl bg-[var(--brand)]/15 border border-[var(--brand)]/30 flex items-center justify-center shadow-inner">
          <svg className="w-5 h-5 text-[var(--brand)]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.18L18.6 7.8 12 11.42 5.4 7.8 12 4.18zM5 9.52l6 3.3v6.56l-6-3.33V9.52zm8 9.86v-6.56l6-3.3v6.53l-6 3.33z"/>
          </svg>
        </div>
        <div className="leading-tight">
          <span className="font-bold text-lg tracking-tight text-white">Craft<span className="text-[var(--brand)]">Link</span></span>
          <span className="hidden sm:inline-block ml-1.5 text-[10px] font-mono px-1.5 py-0.5 rounded bg-surface2 text-gray-400 border border-white/[0.06]">MVP</span>
        </div>
      </Link>
    </div>

    <div className="hidden md:flex items-center bg-bg p-1 rounded-xl border border-white/[0.06]" role="tablist" aria-label="Edición de Minecraft">
      <button onClick={() => setEdition("java")} data-edition-btn="JAVA" className={edition === "java" ? "edition-btn px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 bg-[var(--foreground)]/4 text-white" : "text-gray-400 edition-btn px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5"}>
        <span className="w-2 h-2 rounded-full bg-[var(--java)]"></span> Java
      </button>
      <button onClick={() => setEdition("Bedrock")} data-edition-btn="BEDROCK" className={edition === "Bedrock" ? "edition-btn px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 bg-[var(--foreground)]/4 text-white" : "text-gray-400 edition-btn px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5"}>
        <span className="w-2 h-2 rounded-full bg-[var(--bedrock)]"></span> Bedrock
      </button>
      <button onClick={() => setEdition("Geyser")} data-edition-btn="CROSSPLAY" className={edition === "Geyser" ? "edition-btn px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 bg-[var(--foreground)]/4 text-white" : "text-gray-400 edition-btn px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5"}>
        <span className="w-2 h-2 rounded-full bg-[var(--brand)]"></span> Geyser
      </button>
    </div>

    <div className="flex items-center gap-2 sm:gap-3">
      <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--surface2)] border border-white/[0.06] hover:bg-white/10 card-border transition text-xs sm:text-sm font-medium">
        <svg className="w-4 h-4 text-[var(--brand)]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        <span id="matchCountBadge" className="font-mono font-bold text-white">2</span>
        <span className="hidden md:inline text-gray-300">Matches</span>
      </button>
      <div className="w-9 h-9 rounded-xl bg-[var(--surface2)] border border-white/[0.06] card-border flex items-center justify-center relative cursor-pointer" title="Denuncias enviadas">
        <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
        </svg>
        <span id="reportDot" className="hidden absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger"></span>
      </div>
    </div>
  </header>
  );
}