import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GAME_DATA, Item, PlayerClass } from '@/lib/data';

export interface Loadout {
  id: string;
  playerClass: PlayerClass;
  specialization: Item;
  weapon: Item;
  gadgets: [Item, Item, Item];
  timestamp: number;
}

interface LoadoutState {
  selectedClass: PlayerClass;
  currentLoadout: Loadout | null;
  history: Loadout[];
  isRolling: boolean;
  totalGenerations: number;
  setClass: (playerClass: PlayerClass) => void;
  generateLoadout: () => void;
  fetchGlobalGenerations: () => Promise<void>;
  clearHistory: () => void;
  setIsRolling: (rolling: boolean) => void;
  excludedItemIds: string[];
  toggleExcludeItem: (itemId: string) => void;
  clearExclusions: () => void;
}

export function getValidClasses(excludedItemIds: string[]): PlayerClass[] {
  const classes: PlayerClass[] = ['Light', 'Medium', 'Heavy'];
  return classes.filter(cls => {
    const data = GAME_DATA[cls];
    const validWeapons = data.weapons.filter(w => !excludedItemIds.includes(w.id));
    const validSpecs = data.specializations.filter(s => !excludedItemIds.includes(s.id));
    const validGadgets = data.gadgets.filter(g => !excludedItemIds.includes(g.id));
    return validWeapons.length >= 1 && validSpecs.length >= 1 && validGadgets.length >= 3;
  });
}



const HISTORY_LIMIT = 7;

// Cryptographically secure random number between [0, 1)
function getCryptoRandom(): number {
  if (typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues) {
    const buffer = new Uint32Array(1);
    window.crypto.getRandomValues(buffer);
    return buffer[0] / (0xffffffff + 1);
  }
  return Math.random();
}

// Fisher-Yates shuffle with cryptographic entropy (multi-pass for extra mixing)
function cryptoShuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let pass = 0; pass < 2; pass++) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(getCryptoRandom() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  return arr;
}

// Pick class with cryptographic randomness while avoiding streaks across recent rolls
function pickRandomClass(validClasses: PlayerClass[], history: Loadout[]): PlayerClass {
  if (validClasses.length === 1) return validClasses[0];

  const recent = history.slice(0, HISTORY_LIMIT);
  // Prevent 3 identical classes in a row if other classes are available
  let candidateClasses = validClasses;
  if (recent.length >= 2 && recent[0].playerClass === recent[1].playerClass) {
    const others = validClasses.filter(c => c !== recent[0].playerClass);
    if (others.length > 0) candidateClasses = others;
  }

  const counts = new Map<PlayerClass, number>();
  candidateClasses.forEach(c => counts.set(c, 0));
  recent.forEach(h => {
    if (counts.has(h.playerClass)) {
      counts.set(h.playerClass, (counts.get(h.playerClass) ?? 0) + 1);
    }
  });

  const shuffled = cryptoShuffle(candidateClasses);
  let totalWeight = 0;
  const weighted = shuffled.map(cls => {
    const count = counts.get(cls) ?? 0;
    const weight = 1 / (1 + count * 0.6);
    totalWeight += weight;
    return { cls, weight };
  });

  let r = getCryptoRandom() * totalWeight;
  for (const { cls, weight } of weighted) {
    r -= weight;
    if (r <= 0) return cls;
  }
  return shuffled[0];
}

// Pick `count` unique items while strictly avoiding items from the last 7 loadouts whenever available.
// If fewer than `count` completely fresh items exist (e.g., only 4 specializations per class or heavy exclusions),
// gradually relax the lookback window from 6 down to 0 so the most recent rolls are still avoided first.
function pickNonRepeatingItems(
  validItems: Item[],
  count: number,
  recentLoadouts: Loadout[],
  getKeysFromLoadout: (loadout: Loadout) => string[]
): Item[] {
  const selected: Item[] = [];
  const selectedNames = new Set<string>();

  for (let windowSize = recentLoadouts.length; windowSize >= 0 && selected.length < count; windowSize--) {
    const usedKeys = new Set<string>();
    for (let i = 0; i < windowSize; i++) {
      getKeysFromLoadout(recentLoadouts[i]).forEach(k => usedKeys.add(k));
    }

    const candidates = cryptoShuffle(
      validItems.filter(item => !selectedNames.has(item.name) && !usedKeys.has(item.name))
    );

    for (const item of candidates) {
      if (selected.length >= count) break;
      selected.push(item);
      selectedNames.add(item.name);
    }
  }

  return selected;
}

