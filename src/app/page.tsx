"use client";

import React, { useState, useEffect } from "react";
import { ClassSelector } from "@/components/ClassSelector";
import { FilterModal } from "@/components/FilterModal";
import { SlotCard } from "@/components/SlotCard";
import { GenerateButton } from "@/components/GenerateButton";
import { RecentLoadouts } from "@/components/RecentLoadouts";
import { TeamSplitterModal } from "@/components/TeamSplitterModal";
import { useLoadoutStore } from "@/store/useLoadoutStore";
import { Copy, Check, Settings2, Dices } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

function PixelCloud({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <div className="relative h-[27px] w-[92px]">
        <div className="absolute bg-[#dadada] inset-[85.19%_78.26%_7.41%_19.57%]" />
        <div className="absolute bg-[#dadada] inset-[92.59%_0_0_21.74%]" />
        <div className="absolute bg-[#dadada] inset-[85.19%_0_7.41%_97.83%]" />
        <div className="absolute bg-[#dadada] inset-[70.37%_2.17%_14.81%_95.65%]" />
        <div className="absolute bg-[#dadada] inset-[55.56%_6.52%_22.22%_91.3%]" />
        <div className="absolute bg-[#dadada] inset-[40.74%_13.04%_37.04%_84.78%]" />
        <div className="absolute bg-[#dadada] inset-[25.93%_23.91%_51.85%_73.91%]" />
        <div className="absolute bg-[#dadada] inset-[18.52%_30.43%_51.85%_67.39%]" />
        <div className="absolute bg-[#dadada] inset-[0_36.96%_85.19%_60.87%]" />
        <div className="absolute bg-[#dadada] inset-[7.41%_32.61%_74.07%_65.22%]" />
        <div className="absolute bg-[#dadada] inset-[0_43.48%_85.19%_54.35%]" />
        <div className="absolute bg-[#dadada] inset-[7.41%_54.35%_77.78%_43.48%]" />
        <div className="absolute bg-[#dadada] inset-[14.81%_56.52%_70.37%_41.3%]" />
        <div className="absolute bg-[#dadada] inset-[22.22%_60.87%_48.15%_36.96%]" />
        <div className="absolute bg-[#dadada] inset-[44.44%_67.39%_40.74%_30.43%]" />
        <div className="absolute bg-[#dadada] inset-[44.44%_63.04%_48.15%_32.61%]" />
        <div className="absolute bg-[#dadada] inset-[22.22%_58.7%_70.37%_39.13%]" />
        <div className="absolute bg-[#dadada] inset-[7.41%_45.65%_85.19%_45.65%]" />
        <div className="absolute bg-[#dadada] inset-[0_39.13%_92.59%_56.52%]" />
        <div className="absolute bg-[#dadada] inset-[7.41%_34.78%_85.19%_63.04%]" />
        <div className="absolute bg-[#dadada] inset-[33.33%_26.09%_59.26%_69.57%]" />
        <div className="absolute bg-[#dadada] inset-[40.74%_15.22%_51.85%_76.09%]" />
        <div className="absolute bg-[#dadada] inset-[55.56%_8.7%_37.04%_86.96%]" />
        <div className="absolute bg-[#dadada] inset-[70.37%_4.35%_22.22%_93.48%]" />
        <div className="absolute bg-[#dadada] inset-[48.15%_32.61%_44.44%_65.22%]" />
        <div className="absolute bg-[#dadada] inset-[51.85%_69.57%_33.33%_28.26%]" />
        <div className="absolute bg-[#dadada] inset-[59.26%_84.78%_25.93%_13.04%]" />
        <div className="absolute bg-[#dadada] inset-[66.67%_86.96%_7.41%_10.87%]" />
        <div className="absolute bg-[#dadada] inset-[85.19%_95.65%_0_2.17%]" />
        <div className="absolute bg-[#dadada] inset-[85.19%_89.13%_7.41%_8.7%]" />
        <div className="absolute bg-[#dadada] inset-[85.19%_93.48%_7.41%_4.35%]" />
        <div className="absolute bg-[#dadada] inset-[92.59%_97.83%_0_0]" />
        <div className="absolute bg-[#dadada] inset-[59.26%_71.74%_33.33%_15.22%]" />
      </div>
    </div>
  );
}

