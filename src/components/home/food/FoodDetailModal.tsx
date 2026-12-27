"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Star, ShoppingCart, X, Plus, Minus } from "lucide-react";

export type FoodItem = {
  id: number;
  name: string;
  restaurant: string;
  description: string;
  rating: string;
  price: number;
  originalPrice: number;
  discount: string;
  image: string;
};

type FoodDetailModalProps = {
  food: FoodItem | null;
  onClose: () => void;
  onAddToCart: (food: FoodItem, quantity: number) => boolean;
};

function formatPrice(price: number) {
  return new Intl.NumberFormat("fa-IR").format(price);
}

function FoodDetailModal({ food, onClose, onAddToCart }: FoodDetailModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [food?.id]);

  useEffect(() => {
    if (!food) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [food, onClose]);

  if (!food) return null;

  const handleAddToCart = () => {
    const added = onAddToCart(food, quantity);

    if (added) {
      onClose();
      setQuantity(1);
    }
  };

  return createPortal(
    <div
      dir="rtl"
      className="fixed inset-0 z-[100] hidden items-center justify-center bg-black/70 p-6 backdrop-blur-md lg:flex"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`جزئیات ${food.name}`}
        className="relative flex h-auto max-h-[88vh] w-full max-w-[1000px] flex-row overflow-hidden rounded-[28px] border border-white/10 bg-[#202020] shadow-[0_25px_100px_rgba(0,0,0,0.55)]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن پنجره جزئیات"
          className="absolute left-4 top-4 z-20 flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white shadow-lg backdrop-blur-xl transition duration-300 hover:rotate-90 hover:border-red-400/50 hover:bg-red-500"
        >
          <X size={20} />
        </button>

        {/* تصویر غذا */}
        <div className="relative min-h-[590px] w-1/2 shrink-0 overflow-hidden">
          <img
            src={food.image}
            alt={food.name}
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black/10" />

          {food.discount && (
            <span className="absolute right-6 top-6 rounded-lg bg-orange-500 px-3 py-1.5 text-sm font-black text-black shadow-lg">
              {food.discount}
            </span>
          )}

          <div className="absolute bottom-6 right-6 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3 py-2 text-sm font-bold text-yellow-400 backdrop-blur-xl">
            <Star size={15} fill="currentColor" />
            {food.rating}
          </div>
        </div>

        {/* اطلاعات غذا */}
        <div className="flex min-h-0 w-1/2 flex-1 flex-col justify-center overflow-y-auto p-9">
          <div className="mb-5">
            <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-widest text-orange-400">
              <span className="size-1.5 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)]" />
              BEHSHAHR FOOD
            </span>

            <h2 className="text-3xl font-black leading-9 text-white">
              {food.name}
            </h2>

            <p className="mt-2 text-base text-gray-400">{food.restaurant}</p>
          </div>

          <div className="mb-5 border-t border-white/10" />

          <h3 className="mb-2 text-base font-bold text-white">
            درباره این غذا
          </h3>

          <p className="text-[15px] leading-8 text-gray-400">
            {food.description}
          </p>

          <div className="my-5 border-t border-white/10" />

          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="mb-1 text-xs text-gray-500">قیمت هر پرس</p>

              {food.originalPrice > 0 && (
                <p className="text-sm text-gray-500 line-through">
                  {formatPrice(food.originalPrice)} تومان
                </p>
              )}

              <p className="mt-1 text-2xl font-black text-orange-400">
                {formatPrice(food.price)} تومان
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs text-gray-500">تعداد</p>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-1.5">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  aria-label="کم کردن تعداد"
                  className="flex size-8 items-center justify-center rounded-lg bg-white/[0.06] text-white transition hover:bg-orange-500 hover:text-black"
                >
                  <Minus size={15} />
                </button>

                <span className="min-w-5 text-center text-sm font-bold text-white">
                  {formatPrice(quantity)}
                </span>

                <button
                  type="button"
                  onClick={() => setQuantity((prev) => prev + 1)}
                  aria-label="زیاد کردن تعداد"
                  className="flex size-8 items-center justify-center rounded-lg bg-white/[0.06] text-white transition hover:bg-orange-500 hover:text-black"
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="mt-7 flex h-14 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-orange-500 text-base font-black text-black shadow-[0_8px_25px_rgba(249,115,22,0.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-orange-400"
          >
            <ShoppingCart size={19} />
            افزودن {formatPrice(quantity)} عدد به سبد خرید
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default FoodDetailModal;
