import Image from 'next/image';
import React from 'react';
import { useLoadoutStore, getValidClasses } from '@/store/useLoadoutStore';

export function GenerateButton() {
  const isRolling = useLoadoutStore((state) => state.isRolling);
  const setIsRolling = useLoadoutStore((state) => state.setIsRolling);
  const generateLoadout = useLoadoutStore((state) => state.generateLoadout);
  const excludedItemIds = useLoadoutStore((state) => state.excludedItemIds);

  const validClasses = getValidClasses(excludedItemIds);
  const isInvalid = validClasses.length === 0;

  const handleGenerate = () => {
    if (isRolling || isInvalid) return;
    
    setIsRolling(true);
    
    setTimeout(() => {
      generateLoadout();
      setIsRolling(false);
    }, 800);
  };

  return (
    <div className="flex justify-center mt-12 mb-8 relative">
      {/* Background glow behind button */}
      <div className="absolute inset-0 max-w-xs mx-auto bg-gradient-to-r from-pink to-cyan opacity-20 blur-2xl pointer-events-none rounded-full transition-all group-hover:opacity-40" />

      <button
        onClick={handleGenerate}
        disabled={isRolling || isInvalid}
        className={`cyber-button group relative px-10 py-4 md:px-14 md:py-5 rounded-2xl font-black text-xl md:text-2xl uppercase tracking-[0.25em] overflow-hidden transition-all duration-300 shadow-2xl cursor-pointer
          ${isInvalid 
            ? 'bg-red-500/20 text-red-500/50 cursor-not-allowed border border-red-500/30 transform scale-95'
            : isRolling 
              ? 'bg-pink/60 text-white/70 cursor-not-allowed transform scale-95 shadow-[0_0_25px_rgba(255,0,85,0.4)]' 
              : 'bg-gradient-to-r from-[#ff0055] via-[#ff226e] to-[#ff0055] text-white hover:scale-105 active:scale-95 hover:shadow-[0_0_40px_rgba(255,0,85,0.7)] border border-pink/50'
          }`}
      >
        {!isInvalid && !isRolling && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
        )}
        
        <span className="relative z-10 flex items-center gap-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
          {isInvalid ? (
            <>
              <span className="text-xl">⚠️</span>
              Too Many Exclusions
            </>
          ) : isRolling ? (
            <>
              <div className="relative w-7 h-7 md:w-8 md:h-8 animate-spin">
                <Image src="/web.p.png" alt="Logo" fill className="object-contain" />
              </div>
              <span>GENERATING...</span>
            </>
          ) : (
            <>
              <div className="relative w-7 h-7 md:w-8 md:h-8 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                <Image src="/web.p.png" alt="Logo" fill className="object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
              </div>
              <span>RANDOM</span>
            </>
          )}
        </span>
      </button>
    </div>
  );
}
