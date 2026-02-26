import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product, Deal, Bundle } from '@/types';

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity?: number, variant?: 'single' | 'half-dozen' | 'dozen') => void;
  addDeal: (deal: Deal, quantity?: number) => void;
  addBundle: (bundle: Bundle, quantity?: number) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  getItemCount: (productId: number) => number;
}

const getPriceByVariant = (product: Product, variant: 'single' | 'half-dozen' | 'dozen'): number => {
  switch (variant) {
    case 'half-dozen':
      return product.halfDozenPrice || product.price * 6;
    case 'dozen':
      return (product.halfDozenPrice || product.price * 6) * 2;
    default:
      return product.price;
  }
};

const getVariantLabel = (variant: 'single' | 'half-dozen' | 'dozen'): string => {
  switch (variant) {
    case 'half-dozen':
      return ' (Half Dozen)';
    case 'dozen':
      return ' (Dozen)';
    default:
      return '';
  }
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, quantity = 1, variant = 'single') => {
        const { items } = get();
        const existingItem = items.find(
          item => item.productId === product.id && item.variant === variant
        );

        if (existingItem) {
          set({
            items: items.map(item =>
              item.id === existingItem.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          const newItem: CartItem = {
            id: Date.now(),
            productId: product.id,
            name: product.name + getVariantLabel(variant),
            price: getPriceByVariant(product, variant),
            quantity,
            image: product.image,
            variant,
            type: 'product',
          };
          set({ items: [...items, newItem] });
        }
      },

      addDeal: (deal, quantity = 1) => {
        const { items } = get();
        const existingItem = items.find(
          item => item.productId === deal.id && item.type === 'deal'
        );

        if (existingItem) {
          set({
            items: items.map(item =>
              item.id === existingItem.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          const newItem: CartItem = {
            id: Date.now(),
            productId: deal.id,
            name: deal.title,
            price: deal.price,
            quantity,
            image: deal.image,
            type: 'deal',
            dealItems: deal.items,
          };
          set({ items: [...items, newItem] });
        }
      },

      addBundle: (bundle, quantity = 1) => {
        const { items } = get();
        const existingItem = items.find(
          item => item.productId === bundle.id && item.type === 'bundle'
        );

        if (existingItem) {
          set({
            items: items.map(item =>
              item.id === existingItem.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          const newItem: CartItem = {
            id: Date.now(),
            productId: bundle.id,
            name: bundle.title,
            price: bundle.price,
            quantity,
            image: '/images/deal1.jpg',
            type: 'bundle',
          };
          set({ items: [...items, newItem] });
        }
      },

      removeItem: (id) => {
        set({ items: get().items.filter(item => item.id !== id) });
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set({
          items: get().items.map(item =>
            item.id === id ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalPrice: () => {
        return get().items.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
      },

      getItemCount: (productId) => {
        return get().items
          .filter(item => item.productId === productId)
          .reduce((total, item) => total + item.quantity, 0);
      },
    }),
    {
      name: 'sams-kitchen-cart',
      version: 1,
    }
  )
);
