import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useLoadoutStore } from '@/store/useLoadoutStore';
import { GAME_DATA, Item, PlayerClass } from '@/lib/data';
import { X, Ban, RotateCcw, Search } from 'lucide-react';
import { clsx } from 'clsx';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type FilterTab = 'All' | PlayerClass;

const CLASS_ORDER: PlayerClass[] = ['Light', 'Medium', 'Heavy'];

export function FilterModal({ isOpen, onClose }: FilterModalProps) {
  const excludedItemIds = useLoadoutStore((state) => state.excludedItemIds);
  const toggleExcludeItem = useLoadoutStore((state) => state.toggleExcludeItem);
  const clearExclusions = useLoadoutStore((state) => state.clearExclusions);

  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filterBySearch = (items: Item[]) => {
    if (!normalizedQuery) return items;
    return items.filter(item => item.name.toLowerCase().includes(normalizedQuery));
  };

  const renderItemGrid = (title: string, items: Item[]) => {
    const filtered = filterBySearch(items);
    if (filtered.length === 0) return null;

    return (
      <div className="mb-4 sm:mb-5 last:mb-0">
        <h4 className="text-[#535353] font-bold tracking-widest uppercase text-[11px] sm:text-xs mb-2 border-b-2 border-[#dadada] pb-1">
          {title}
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5 sm:gap-2">
          {filtered.map((item) => {
            const isExcluded = excludedItemIds.includes(item.id);
            return (
              <button
                key={item.id}
                onClick={() => toggleExcludeItem(item.id)}
                className={clsx(
                  "relative p-2 text-xs md:text-sm border-2 transition-all flex items-center justify-between text-left gap-2 cursor-pointer",
                  isExcluded 
                    ? "border-[#535353] bg-[#dadada] text-[#757575] line-through opacity-75" 
                    : "border-[#535353] bg-white hover:bg-[#535353] hover:text-white text-[#535353] shadow-[2px_2px_0_0_#535353] active:translate-y-0.5 active:shadow-none"
                )}
              >
                <div className="flex items-center gap-2 truncate pr-1">
                  {item.icon && (
                    <div className="relative w-5 h-6 overflow-hidden shrink-0 border border-[#535353] bg-[#efefee]">
                      <Image src={item.icon} alt={item.name} fill className="object-cover" sizes="20px" />
                    </div>
                  )}
                  <span className="truncate font-bold">{item.name}</span>
                </div>
                {isExcluded && <Ban className="w-4 h-4 text-[#535353] flex-shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const visibleClasses = activeTab === 'All' ? CLASS_ORDER : [activeTab];

  const getClassExcludedCount = (cls: PlayerClass) => {
    const data = GAME_DATA[cls];
    const allIds = new Set([
      ...data.weapons.map(i => i.id),
      ...data.specializations.map(i => i.id),
      ...data.gadgets.map(i => i.id),
    ]);
    return excludedItemIds.filter(id => allIds.has(id)).length;
  };

  const totalValidExcluded = CLASS_ORDER.reduce((sum, cls) => sum + getClassExcludedCount(cls), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#535353]/50 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="relative w-full max-w-4xl max-h-[90dvh] flex flex-col bg-[#efefee] border-2 border-[#535353] shadow-[8px_8px_0_0_#535353] overflow-hidden"
          >
            {/* Header */}
            <div className="p-3.5 sm:p-4 md:p-5 border-b-2 border-[#535353] flex justify-between items-center bg-white gap-3">
              <div>
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold uppercase text-[#535353] tracking-tight">
                  Customize Filters
                </h2>
                <p className="text-[10px] sm:text-xs text-[#757575] uppercase tracking-wider">
                  Exclude any weapons, specializations, or gadgets across all classes
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 border-2 border-[#535353] bg-[#efefee] hover:bg-[#535353] hover:text-white transition-colors text-[#535353] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filter Controls Bar */}
            <div className="px-3.5 sm:px-4 md:px-6 py-3 border-b-2 border-[#535353] bg-[#efefee] flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center">
              <div className="flex flex-wrap gap-1.5">
                {(['All', 'Light', 'Medium', 'Heavy'] as FilterTab[]).map((tab) => {
                  const isActive = activeTab === tab;
                  const count = tab === 'All' ? totalValidExcluded : getClassExcludedCount(tab);
                  return (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={clsx(
                        "px-3 py-1.5 text-xs font-bold uppercase tracking-wider border-2 border-[#535353] transition-all cursor-pointer flex items-center gap-1.5",
                        isActive
                          ? "bg-[#535353] text-white"
                          : "bg-white text-[#535353] hover:bg-[#dadada]"
                      )}
                    >
                      <span>{tab === 'All' ? 'All Classes' : tab}</span>
                      {count > 0 && (
                        <span className={clsx(
                          "px-1.5 py-0.2 text-[10px] font-bold",
                          isActive ? "bg-white text-[#535353]" : "bg-[#535353] text-white"
                        )}>
                          {count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="relative flex-1 sm:max-w-[220px]">
                <Search className="w-3.5 h-3.5 text-[#757575] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search items..."
                  className="w-full bg-white border-2 border-[#535353] pl-8 pr-3 py-1.5 text-xs text-[#535353] placeholder:text-[#9e9e9e] focus:outline-none focus:bg-[#f7f7f6]"
                />
              </div>
            </div>

            {/* Body */}
            <div className="p-3.5 sm:p-4 md:p-6 overflow-y-auto flex-1 space-y-6 bg-[#efefee]">
              {visibleClasses.map((cls) => {
                const classData = GAME_DATA[cls];
                const weaponsMatch = filterBySearch(classData.weapons);
                const specsMatch = filterBySearch(classData.specializations);
                const gadgetsMatch = filterBySearch(classData.gadgets);

                if (weaponsMatch.length === 0 && specsMatch.length === 0 && gadgetsMatch.length === 0) {
                  return null;
                }

                const excludedCount = getClassExcludedCount(cls);

                return (
                  <section
                    key={cls}
                    className="p-3.5 sm:p-4 md:p-5 border-2 border-[#535353] bg-white shadow-[4px_4px_0_0_#535353]"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm sm:text-base md:text-lg font-bold uppercase tracking-widest bg-[#535353] text-white px-2.5 py-0.5">
                        {cls} Build
                      </h3>
                      {excludedCount > 0 && (
                        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#535353] bg-[#dadada] border border-[#535353] px-2.5 py-0.5">
                          {excludedCount} Excluded
                        </span>
                      )}
                    </div>

                    {renderItemGrid('Weapons', classData.weapons)}
                    {renderItemGrid('Specializations', classData.specializations)}
                    {renderItemGrid('Gadgets', classData.gadgets)}
                  </section>
                );
              })}
            </div>
            
            {/* Footer */}
            <div className="p-3.5 sm:p-4 border-t-2 border-[#535353] bg-white flex justify-between items-center gap-3">
              <div>
                {totalValidExcluded > 0 && (
                  <button
                    onClick={clearExclusions}
                    className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#535353] hover:bg-[#535353] hover:text-white border-2 border-[#535353] bg-[#efefee] transition-colors px-3 py-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset ({totalValidExcluded})
                  </button>
                )}
              </div>
              <button
                onClick={onClose}
                className="px-6 py-2 bg-[#535353] text-white font-bold uppercase tracking-wider border-2 border-[#535353] shadow-[3px_3px_0_0_#2b2b2b] hover:bg-[#3f3f3f] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
              >
                Done
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
