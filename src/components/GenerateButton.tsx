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
    <div className="flex justify-center mt-6 sm:mt-8 mb-6 sm:mb-8 relative w-full sm:w-auto">
      <button
        onClick={handleGenerate}
        disabled={isRolling || isInvalid}
        className={`cyber-button group relative w-full max-w-xs sm:w-auto sm:max-w-none px-8 py-3.5 sm:px-14 sm:py-4 font-bold text-lg sm:text-2xl uppercase tracking-[0.18em] sm:tracking-[0.22em] overflow-hidden transition-all duration-150 cursor-pointer flex items-center justify-center border-2 border-[#535353]
          ${isInvalid 
            ? 'bg-[#dadada] text-[#757575] cursor-not-allowed opacity-70'
            : isRolling 
              ? 'bg-[#757575] text-white cursor-not-allowed translate-y-1 shadow-none' 
              : 'bg-[#535353] text-white hover:bg-[#3f3f3f]'
          }`}
      >
        <span className="relative z-10 flex items-center justify-center gap-3 sm:gap-4">
          {isInvalid ? (
            <>
              <span className="text-lg sm:text-xl">!</span>
              <span>Too Many Exclusions</span>
            </>
          ) : isRolling ? (
            <>
              <div className="relative w-6 h-6 sm:w-8 sm:h-8 animate-spin shrink-0">
                <Image src="/web.p.png" alt="Logo" fill sizes="32px" className="object-contain brightness-0 invert" />
              </div>
              <span>ROLLING...</span>
            </>
          ) : (
            <>
              <div className="relative w-6 h-6 sm:w-8 sm:h-8 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-200 shrink-0">
                <Image src="/web.p.png" alt="Logo" fill sizes="32px" className="object-contain brightness-0 invert" />
              </div>
              <span>RANDOM</span>
            </>
          )}
        </span>
      </button>
    </div>
  );
}
