import { createContext, useContext } from 'react';
import type { DishItem, OrderCartItem } from '../types/menu';

export interface ReservationPass {
  bookingRef: string;
  guestName: string;
  phone: string;
  email: string;
  date: string;
  timeSlot: string;
  guests: number;
  tableCode: string;
  zone: string;
  occasion: string;
  dietaryNotes: string;
  includePreOrder: boolean;
  preOrderTotal: number;
  preOrderSummary: string;
  createdAt: string;
}

export interface RestaurantContextValue {
  cart: OrderCartItem[];
  addToCart: (
    dish: DishItem,
    quantity?: number,
    options?: {
      spicePreference?: 'Mild' | 'Traditional' | 'Extra Mirchi';
      jainRequest?: boolean;
      notes?: string;
    }
  ) => void;
  updateQuantity: (dishId: string, spice: string, jain: boolean, delta: number) => void;
  removeItem: (dishId: string, spice: string, jain: boolean) => void;
  clearCart: () => void;
  totalItems: number;
  sampleSubtotal: number;
  orderDrawerOpen: boolean;
  setOrderDrawerOpen: (open: boolean) => void;
  selectedDish: DishItem | null;
  setSelectedDish: (dish: DishItem | null) => void;
  savedReservation: ReservationPass | null;
  setSavedReservation: (pass: ReservationPass | null) => void;
}

export const RestaurantContext = createContext<RestaurantContextValue | null>(null);

export function useRestaurant(): RestaurantContextValue {
  const ctx = useContext(RestaurantContext);
  if (!ctx) {
    throw new Error('useRestaurant must be used within RestaurantProvider');
  }
  return ctx;
}