const INITIAL_GLOBAL_COUNT = 4670;
const COUNTER_KEY = 'thefinals-random-loadout-aklol-v2';
const COUNTER_BASE_URL = 'https://countapi.mileshilliard.com/api/v1';

export const useLoadoutStore = create<LoadoutState>()(
  persist(
    (set, get) => ({
      selectedClass: 'Medium',
      currentLoadout: null,
      history: [],
      isRolling: false,
      excludedItemIds: [],
      totalGenerations: INITIAL_GLOBAL_COUNT,

  setClass: (playerClass) => set({ selectedClass: playerClass }),
  
  setIsRolling: (isRolling) => set({ isRolling }),

  toggleExcludeItem: (itemId) => set((state) => ({
    excludedItemIds: state.excludedItemIds.includes(itemId)
      ? state.excludedItemIds.filter(id => id !== itemId)
      : [...state.excludedItemIds, itemId]
  })),

  clearExclusions: () => set({ excludedItemIds: [] }),

  generateLoadout: () => {
    const { history, excludedItemIds } = get();
    
    const validClasses = getValidClasses(excludedItemIds);
    if (validClasses.length === 0) {
      return; // Safe guard
    }
    
    const recentHistory = history.slice(0, HISTORY_LIMIT);
    const randomClass = pickRandomClass(validClasses, recentHistory);
    
    set({ selectedClass: randomClass });
    const classData = GAME_DATA[randomClass];

    const validSpecs = classData.specializations.filter(s => !excludedItemIds.includes(s.id));
    const validWeapons = classData.weapons.filter(w => !excludedItemIds.includes(w.id));
    const validGadgets = classData.gadgets.filter(g => !excludedItemIds.includes(g.id));

    // Pick truly random items avoiding any repeat from the last 7 loadouts
    const [randomSpec] = pickNonRepeatingItems(validSpecs, 1, recentHistory, l => [l.specialization.name]);
    const [randomWeapon] = pickNonRepeatingItems(validWeapons, 1, recentHistory, l => [l.weapon.name]);
    const randomGadgets = pickNonRepeatingItems(
      validGadgets,
      3,
      recentHistory,
      l => l.gadgets.map(g => g.name)
    ) as [Item, Item, Item];

    const newLoadout: Loadout = {
      id: Math.random().toString(36).substring(2, 9),
      playerClass: randomClass,
      specialization: randomSpec,
      weapon: randomWeapon,
      gadgets: randomGadgets,
      timestamp: Date.now(),
    };

    set((state) => ({
      currentLoadout: newLoadout,
      history: [newLoadout, ...state.history].slice(0, HISTORY_LIMIT), // Keep last 7
      totalGenerations: state.totalGenerations + 1, // Optimistic UI update
    }));

    // Hit the shared global counter API
    fetch(`${COUNTER_BASE_URL}/hit/${COUNTER_KEY}?t=${Date.now()}`, { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        const count = Number(data?.value);
        if (!Number.isNaN(count) && count > 0) {
          set({ totalGenerations: count });
        }
      })
      .catch((err) => console.error('Failed to update global counter', err));
  },

  fetchGlobalGenerations: async () => {
    try {
      const res = await fetch(`${COUNTER_BASE_URL}/get/${COUNTER_KEY}?t=${Date.now()}`, { cache: 'no-store' });
      if (res.status === 404) {
        const initRes = await fetch(`${COUNTER_BASE_URL}/set/${COUNTER_KEY}?value=${INITIAL_GLOBAL_COUNT}`, { cache: 'no-store' });
        const initData = await initRes.json();
        const initCount = Number(initData?.value);
        if (!Number.isNaN(initCount)) {
          set({ totalGenerations: initCount });
        }
        return;
      }
      const data = await res.json();
      const count = Number(data?.value);
      if (!Number.isNaN(count) && count >= 0) {
        set({ totalGenerations: count });
      }
    } catch (err) {
      console.error('Failed to fetch global counter', err);
    }
  },

  clearHistory: () => set({ history: [] }),
    }),
    {
      name: 'loadout-storage',
      version: 2,
      migrate: (persistedState: unknown) => {
        const state = (persistedState as Partial<LoadoutState>) || {};
        return {
          ...state,
          totalGenerations: Math.max(state.totalGenerations ?? 0, INITIAL_GLOBAL_COUNT),
        };
      },
      partialize: (state) => ({
        totalGenerations: state.totalGenerations,
        excludedItemIds: state.excludedItemIds,
      }),
    }
  )
);
