import {
  Beef, Pizza, Sandwich, Drumstick, Coffee, Cake, IceCream, Utensils,
  type LucideIcon,
} from "lucide-react";

export type FoodCategory = {
  id: number;
  title: string;
  slug: string;
  icon: LucideIcon;
};

export const foodCategories: FoodCategory[] = [
  { id: 1, title: "برگر", slug: "burger", icon: Beef },
  { id: 2, title: "پیتزا", slug: "pizza", icon: Pizza },
  { id: 3, title: "سوخاری", slug: "fried-chicken", icon: Drumstick },
  { id: 4, title: "کباب", slug: "kebab", icon: Utensils },
  { id: 5, title: "ساندویچ", slug: "sandwich", icon: Sandwich },
  { id: 6, title: "نوشیدنی", slug: "drinks", icon: Coffee },
  { id: 7, title: "دسر", slug: "dessert", icon: Cake },
  { id: 8, title: "بستنی", slug: "ice-cream", icon: IceCream },
];
