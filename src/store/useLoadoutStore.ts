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



// Cryptographically secure random number between [0, 1)
function getCryptoRandom(): number {
  if (typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues) {
    const buffer = new Uint32Array(1);
    window.crypto.getRandomValues(buffer);
    return buffer[0] / (0xffffffff + 1);
  }
  return Math.random();
}

// Fisher-Yates shuffle with cryptographic entropy
function cryptoShuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(getCryptoRandom() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Get item IDs from the immediately preceding loadout only (to avoid repetitive consecutive rolls without starving the pool)
function getLastLoadoutItemIds(history: Loadout[]): Set<string> {
  const ids = new Set<string>();
  if (history.length > 0) {
    const last = history[0];
    ids.add(last.weapon.id);
    ids.add(last.specialization.id);
    last.gadgets.forEach(g => ids.add(g.id));
  }
  return ids;
}

// True high-entropy random selection with gentle repetition dampening
function getRandomItem(items: Item[], lastItemIds: Set<string>): Item {
  if (items.length === 0) return items[0];
  if (items.length === 1) return items[0];

  const pool = cryptoShuffle(items);
  let totalWeight = 0;
  const weighted = pool.map(item => {
    // Only 40% dampening on the immediate previous roll so items can genuinely re-appear naturally
    const weight = lastItemIds.has(item.id) ? 0.6 : 1.0;
    totalWeight += weight;
    return { item, weight };
  });

  let r = getCryptoRandom() * totalWeight;
  for (const { item, weight } of weighted) {
    r -= weight;
    if (r <= 0) {
      return item;
    }
  }
  return pool[0];
}

// Pick 3 completely unique, fairly distributed gadgets
function getRandomGadgets(items: Item[], lastItemIds: Set<string>): [Item, Item, Item] {
  const selectedGadgets: Item[] = [];
  let availableItems = cryptoShuffle(items);

  for (let i = 0; i < 3 && availableItems.length > 0; i++) {
    const selected = getRandomItem(availableItems, lastItemIds);
    selectedGadgets.push(selected);
    availableItems = availableItems.filter(item => item.id !== selected.id);
  }

  return selectedGadgets as [Item, Item, Item];
}

export const useLoadoutStore = create<LoadoutState>()(
  persist(
    (set, get) => ({
      selectedClass: 'Medium',
      currentLoadout: null,
      history: [],
      isRolling: false,
      excludedItemIds: [],
      totalGenerations: 0,

  setClass: (playerClass) => set({ selectedClass: playerClass }),
  
  setIsRolling: (isRolling) => set({ isRolling }),

  toggleExcludeItem: (itemId) => set((state) => ({
    excludedItemIds: state.excludedItemIds.includes(itemId)
      ? state.excludedItemIds.filter(id => id !== itemId)
      : [...state.excludedItemIds, itemId]
  })),

  generateLoadout: () => {
    const { history, excludedItemIds } = get();
    
    const validClasses = getValidClasses(excludedItemIds);
    if (validClasses.length === 0) {
      return; // Safe guard
    }
    
    // Pick class with cryptographic randomness among valid classes
    const shuffledClasses = cryptoShuffle(validClasses);
    const randomClass = shuffledClasses[0];
    
    set({ selectedClass: randomClass });
    const classData = GAME_DATA[randomClass];

    const validSpecs = classData.specializations.filter(s => !excludedItemIds.includes(s.id));
    const validWeapons = classData.weapons.filter(w => !excludedItemIds.includes(w.id));
    const validGadgets = classData.gadgets.filter(g => !excludedItemIds.includes(g.id));

    const lastItemIds = getLastLoadoutItemIds(history);

    // Pick truly random items with high-entropy cryptographic distribution
    const randomSpec = getRandomItem(validSpecs, lastItemIds);
    const randomWeapon = getRandomItem(validWeapons, lastItemIds);
    const randomGadgets = getRandomGadgets(validGadgets, lastItemIds);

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
      history: [newLoadout, ...state.history].slice(0, 5), // Keep only last 5
      totalGenerations: state.totalGenerations + 1, // Optimistic UI update
    }));

    // Hit the global counter API
    fetch(`https://api.counterapi.dev/v1/thefinals-random-loadout/generations/up?t=${Date.now()}`, { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data.count === 'number') {
          set({ totalGenerations: data.count });
        }
      })
      .catch((err) => console.error('Failed to update global counter', err));
  },

  fetchGlobalGenerations: async () => {
    try {
      const res = await fetch(`https://api.counterapi.dev/v1/thefinals-random-loadout/generations?t=${Date.now()}`, { cache: 'no-store' });
      const data = await res.json();
      if (data && typeof data.count === 'number') {
        set({ totalGenerations: data.count });
      }
    } catch (err) {
      console.error('Failed to fetch global counter', err);
    }
  },

  clearHistory: () => set({ history: [] }),
    }),
    {
      name: 'loadout-storage',
      partialize: (state) => ({ totalGenerations: state.totalGenerations }), // Only persist totalGenerations
    }
  )
);
