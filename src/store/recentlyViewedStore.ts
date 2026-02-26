import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface RecentlyViewedState {
  items: number[];
  addItem: (productId: number) => void;
  clearItems: () => void;
  getItems: () => number[];
}

const MAX_ITEMS = 10;

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (productId) => {
        const { items } = get();
        // Remove if already exists to move to front
        const filtered = items.filter(id => id !== productId);
        // Add to front and limit to MAX_ITEMS
        const newItems = [productId, ...filtered].slice(0, MAX_ITEMS);
        set({ items: newItems });
      },

      clearItems: () => set({ items: [] }),

      getItems: () => get().items,
    }),
    {
      name: 'sams-kitchen-recently-viewed',
      version: 1,
    }
  )
);
