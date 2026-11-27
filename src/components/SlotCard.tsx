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
        return <Crosshair className="w-6 h-6 md:w-8 md:h-8 text-[#535353]" />;
      case 'specialization':
        return <Shield className="w-6 h-6 md:w-8 md:h-8 text-[#535353]" />;
      case 'gadget':
        return <Wrench className="w-6 h-6 md:w-8 md:h-8 text-[#757575]" />;
      default:
        return <Crosshair className="w-6 h-6 md:w-8 md:h-8 text-[#9e9e9e]" />;
    }
  };

  const getBadgeStyle = (lbl: string) => {
    if (lbl.includes('Specialization') || lbl.includes('Weapon')) {
      return 'bg-[#535353] text-white border-2 border-[#535353]';
    }
    return 'bg-[#efefee] text-[#535353] border-2 border-[#535353]';
  };

  return (
    <div className="flex flex-col gap-1.5 sm:gap-2 w-full h-full">
      <div className="flex justify-center">
        <span className={`text-[9px] sm:text-[10px] md:text-xs font-bold uppercase tracking-wider px-2 py-0.5 ${getBadgeStyle(label)}`}>
          {label}
        </span>
      </div>
      <motion.div 
        className="bg-white border-2 border-[#535353] shadow-[4px_4px_0_0_#535353] p-2.5 sm:p-3 md:p-4 flex flex-col items-center justify-between min-h-[8.5rem] sm:min-h-[10.5rem] md:min-h-[13.5rem] relative overflow-hidden group w-full hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#535353] transition-all duration-150"
        whileHover={{ y: -2 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        <AnimatePresence mode="popLayout">
          {isRolling ? (
            <motion.div
              key="rolling"
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.08, ease: "easeOut" }}
              className="flex flex-col items-center gap-1.5 sm:gap-2 md:gap-3 w-full h-full justify-center"
            >
               <SpinningContent selectedClass={selectedClass} label={label} getIcon={getIcon} />
            </motion.div>
          ) : item ? (
            <motion.div
              key={item.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.25, type: "spring", bounce: 0.2 }}
              className="flex flex-col items-center gap-1.5 sm:gap-2 md:gap-3 w-full h-full justify-center"
            >
              {item.icon ? (
                <div className="relative w-14 h-[70px] sm:w-16 sm:h-20 md:w-20 md:h-25 overflow-hidden border-2 border-[#535353] bg-[#efefee] shrink-0">
                  <Image
                    src={item.icon}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 56px, (max-width: 768px) 64px, 80px"
                  />
                </div>
              ) : (
                <div className="p-2.5 sm:p-3 md:p-4 bg-[#efefee] border-2 border-[#535353] shrink-0">
                  {getIcon(item.type)}
                </div>
              )}
              <div className="text-center w-full px-1 overflow-hidden flex flex-col items-center justify-end mt-auto h-auto">
                <h3 
                  className="font-bold text-xs sm:text-sm md:text-base text-[#535353] truncate w-full block leading-tight" 
                  title={item.name}
                >
                  {item.name}
                </h3>
                <p className="text-[8px] sm:text-[9px] md:text-[10px] text-[#888888] uppercase tracking-widest mt-0.5 sm:mt-1 truncate w-full block">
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
              className="flex flex-col items-center justify-center text-[#757575] h-full w-full py-2 sm:py-4"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 border-2 border-dashed border-[#bdbdbd] bg-[#efefee]/60 flex items-center justify-center text-lg sm:text-xl md:text-2xl text-[#535353] mb-1.5 sm:mb-2 group-hover:border-[#535353] transition-colors">
                ?
              </div>
              <div className="text-[8px] sm:text-[9px] md:text-[10px] uppercase tracking-widest text-center mt-auto font-bold text-[#888888]">
                Awaiting Roll
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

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
    return filtered.length > 0 ? filtered : items;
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
        <div className="relative w-14 h-[70px] sm:w-16 sm:h-20 md:w-20 md:h-25 overflow-hidden border-2 border-[#535353] opacity-80 shrink-0">
          <Image
            src={spinItem.icon}
            alt={spinItem.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 56px, (max-width: 768px) 64px, 80px"
          />
        </div>
      ) : (
        <div className="p-2.5 sm:p-3 bg-[#efefee] border-2 border-[#535353] shrink-0 opacity-80">
          {getIcon(spinItem.type)}
        </div>
      )}
      <div className="text-center w-full px-1 overflow-hidden flex flex-col items-center justify-end mt-auto h-auto opacity-75">
        <h3 className="font-bold text-xs sm:text-sm md:text-base text-[#535353] truncate w-full block leading-tight">
          {spinItem.name}
        </h3>
        <p className="text-[8px] sm:text-[9px] md:text-[10px] text-[#888888] uppercase tracking-widest mt-0.5 sm:mt-1 truncate w-full block leading-none">
          {spinItem.type}
        </p>
      </div>
    </>
  );
}
