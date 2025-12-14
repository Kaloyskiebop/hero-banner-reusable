"use client";

import React from "react";
import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";
import { Chakra_Petch } from "next/font/google";
import { ArrowRight, MessageCircle, Terminal } from "lucide-react";
import { GlitchText } from "@/components/ui/glitch-text";

const chakra = Chakra_Petch({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
});

export default function HeroSection() {
  return (
    <div className={`min-h-screen w-full bg-black text-white ${chakra.className}`}>
      <BackgroundBeamsWithCollision className="min-h-screen flex flex-col items-center justify-center relative">
        
        {/* TOP BADGE */}
        <div className="absolute top-10 animate-pulse">
          <span className="px-3 py-1 rounded-full border border-neutral-700 bg-black text-white text-xs tracking-[0.2em] uppercase">
            ● System Status: Online
          </span>
        </div>

        {/* MAIN CONTENT */}
        <div className="relative z-20 flex flex-col items-center justify-center p-4 text-center">
          
          {/* TITLE */}
          <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-bold tracking-tighter uppercase leading-[0.85] select-none text-white">
            <GlitchText text="Back" />
            <br />
            <GlitchText text="Benchers" />
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-8 max-w-lg text-white text-sm md:text-base tracking-widest uppercase border-l-2 border-neutral-500 text-center opacity-80">
            // The view is better from the back. <br />
            A collective of developers, gamers, and troublemakers building cool sh*t.
          </p>

          {/* BUTTONS */}
          <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
            <button className="group relative px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs transition-all hover:bg-neutral-200">
              <span className="flex items-center gap-2">
                Enter Vault <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <button className="px-8 py-4 border border-neutral-600 text-white font-bold uppercase tracking-widest text-xs hover:border-white transition-all flex items-center gap-2 bg-black/60">
              <MessageCircle className="w-4 h-4" /> Join Discord
            </button>
          </div>
        </div>

        {/* FOOTER */}
        <div className="absolute bottom-10 left-10 hidden md:block text-white text-xs tracking-widest opacity-60">
          COORD: 34.0522° N, 118.2437° W
        </div>

        <div className="absolute bottom-10 right-10 hidden md:block text-white text-xs tracking-widest flex items-center gap-2 opacity-60">
          SCROLL TO EXPLORE <Terminal className="w-3 h-3 animate-bounce" />
        </div>
      </BackgroundBeamsWithCollision>
    </div>
  );
}