export default function Home() {
  const currentLoadout = useLoadoutStore((state) => state.currentLoadout);
  const isRolling = useLoadoutStore((state) => state.isRolling);
  const totalGenerations = useLoadoutStore((state) => state.totalGenerations);
  const fetchGlobalGenerations = useLoadoutStore((state) => state.fetchGlobalGenerations);
  const [copied, setCopied] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isTeamSplitterOpen, setIsTeamSplitterOpen] = useState(false);

  useEffect(() => {
    fetchGlobalGenerations();

    const interval = setInterval(() => {
      if (document.visibilityState === "visible") {
        fetchGlobalGenerations();
      }
    }, 15000);

    const handleFocus = () => fetchGlobalGenerations();
    window.addEventListener("focus", handleFocus);

    return () => {
      clearInterval(interval);
      window.removeEventListener("focus", handleFocus);
    };
  }, [fetchGlobalGenerations]);

  const handleCopy = () => {
    if (!currentLoadout) return;

    const text = `[THE FINALS LOADOUT]
Class: ${currentLoadout.playerClass}
Specialization: ${currentLoadout.specialization.name}
Weapon: ${currentLoadout.weapon.name}
Gadgets:
1. ${currentLoadout.gadgets[0].name}
2. ${currentLoadout.gadgets[1].name}
3. ${currentLoadout.gadgets[2].name}`;

    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <main className="min-h-screen px-3 py-4 sm:p-6 md:p-8 lg:p-14 relative flex flex-col items-center mesh-bg overflow-x-hidden">
      {/* Subtle T-Rex Game pixel clouds in background sky */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none opacity-80">
        <PixelCloud className="absolute top-24 left-[6%] scale-90 sm:scale-110" />
        <PixelCloud className="absolute top-36 right-[8%] scale-75 sm:scale-100" />
        <PixelCloud className="hidden md:block absolute top-16 left-[35%] scale-90" />
        <PixelCloud className="hidden lg:block absolute top-64 right-[22%] scale-125" />
      </div>

      {/* Top Navigation / Utility Bar */}
      <div className="w-full max-w-6xl relative z-20 flex flex-wrap sm:flex-nowrap justify-between items-center gap-2.5 mb-5 sm:mb-8 lg:mb-4">
        <button 
          onClick={() => setIsTeamSplitterOpen(true)}
          className="text-[#535353] hover:bg-[#535353] hover:text-white transition-colors text-[11px] sm:text-xs md:text-sm tracking-wide font-bold bg-white px-3 py-1.5 border-2 border-[#535353] shadow-[2px_2px_0_0_#535353] active:translate-y-0.5 active:shadow-none group flex items-center gap-1.5 sm:gap-2 cursor-pointer"
        >
          <Dices className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:rotate-180 transition-transform duration-500" />
          <span>Team Splitter</span>
        </button>

        <div className="order-last sm:order-none w-full sm:w-auto flex justify-center mt-1 sm:mt-0">
          <span className="text-[11px] sm:text-xs md:text-sm font-bold uppercase tracking-widest bg-[#535353] text-white px-3 py-1.5 border-2 border-[#535353] shadow-[2px_2px_0_0_#dadada]">
            THE GOAT : AKLOL
          </span>
        </div>

        <a 
          href="https://fahadwm101.github.io/FAHAD.GITHUP/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[#535353] hover:bg-[#535353] hover:text-white transition-colors text-[11px] sm:text-xs md:text-sm tracking-wide font-bold bg-white px-3 py-1.5 border-2 border-[#535353] shadow-[2px_2px_0_0_#535353] active:translate-y-0.5 active:shadow-none group flex items-center gap-1.5 sm:gap-2"
        >
          <span className="font-sans">تاج الراس</span>
          <span className="opacity-80 group-hover:opacity-100 transition-opacity">👑</span>
        </a>
      </div>

      <div className="w-full max-w-6xl relative z-10 flex flex-col items-center">
        {/* Header Section */}
        <div className="text-center mb-5 sm:mb-8 md:mb-10 flex flex-col items-center px-1">
          <div className="flex flex-col items-center mb-2 sm:mb-3">
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-[1.2] text-[#535353]">
              The Finals Random{" "}
              <span className="bg-[#535353] text-white px-2.5 py-0.5 sm:px-4 sm:py-1 inline-flex items-center gap-1.5 sm:gap-3 md:gap-4 ml-1 align-middle shadow-[4px_4px_0_0_#dadada]">
                Loadout
                <div className="relative w-6 h-6 sm:w-9 sm:h-9 md:w-12 md:h-12 shrink-0">
                  <Image 
                    src="/web.p.png" 
                    alt="Logo" 
                    fill
                    sizes="(max-width: 640px) 24px, (max-width: 768px) 36px, 48px"
                    className="object-contain brightness-0 invert"
                    priority
                  />
                </div>
              </span>
            </h1>
          </div>
          <p className="text-[#757575] font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase text-[10px] sm:text-xs md:text-sm">
            For The Finals
          </p>
        </div>

        {/* Top: Class Selector */}
        <ClassSelector />

        <div className="flex justify-center w-full mb-5 sm:mb-7 -mt-1 sm:-mt-2">
          <button
            onClick={() => setIsFilterModalOpen(true)}
            className="flex items-center gap-2 text-[11px] sm:text-xs md:text-sm font-bold uppercase tracking-widest text-[#535353] hover:text-white transition-all bg-white px-4 py-2 border-2 border-[#535353] shadow-[3px_3px_0_0_#535353] hover:bg-[#535353] active:translate-y-0.5 active:shadow-none cursor-pointer"
          >
            <Settings2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            Customize Filters
          </button>
        </div>

        {/* Cards Container with Header */}
        <div className="w-full max-w-5xl mt-1 sm:mt-2 relative bg-[#f7f7f6] border-2 border-[#535353] shadow-[6px_6px_0_0_#535353] p-3.5 sm:p-5 md:p-7">
          {/* Header Row: Title, Active Class Tag, and Copy Button */}
          <div className="flex flex-wrap justify-between items-center gap-2 w-full mb-4 sm:mb-6 pb-2.5 sm:pb-3 border-b-2 border-[#dadada]">
            <div className="flex items-center gap-2 sm:gap-3">
              <h2 className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-widest text-[#535353]">
                Current Loadout
              </h2>
              {currentLoadout && !isRolling && (
                <span className="text-[10px] md:text-xs font-bold uppercase px-2.5 py-0.5 bg-[#535353] text-white tracking-wider">
                  {currentLoadout.playerClass} Build
                </span>
              )}
            </div>
            
            <div className="min-h-[32px] sm:min-h-[36px] flex items-center">
              <AnimatePresence>
                {currentLoadout && !isRolling && (
                  <motion.button
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs md:text-sm font-bold uppercase tracking-wider text-[#535353] hover:text-white transition-all bg-white px-2.5 py-1.5 sm:px-4 sm:py-1.5 border-2 border-[#535353] shadow-[2px_2px_0_0_#535353] hover:bg-[#535353] active:translate-y-0.5 active:shadow-none cursor-pointer"
                  >
                    {copied ? <Check className="w-3 h-3 md:w-4 md:h-4" /> : <Copy className="w-3 h-3 md:w-4 md:h-4" />}
                    {copied ? "Copied!" : "Copy"}
                    <span className="hidden sm:inline">{!copied && "Loadout"}</span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Middle: Loadout Slots Layout */}
          {/* Mobile: 2 cols (5th card centered at equal width) | Tablet: 3 cols | Desktop: 5 cols */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-4 mb-4 sm:mb-6">
            <div className="col-span-1">
              <SlotCard label="Specialization" item={currentLoadout?.specialization || null} />
            </div>
            <div className="col-span-1">
              <SlotCard label="Weapon" item={currentLoadout?.weapon || null} />
            </div>
            <div className="col-span-1 md:col-start-1 lg:col-start-3">
              <SlotCard label="Gadget 1" item={currentLoadout ? currentLoadout.gadgets[0] : null} />
            </div>
            <div className="col-span-1 md:col-start-2 lg:col-start-4">
              <SlotCard label="Gadget 2" item={currentLoadout ? currentLoadout.gadgets[1] : null} />
            </div>
            {/* On mobile, centered with matching half-row width */}
            <div className="col-span-2 md:col-span-1 md:col-start-3 lg:col-span-1 lg:col-start-5 flex justify-center">
              <div className="w-full max-w-[calc(50%-0.3125rem)] md:max-w-none">
                <SlotCard label="Gadget 3" item={currentLoadout ? currentLoadout.gadgets[2] : null} />
              </div>
            </div>
          </div>

          {/* T-Rex Game Horizon Strip Accent (pure visual theme, not a game) */}
          <div className="relative w-full pt-2 sm:pt-3 overflow-hidden select-none pointer-events-none">
            <div className="flex justify-between items-end px-2 sm:px-6 -mb-[2px]">
              <div className={isRolling ? "animate-dino-hop" : ""}>
                <img
                  src="/images/theme/trex.svg"
                  alt=""
                  width={88}
                  height={94}
                  className="h-9 w-auto sm:h-12"
                />
              </div>
              <div className="flex items-end gap-2 sm:gap-3">
                <img
                  src="/images/theme/cactus06.svg"
                  alt=""
                  width={34}
                  height={70}
                  className="h-6 w-auto sm:h-8"
                />
                <img
                  src="/images/theme/cactus03.svg"
                  alt=""
                  width={51}
                  height={100}
                  className="h-9 w-auto sm:h-12"
                />
              </div>
            </div>
            <div className="w-full h-[2px] bg-[#535353]" />
            <div className={`w-full h-3 dino-road-pebbles ${isRolling ? "dino-road-scrolling" : ""}`} />
          </div>
        </div>

        {/* Bottom: Generate Button */}
        <GenerateButton />

        {/* Total Generations Counter (T-Rex Scoreboard style) */}
        <div className="flex flex-col items-center mb-6 sm:mb-8 gap-1 px-6 py-2.5 bg-white border-2 border-[#535353] shadow-[4px_4px_0_0_#535353]">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-[#535353] animate-pulse" />
            <p className="text-[10px] md:text-xs text-[#757575] font-bold uppercase tracking-widest">
              Total Generated Loadouts
            </p>
          </div>
          <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[#535353] tracking-[0.25em] tabular-nums">
            {totalGenerations.toLocaleString()}
          </p>
        </div>

        {/* Recent Loadouts (History) */}
        <RecentLoadouts />

      </div>

      <FilterModal isOpen={isFilterModalOpen} onClose={() => setIsFilterModalOpen(false)} />
      <TeamSplitterModal isOpen={isTeamSplitterOpen} onClose={() => setIsTeamSplitterOpen(false)} />

      {/* Hidden SEO Content */}
      <div className="sr-only">
        <h2>Best Random Loadout Builder for The Finals Season 4</h2>
        <p>
          Use our free The Finals loadout generator to randomize your weapons, gadgets, and specializations. 
          Whether you play Light, Medium, or Heavy class, this tool helps you discover new and fun builds 
          for tournaments and quick cash modes. Built for The Finals community.
        </p>
      </div>
    </main>
  );
}
