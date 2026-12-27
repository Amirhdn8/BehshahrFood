"use client";

import { Bike, Clock3, Heart, Star, ArrowLeft } from "lucide-react";
import type { FavoriteRestaurant } from "../../../contexts/FavoritesContext";

type Props = {
  restaurant: FavoriteRestaurant;
  favorite: boolean;
  onToggleFavorite: (restaurant: FavoriteRestaurant) => void;
  onOpen: (restaurant: FavoriteRestaurant) => void;
};

export default function RestaurantCard({
  restaurant,
  favorite,
  onToggleFavorite,
  onOpen,
}: Props) {
  return (
    <article className="group w-[calc((100%-12px)/2)] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/[0.07] bg-[#1a1a1a] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/30 hover:shadow-[0_12px_35px_rgba(249,115,22,0.08)] sm:w-[calc((100%-32px)/3)] sm:rounded-3xl lg:w-[calc((100%-60px)/4)]">
      <div className="relative aspect-[1.35/1] overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
            !restaurant.isOpen ? "grayscale" : ""
          }`}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        {restaurant.discount && (
          <span className="absolute right-2 top-2 rounded-md bg-orange-500 px-1.5 py-1 text-[9px] font-black text-black sm:right-3 sm:top-3 sm:rounded-lg sm:px-2 sm:text-xs">
            {restaurant.discount}
          </span>
        )}

        <button
          type="button"
          aria-label={
            favorite ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"
          }
          aria-pressed={favorite}
          onClick={() => onToggleFavorite(restaurant)}
          className={`absolute left-2 top-2 flex size-7 items-center justify-center rounded-full border border-white/20 backdrop-blur-md transition-all hover:scale-110 sm:left-3 sm:top-3 sm:size-9 ${
            favorite
              ? "border-red-500 bg-red-500 text-white"
              : "bg-black/40 text-white hover:bg-red-500"
          }`}
        >
          <Heart size={15} fill={favorite ? "currentColor" : "none"} />
        </button>

        <span
          className={`absolute bottom-2 right-2 rounded-md px-1.5 py-0.5 text-[8px] font-bold sm:bottom-3 sm:right-3 sm:rounded-lg sm:px-2 sm:py-1 sm:text-[9px] ${
            restaurant.isOpen
              ? "bg-green-500/90 text-white"
              : "bg-red-500/90 text-white"
          }`}
        >
          {restaurant.isOpen ? "اکنون باز است" : "فعلاً بسته است"}
        </span>
      </div>

      <div className="p-2 sm:p-3.5 lg:p-4">
        <div className="mb-1.5 flex items-start justify-between gap-1 sm:mb-2">
          <h3 className="truncate text-[11px] font-black text-white transition-colors group-hover:text-orange-400 sm:text-sm lg:text-base">
            {restaurant.name}
          </h3>

          <span className="flex shrink-0 items-center gap-1 rounded-lg bg-yellow-500/10 px-1.5 py-1 text-[9px] font-bold text-yellow-400 sm:text-xs">
            <Star size={11} fill="currentColor" />
            {restaurant.rating}
          </span>
        </div>

        <p className="mb-2.5 truncate text-[9px] text-gray-500 sm:mb-3 sm:text-[11px]">
          {restaurant.category}
        </p>

        <div className="space-y-1.5 border-t border-white/[0.07] pt-2.5 sm:space-y-2 sm:pt-3">
          <div className="flex items-center gap-1.5 text-gray-400">
            <Clock3 size={13} className="text-orange-400" />
            <span className="text-[9px] sm:text-[11px] lg:text-[13px]">
              {restaurant.deliveryTime}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-gray-400">
            <Bike size={13} className="text-orange-400" />
            <span className="text-[9px] sm:text-[11px] lg:text-[13px]">
              {restaurant.deliveryCost}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpen(restaurant)}
          className="menu-button mt-2 flex w-full items-center justify-center gap-1 rounded-lg bg-white/[0.05] font-bold text-white transition-all hover:bg-orange-500 hover:text-black"
        >
          <span>مشاهده منو</span>
          <ArrowLeft className="menu-button-icon" />
        </button>
      </div>
    </article>
  );
}
