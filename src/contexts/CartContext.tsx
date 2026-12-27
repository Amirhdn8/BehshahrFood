"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { FoodItem } from "../components/home/FoodDetailModal";

export type CartItem = {
  food: FoodItem;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  totalQuantity: number;
  subtotal: number;
  addItem: (food: FoodItem, quantity?: number) => boolean;
  updateQuantity: (foodId: number, quantity: number) => void;
  removeItem: (foodId: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

function getInitialCart(): CartItem[] {
  try {
    if (typeof window === "undefined") return [];
    const savedCart = localStorage.getItem("behshahr-food-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setItems(getInitialCart());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem("behshahr-food-cart", JSON.stringify(items));
  }, [items, hydrated]);

  const addItem = (food: FoodItem, quantity = 1) => {
    if (quantity < 1) return false;

    const currentRestaurant = items[0]?.food.restaurant;

    if (currentRestaurant && currentRestaurant !== food.restaurant) {
      const confirmed = window.confirm(
        `سبد خرید شما متعلق به «${currentRestaurant}» است.\nبا انتخاب این غذا از «${food.restaurant}»، سبد قبلی خالی می‌شود. ادامه می‌دهید؟`,
      );

      if (!confirmed) return false;

      setItems([{ food, quantity }]);
      return true;
    }

    setItems((current) => {
      const existingItem = current.find((item) => item.food.id === food.id);

      if (existingItem) {
        return current.map((item) =>
          item.food.id === food.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [...current, { food, quantity }];
    });

    return true;
  };

  const updateQuantity = (foodId: number, quantity: number) => {
    if (quantity < 1) {
      setItems((current) => current.filter((item) => item.food.id !== foodId));
      return;
    }

    setItems((current) =>
      current.map((item) =>
        item.food.id === foodId ? { ...item, quantity } : item,
      ),
    );
  };

  const removeItem = (foodId: number) => {
    setItems((current) => current.filter((item) => item.food.id !== foodId));
  };

  const clearCart = () => setItems([]);

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.food.price * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        items,
        totalQuantity,
        subtotal,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart باید داخل CartProvider استفاده شود.");
  }

  return context;
}
