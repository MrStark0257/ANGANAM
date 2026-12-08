import React, { useEffect, useMemo, useState } from 'react';
import type { DishItem, OrderCartItem } from '../types/menu';
import {
  RestaurantContext,
  type ReservationPass,
  type RestaurantContextValue,
} from './restaurantStore';

export type { ReservationPass, RestaurantContextValue } from './restaurantStore';

const CART_STORAGE_KEY = 'anganam_order_cart_v1';
const RESERVATION_STORAGE_KEY = 'anganam_reservation_v1';

export const RestaurantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<OrderCartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as OrderCartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [savedReservation, setSavedReservationState] = useState<ReservationPass | null>(() => {
    try {
      const saved = localStorage.getItem(RESERVATION_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as ReservationPass) : null;
    } catch {
      return null;
    }
  });

  const [orderDrawerOpen, setOrderDrawerOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  const setSavedReservation = (pass: ReservationPass | null) => {
    setSavedReservationState(pass);
    try {
      if (pass) {
        localStorage.setItem(RESERVATION_STORAGE_KEY, JSON.stringify(pass));
      } else {
        localStorage.removeItem(RESERVATION_STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  };

  const addToCart: RestaurantContextValue['addToCart'] = (dish, quantity = 1, options) => {
    const spicePreference = options?.spicePreference ?? 'Traditional';
    const jainRequest = options?.jainRequest ?? false;
    const notes = options?.notes;

    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.dish.id === dish.id &&
          item.spicePreference === spicePreference &&
          item.jainRequest === jainRequest &&
          (item.notes ?? '') === (notes ?? '')
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { dish, quantity, spicePreference, jainRequest, notes }];
    });
  };

  const updateQuantity = (dishId: string, spice: string, jain: boolean, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (
            item.dish.id === dishId &&
            item.spicePreference === spice &&
            item.jainRequest === jain
          ) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (dishId: string, spice: string, jain: boolean) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.dish.id === dishId &&
            item.spicePreference === spice &&
            item.jainRequest === jain
          )
      )
    );
  };

  const clearCart = () => setCart([]);

  const { totalItems, sampleSubtotal } = useMemo(() => {
    return cart.reduce(
      (acc, item) => ({
        totalItems: acc.totalItems + item.quantity,
        sampleSubtotal: acc.sampleSubtotal + item.dish.samplePrice * item.quantity,
      }),
      { totalItems: 0, sampleSubtotal: 0 }
    );
  }, [cart]);

  return (
    <RestaurantContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        totalItems,
        sampleSubtotal,
        orderDrawerOpen,
        setOrderDrawerOpen,
        selectedDish,
        setSelectedDish,
        savedReservation,
        setSavedReservation,
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
};
