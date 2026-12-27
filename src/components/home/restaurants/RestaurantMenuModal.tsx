"use client";

import { Star, ShoppingCart, X } from "lucide-react";

export type MenuFood = {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  image: string;
  rating: string;
  popular?: boolean;
};

type RestaurantMenuModalProps = {
  food: MenuFood;
  restaurantIsOpen: boolean;
  onClose: () => void;
  onAddFood: (food: MenuFood) => void;
};

function formatPrice(price: number) {
  return new Intl.NumberFormat("fa-IR").format(price) + " تومان";
}

function RestaurantMenuModal({
  food,
  restaurantIsOpen,
  onClose,
  onAddFood,
}: RestaurantMenuModalProps) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        dir="rtl"
        role="dialog"
        aria-modal="true"
        aria-label={`جزئیات ${food.name}`}
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-[480px] overflow-y-auto rounded-2xl border border-white/10 bg-[#1b1b1b] shadow-2xl sm:rounded-3xl"
      >
        {/* تصویر غذا */}
        <div className="relative h-[210px] overflow-hidden sm:h-[260px]">
          <img
            src={food.image}
            alt={food.name}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#1b1b1b] to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره"
            className="absolute left-3 top-3 flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition hover:bg-red-500"
          >
            <X size={19} />
          </button>

          {food.popular && (
            <span className="absolute right-3 top-3 rounded-lg bg-orange-500 px-3 py-1.5 text-[10px] font-black text-black">
              محبوب
            </span>
          )}
        </div>

        {/* اطلاعات غذا */}
        <div className="relative -mt-5 px-4 pb-5 sm:px-6 sm:pb-6">
          <div className="flex items-start justify-between gap-3 mt-2">
            <div>
              <h2 className="text-lg font-black  text-white sm:text-xl">
                {food.name}
              </h2>

              <span className="mt-2 inline-block rounded-md bg-white/5 px-2.5 py-1 text-[10px] text-gray-400">
                {food.category}
              </span>
            </div>

            <span className="flex shrink-0 items-center gap-1 rounded-lg bg-yellow-500/10 px-2 py-1.5 text-xs font-bold text-yellow-400">
              <Star size={13} fill="currentColor" />
              {food.rating}
            </span>
          </div>

          {/* توضیحات */}
          <div className="mt-5 border-t border-white/[0.07] pt-4">
            <h3 className="text-xs font-bold text-gray-300">توضیحات غذا</h3>

            <p className="mt-2 text-xs leading-7 text-gray-400 sm:text-sm">
              {food.description}
            </p>
          </div>

          {/* قیمت */}
          <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-[#252525] p-3 sm:p-4">
            <span className="text-xs font-bold text-gray-400">قیمت محصول</span>

            <span className="text-sm font-black text-orange-400 sm:text-base">
              {formatPrice(food.price)}
            </span>
          </div>

          {/* افزودن به سبد خرید */}
          <button
            type="button"
            disabled={!restaurantIsOpen}
            onClick={() => onAddFood(food)}
            className="mt-4 flex h-9 w-full items-center justify-center gap-1 rounded-lg bg-orange-500 !text-[10px] font-black text-black transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-40 sm:h-12 sm:gap-2 sm:rounded-xl sm:!text-sm"
          >
            <ShoppingCart
              size={12}
              className="!h-3 !w-3 sm:!h-[17px] sm:!w-[17px]"
            />
            <span className="!text-[13px] sm:!text-sm">افزودن به سبد خرید</span>
          </button>

          {!restaurantIsOpen && (
            <p className="mt-2 text-center text-[10px] text-red-400">
              این رستوران در حال حاضر بسته است.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default RestaurantMenuModal;
