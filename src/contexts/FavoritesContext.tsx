"use client";

import { createContext, useContext, useEffect, useState } from "react";

import type { ReactNode } from "react";
import type { FoodItem } from "../components/home/FoodDetailModal";

export type FavoriteRestaurant = {
  id: number | string;
  name: string;
  category: string;
  rating: string;
  deliveryTime: string;
  deliveryCost: string;
  image: string;
  discount: string;
  isOpen: boolean;
};

type FavoritesContextType = {
  favoriteFoods: FoodItem[];
  favoriteRestaurants: FavoriteRestaurant[];
  toggleFavoriteFood: (food: FoodItem) => void;
  toggleFavoriteRestaurant: (restaurant: FavoriteRestaurant) => void;
  isFavoriteFood: (id: number) => boolean;
  isFavoriteRestaurant: (id: number | string) => boolean;
};

const STORAGE_KEY = "behshahr-food-favorites";

const FavoritesContext = createContext<FavoritesContextType | undefined>(
  undefined,
);

type SavedFavorites = {
  foods: FoodItem[];
  restaurants: FavoriteRestaurant[];
};

function getInitialFavorites(): SavedFavorites {
  try {
    if (typeof window === "undefined") return { foods: [], restaurants: [] };
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return { foods: [], restaurants: [] };
    }

    const parsed = JSON.parse(saved);

    return {
      foods: Array.isArray(parsed.foods) ? parsed.foods : [],
      restaurants: Array.isArray(parsed.restaurants) ? parsed.restaurants : [],
    };
  } catch {
    return { foods: [], restaurants: [] };
  }
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoriteFoods, setFavoriteFoods] = useState<FoodItem[]>([]);
  const [favoriteRestaurants, setFavoriteRestaurants] = useState<FavoriteRestaurant[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = getInitialFavorites();
    setFavoriteFoods(saved.foods);
    setFavoriteRestaurants(saved.restaurants);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const data: SavedFavorites = { foods: favoriteFoods, restaurants: favoriteRestaurants };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [favoriteFoods, favoriteRestaurants, hydrated]);

  const toggleFavoriteFood = (food: FoodItem) => {
    setFavoriteFoods((current) =>
      current.some((item) => item.id === food.id)
        ? current.filter((item) => item.id !== food.id)
        : [...current, food],
    );
  };

  const toggleFavoriteRestaurant = (restaurant: FavoriteRestaurant) => {
    setFavoriteRestaurants((current) =>
      current.some((item) => item.id === restaurant.id)
        ? current.filter((item) => item.id !== restaurant.id)
        : [...current, restaurant],
    );
  };

  const isFavoriteFood = (id: number) =>
    favoriteFoods.some((food) => food.id === id);

  const isFavoriteRestaurant = (id: number | string) =>
    favoriteRestaurants.some((restaurant) => restaurant.id === id);

  return (
    <FavoritesContext.Provider
      value={{
        favoriteFoods,
        favoriteRestaurants,
        toggleFavoriteFood,
        toggleFavoriteRestaurant,
        isFavoriteFood,
        isFavoriteRestaurant,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites باید داخل FavoritesProvider استفاده شود.");
  }

  return context;
}
