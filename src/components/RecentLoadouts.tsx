import React from 'react';
import Image from 'next/image';
import { useLoadoutStore } from '@/store/useLoadoutStore';
import { motion, AnimatePresence } from 'framer-motion';

export function RecentLoadouts() {
  const history = useLoadoutStore((state) => state.history);

  if (history.length === 0) return null;

  return (
    <div className="w-full max-w-5xl mt-12 mb-8">
      <div className="flex items-center justify-between mb-4 px-2">
        <h3 className="text-xs md:text-sm font-bold uppercase tracking-widest text-white/50">
          Recent Loadouts
        </h3>
        <span className="text-[10px] md:text-xs text-gray-500 font-semibold uppercase tracking-wider">
          Last {history.length} Rolls
        </span>
      </div>
      
      <div className="flex flex-col gap-2">
        <AnimatePresence>
          {history.map((loadout, index) => (
            <motion.div
              key={loadout.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="group relative bg-black/60 border border-white/10 rounded-xl p-3 md:p-4 hover:border-white/20 transition-all overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-3 md:gap-4 shadow-lg backdrop-blur-md"
            >
              {/* Class Background indicator */}
              <div 
                className={`absolute inset-y-0 left-0 w-1.5 opacity-70 group-hover:opacity-100 transition-opacity ${
                  loadout.playerClass === 'Light' ? 'bg-cyan shadow-[0_0_10px_rgba(0,255,255,0.8)]' :
                  loadout.playerClass === 'Medium' ? 'bg-pink shadow-[0_0_10px_rgba(255,0,85,0.8)]' :
                  'bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.8)]'
                }`}
              />

              {/* Class & Main Items */}
              <div className="flex items-center gap-3 md:gap-4 pl-3">
                <span className={`text-xs md:text-sm font-black uppercase tracking-wider px-2 py-0.5 rounded border ${
                  loadout.playerClass === 'Light' ? 'text-cyan bg-cyan/10 border-cyan/30' :
                  loadout.playerClass === 'Medium' ? 'text-pink bg-pink/10 border-pink/30' :
                  'text-yellow-400 bg-yellow-400/10 border-yellow-400/30'
                }`}>
                  {loadout.playerClass}
                </span>
                
                <div className="flex items-center gap-2 md:gap-3">
                  <div className="flex items-center gap-1.5">
                    {loadout.specialization.icon && (
                      <div className="relative w-5 h-6 rounded overflow-hidden border border-white/20 shrink-0">
                        <Image src={loadout.specialization.icon} alt={loadout.specialization.name} fill className="object-cover" sizes="20px" />
                      </div>
                    )}
                    <span className="text-white/90 text-xs md:text-sm font-bold truncate max-w-[110px] md:max-w-none">
                      {loadout.specialization.name}
                    </span>
                  </div>

                  <span className="text-white/20 text-xs">•</span>

                  <div className="flex items-center gap-1.5">
                    {loadout.weapon.icon && (
                      <div className="relative w-5 h-6 rounded overflow-hidden border border-white/20 shrink-0">
                        <Image src={loadout.weapon.icon} alt={loadout.weapon.name} fill className="object-cover" sizes="20px" />
                      </div>
                    )}
                    <span className="text-white text-xs md:text-sm font-bold truncate max-w-[120px] md:max-w-none">
                      {loadout.weapon.name}
                    </span>
                  </div>
                </div>
              </div>

              {/* Gadgets */}
              <div className="flex items-center gap-2 pl-3 md:pl-0 w-full md:w-auto overflow-x-auto">
                {loadout.gadgets.map((gadget, i) => (
                  <div key={`${loadout.id}-g-${i}`} className="flex items-center gap-1.5 bg-white/5 rounded-lg px-2.5 py-1 border border-white/5 shrink-0">
                    {gadget.icon && (
                      <div className="relative w-4 h-5 rounded overflow-hidden border border-white/10 shrink-0">
                        <Image src={gadget.icon} alt={gadget.name} fill className="object-cover" sizes="16px" />
                      </div>
                    )}
                    <span className="text-white/70 text-[10px] md:text-xs font-semibold truncate max-w-[90px] md:max-w-none">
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

