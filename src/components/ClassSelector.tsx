import React from 'react';
import { PlayerClass } from '@/lib/data';
import { useLoadoutStore } from '@/store/useLoadoutStore';
import { clsx } from 'clsx';

export function ClassSelector() {
  const selectedClass = useLoadoutStore((state) => state.selectedClass);
  const setClass = useLoadoutStore((state) => state.setClass);
  const isRolling = useLoadoutStore((state) => state.isRolling);

  const classes: { id: PlayerClass; label: string }[] = [
    { id: 'Light', label: 'Light' },
    { id: 'Medium', label: 'Medium' },
    { id: 'Heavy', label: 'Heavy' }
  ];

  return (
    <div className="flex justify-center gap-2 sm:gap-3 mb-5 sm:mb-7 p-2 sm:p-3 bg-white border-2 border-[#535353] shadow-[4px_4px_0_0_#535353] w-full max-w-md sm:w-auto sm:max-w-none">
      {classes.map(({ id, label }) => {
        const isSelected = selectedClass === id;
        return (
          <button
            key={id}
            onClick={() => !isRolling && setClass(id)}
            disabled={isRolling}
            className={clsx(
              "relative flex-1 sm:flex-initial px-3 py-2 sm:px-7 sm:py-2.5 font-bold tracking-wider uppercase transition-all physical-button border-2 border-[#535353]",
              isRolling ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
              isSelected
                ? "bg-[#535353] text-white is-active"
                : "bg-[#efefee] text-[#535353] hover:bg-[#e2e2e0]"
            )}
          >
            <span className="relative z-10 text-xs sm:text-base md:text-lg font-bold">
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
