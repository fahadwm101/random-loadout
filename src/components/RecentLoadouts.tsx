import React from 'react';
import Image from 'next/image';
import { useLoadoutStore } from '@/store/useLoadoutStore';
import { motion, AnimatePresence } from 'framer-motion';

export function RecentLoadouts() {
  const history = useLoadoutStore((state) => state.history);

  if (history.length === 0) return null;

  return (
    <div className="w-full max-w-5xl mt-8 sm:mt-10 mb-8">
      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="text-xs md:text-sm font-bold uppercase tracking-widest text-[#535353]">
          Recent Loadouts
        </h3>
        <span className="text-[10px] md:text-xs text-[#757575] font-bold uppercase tracking-wider bg-white border border-[#535353] px-2 py-0.5">
          Last {history.length} Rolls
        </span>
      </div>
      
      <div className="flex flex-col gap-2.5">
        <AnimatePresence>
          {history.map((loadout, index) => (
            <motion.div
              key={loadout.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, delay: index * 0.04 }}
              className="group relative bg-white border-2 border-[#535353] shadow-[3px_3px_0_0_#535353] p-3 md:p-4 hover:bg-[#f7f7f6] transition-colors overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-3 md:gap-4"
            >
              {/* Retro left bar indicator */}
              <div className="absolute inset-y-0 left-0 w-1.5 bg-[#535353] opacity-80 group-hover:opacity-100 transition-opacity" />

              {/* Class & Main Items */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 md:gap-4 pl-2.5 sm:pl-3 w-full md:w-auto">
                <span className="text-[10px] sm:text-xs md:text-sm font-bold uppercase tracking-wider px-2 py-0.5 bg-[#535353] text-white shrink-0">
                  {loadout.playerClass}
                </span>
                
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 min-w-0">
                    {loadout.specialization.icon && (
                      <div className="relative w-4 h-5 sm:w-5 sm:h-6 overflow-hidden border border-[#535353] shrink-0">
                        <Image src={loadout.specialization.icon} alt={loadout.specialization.name} fill className="object-cover" sizes="20px" />
                      </div>
                    )}
                    <span className="text-[#535353] text-xs md:text-sm font-bold truncate">
                      {loadout.specialization.name}
                    </span>
                  </div>

                  <span className="text-[#9e9e9e] text-xs">•</span>

                  <div className="flex items-center gap-1.5 min-w-0">
                    {loadout.weapon.icon && (
                      <div className="relative w-4 h-5 sm:w-5 sm:h-6 overflow-hidden border border-[#535353] shrink-0">
                        <Image src={loadout.weapon.icon} alt={loadout.weapon.name} fill className="object-cover" sizes="20px" />
                      </div>
                    )}
                    <span className="text-[#2c2c2c] text-xs md:text-sm font-bold truncate">
                      {loadout.weapon.name}
                    </span>
                  </div>
                </div>
              </div>

              {/* Gadgets */}
              <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-1.5 sm:gap-2 pl-2.5 sm:pl-3 md:pl-0 w-full md:w-auto">
                {loadout.gadgets.map((gadget, i) => (
                  <div key={`${loadout.id}-g-${i}`} className="flex items-center gap-1 sm:gap-1.5 bg-[#efefee] px-2 py-1 border border-[#535353] min-w-0">
                    {gadget.icon && (
                      <div className="relative w-3.5 h-4 sm:w-4 sm:h-5 overflow-hidden border border-[#535353]/60 shrink-0">
                        <Image src={gadget.icon} alt={gadget.name} fill className="object-cover" sizes="16px" />
                      </div>
                    )}
                    <span className="text-[#535353] text-[10px] md:text-xs font-medium truncate">
                      {gadget.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
