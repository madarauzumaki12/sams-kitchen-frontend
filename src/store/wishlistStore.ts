import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistState {
  items: number[];
  toggleItem: (productId: number) => void;
  removeItem: (productId: number) => void;
  clearWishlist: () => void;
  getWishlistCount: () => number;
  isInWishlist: (productId: number) => boolean; // ADD THIS
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      toggleItem: (productId: number) => {
        const { items } = get();
        if (items.includes(productId)) {
          set({ items: items.filter(id => id !== productId) });
        } else {
          set({ items: [...items, productId] });
        }
      },

      removeItem: (productId: number) => {
        set({ items: get().items.filter(id => id !== productId) });
      },

      clearWishlist: () => set({ items: [] }),

      getWishlistCount: () => {
        return get().items.length;
      },

      // ADD isInWishlist HERE (before the closing bracket):
      isInWishlist: (productId: number) => {
        return get().items.includes(productId);
      },
    }),
    {
      name: 'sams-kitchen-wishlist',
      version: 1,
    }
  )
);