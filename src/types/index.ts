// Product Types
export interface Product {
  id: number;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  halfDozenPrice?: number; // Add ? to make it optional
  image: string;
  tags: string[];
  badge?: string;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  cookingTime: {
    deepFry: string;
    airFry: string;
    oven: string;
  };
  ingredients: string[];
  allergens: string[];
  nutritionalInfo: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

// Cart Types
export interface CartItem {
  id: number;
  productId: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  variant?: 'single' | 'half-dozen' | 'dozen';
  type?: 'product' | 'deal' | 'bundle';
  dealItems?: string[];
}

export interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity?: number, variant?: 'single' | 'half-dozen' | 'dozen') => void;
  addDeal: (deal: Deal, quantity?: number) => void;
  addBundle: (bundle: Bundle, quantity?: number) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

// Deal Types
export interface Deal {
  id: number;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  image: string;
  badge: string;
  badgeColor: string;
  rating: number;
  items: string[];
  progress: number;
  progressText: string;
  featured?: boolean;
}

// Bundle Types
export interface Bundle {
  id: number;
  title: string;
  price: number;
  description: string;
  freeItem: string;
  icon: string;
  popular?: boolean;
}

// Order Types
export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  address: string;
  area: string;
  items: CartItem[];
  subtotal: number;
  deliveryCharge: number;
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'out-for-delivery' | 'delivered' | 'cancelled';
  paymentMethod: string;
  notes?: string;
  createdAt: string;
  estimatedDelivery?: string;
}

// Delivery Area Types
export interface DeliveryArea {
  name: string;
  time: string;
  charge: number;
  freeDelivery: boolean;
}

// Review Types
export interface Review {
  id: number;
  productId: number;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  helpful: number;
}

// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  addresses: Address[];
  orders: Order[];
  wishlist: number[];
}

export interface Address {
  id: string;
  label: string;
  address: string;
  area: string;
  isDefault: boolean;
}

// Coupon Types
export interface Coupon {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrder: number;
  maxDiscount?: number;
  expiryDate: string;
  usageCount: number;
  usageLimit?: number;
}

// Recipe Types
export interface Recipe {
  id: number;
  title: string;
  description: string;
  image: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  ingredients: string[];
  instructions: string[];
  tips?: string[];
  products: number[];
}

// Sauce Types
export interface Sauce {
  id: number;
  name: string;
  description: string;
  pairsWith: string[];
}

// App Types
export interface PartnerApp {
  id: number;
  name: string;
  icon: string;
  description: string;
  features: string[];
  link: string;
  color: string;
}

// Navigation Types
export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}

// SEO Types
export interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: string;
  canonical?: string;
  schema?: object;
}

// Theme Types
export type Theme = 'light' | 'dark' | 'system';

// Language Types
export type Language = 'en' | 'ur';

// Notification Types
export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

// Search Types
export interface SearchResult {
  products: Product[];
  deals: Deal[];
  recipes: Recipe[];
}

// Analytics Event Types
export type AnalyticsEvent = 
  | 'page_view'
  | 'product_view'
  | 'add_to_cart'
  | 'remove_from_cart'
  | 'begin_checkout'
  | 'purchase'
  | 'search'
  | 'filter_used'
  | 'deal_clicked'
  | 'wishlist_add'
  | 'wishlist_remove';

export interface AnalyticsEventData {
  event: AnalyticsEvent;
  properties?: Record<string, any>;
}
