import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Item, GAME_DATA, PlayerClass } from '@/lib/data';
import { useLoadoutStore } from '@/store/useLoadoutStore';
import { Shield, Crosshair, Wrench } from 'lucide-react';

interface SlotCardProps {
  label: string;
  item: Item | null;
}

export function SlotCard({ label, item }: SlotCardProps) {
  const isRolling = useLoadoutStore((state) => state.isRolling);
  const selectedClass = useLoadoutStore((state) => state.selectedClass);

  const getIcon = (type?: string) => {
    switch (type) {
      case 'weapon':
        return <Crosshair className="w-6 h-6 md:w-8 md:h-8 text-cyan" />;
      case 'specialization':
        return <Shield className="w-6 h-6 md:w-8 md:h-8 text-pink" />;
      case 'gadget':
        return <Wrench className="w-6 h-6 md:w-8 md:h-8 text-gray-400" />;
      default:
        return <Crosshair className="w-6 h-6 md:w-8 md:h-8 text-gray-600" />;
    }
  };

  const getBadgeStyle = (lbl: string) => {
    if (lbl.includes('Specialization')) {
      return 'text-pink bg-pink/10 border-pink/30 shadow-[0_0_10px_rgba(255,0,85,0.15)]';
    }
    if (lbl.includes('Weapon')) {
      return 'text-cyan bg-cyan/10 border-cyan/30 shadow-[0_0_10px_rgba(0,255,255,0.15)]';
    }
    return 'text-amber-400 bg-amber-400/10 border-amber-400/30 shadow-[0_0_10px_rgba(251,191,36,0.15)]';
  };

  return (
    <div className="flex flex-col gap-2 w-full h-full">
      <div className="flex justify-center">
        <span className={`text-[10px] md:text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${getBadgeStyle(label)}`}>
          {label}
        </span>
      </div>
      <motion.div 
        className="glass rounded-2xl p-3 md:p-5 flex flex-col items-center justify-between min-h-[9rem] md:min-h-[14rem] relative overflow-hidden group w-full border border-white/10 hover:border-cyan/50 hover:shadow-[0_0_35px_rgba(0,255,255,0.25)] transition-all duration-300 bg-gradient-to-b from-white/[0.04] to-transparent"
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <AnimatePresence mode="popLayout">
          {isRolling ? (
            <motion.div
              key="rolling"
              initial={{ y: 20, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.1, ease: "easeOut" }}
              className="flex flex-col items-center gap-2 md:gap-3 w-full h-full justify-center"
            >
               <SpinningContent selectedClass={selectedClass} label={label} getIcon={getIcon} />
            </motion.div>
          ) : item ? (
            <motion.div
              key={item.id}
              initial={{ y: 40, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, type: "spring", bounce: 0.3 }}
              className="flex flex-col items-center gap-2 md:gap-3 w-full h-full justify-center"
            >
              {item.icon ? (
                <div className="relative w-16 h-20 md:w-20 md:h-25 rounded-xl overflow-hidden border border-white/20 group-hover:border-cyan/60 shadow-lg group-hover:shadow-[0_0_20px_rgba(0,255,255,0.3)] transition-all duration-300 shrink-0">
                  <Image
                    src={item.icon}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 64px, 80px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/10 pointer-events-none" />
                </div>
              ) : (
                <div className="p-3 md:p-4 rounded-xl bg-white/5 border border-white/10 group-hover:border-pink/50 transition-colors shrink-0">
                  {getIcon(item.type)}
                </div>
              )}
              <div className="text-center w-full px-1 overflow-hidden flex flex-col items-center justify-end mt-auto h-auto">
                <h3 
                  className="font-black text-sm md:text-base text-white truncate w-full block leading-tight tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" 
                  title={item.name}
                >
                  {item.name}
                </h3>
                <p className="text-[9px] md:text-[11px] text-gray-400 uppercase tracking-widest mt-1 truncate w-full block font-semibold">
                  {item.type}
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center text-gray-500 h-full w-full py-4"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl border border-dashed border-white/15 flex items-center justify-center text-xl md:text-2xl text-gray-500 mb-2 group-hover:border-pink/40 group-hover:text-pink/60 transition-colors animate-pulse">
                ?
              </div>
              <div className="text-[9px] md:text-[11px] uppercase tracking-widest text-center mt-auto font-bold text-gray-500">
                Awaiting Roll
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cyberpunk accent lines */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-pink/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </motion.div>
    </div>
  );
}

// Sub-component specifically to handle the fast interval state changes strictly within itself
// This fixes cascading render errors since it's mounted/unmounted purely by the parent's `isRolling` state
function SpinningContent({ selectedClass, label, getIcon }: { selectedClass: PlayerClass, label: string, getIcon: (type?: string) => React.ReactNode }) {
  const excludedItemIds = useLoadoutStore((state) => state.excludedItemIds);

  const getValidItems = React.useCallback(() => {
    let items: Item[] = [];
    if (label.includes('Weapon')) {
      items = GAME_DATA[selectedClass].weapons;
    } else if (label.includes('Specialization')) {
      items = GAME_DATA[selectedClass].specializations;
    } else {
      items = GAME_DATA[selectedClass].gadgets;
    }
    const filtered = items.filter(item => !excludedItemIds.includes(item.id));
    return filtered.length > 0 ? filtered : items; // Fallback if all excluded
  }, [label, selectedClass, excludedItemIds]);

  const [spinItem, setSpinItem] = useState<Item>(() => {
    const validItems = getValidItems();
    return validItems[Math.floor(Math.random() * validItems.length)];
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const validItems = getValidItems();
      setSpinItem(validItems[Math.floor(Math.random() * validItems.length)]);
    }, 55);

    return () => clearInterval(interval);
  }, [getValidItems]);

  return (
    <>
      {spinItem.icon ? (
        <div className="relative w-16 h-20 md:w-20 md:h-25 rounded-xl overflow-hidden border border-white/20 blur-[0.5px] transition-all shrink-0">
          <Image
            src={spinItem.icon}
            alt={spinItem.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 64px, 80px"
          />
        </div>
      ) : (
        <div className="p-2 md:p-3 rounded-full bg-white/5 border border-white/10 transition-colors shrink-0 blur-[1px]">
          {getIcon(spinItem.type)}
        </div>
      )}
      <div className="text-center w-full px-1 overflow-hidden flex flex-col items-center justify-end mt-auto h-auto blur-[1px]">
        <h3 className="font-bold text-sm md:text-lg text-white/70 truncate w-full block leading-tight">
          {spinItem.name}
        </h3>
        <p className="text-[9px] md:text-xs text-gray-500 uppercase tracking-wider mt-1 md:mt-2 truncate w-full block leading-none">
          {spinItem.type}
        </p>
      </div>
    </>
  );
}
