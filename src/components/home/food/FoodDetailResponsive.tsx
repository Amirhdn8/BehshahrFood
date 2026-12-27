"use client";

import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "../../../lib/navigation";
import { restaurantMenus } from "../../../data/restaurantMenus";
import {
  Star,
  ShoppingCart,
  ArrowRight,
  Plus,
  Minus,
  Clock3,
  Bike,
  ShieldCheck,
  CheckCircle2,
  X,
} from "lucide-react";

import type { FoodItem } from "./FoodDetailModal";
import { useCart } from "../../../contexts/CartContext";

function formatPrice(price: number) {
  return new Intl.NumberFormat("fa-IR").format(price);
}

function FoodDetailResponsive() {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { addItem } = useCart();

  const foodFromState = location.state?.food as FoodItem | undefined;
  const foodFromCatalog = restaurantMenus.flatMap(({ restaurant, foods }) =>
    foods.filter((item) => item.id === Number(id)).map((item) => ({
      id: item.id,
      name: item.name,
      restaurant: restaurant.name,
      description: item.description,
      rating: item.rating,
      price: item.price,
      originalPrice: item.price,
      discount: "",
      image: item.image,
    })),
  )[0];
  const food = foodFromState ?? foodFromCatalog;

  const [quantity, setQuantity] = useState(1);
  const [showNotification, setShowNotification] = useState(false);

  // رفتن خودکار به بالای صفحه هنگام باز شدن جزئیات غذا
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);

  // بستن خودکار اعلان موفقیت بعد از ۳ ثانیه
  useEffect(() => {
    if (!showNotification) return;

    const timer = window.setTimeout(() => {
      setShowNotification(false);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [showNotification]);

  if (!food) {
    return (
      <div
        dir="rtl"
        className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-[#111111] px-4 text-white"
      >
        <p className="text-center text-gray-300">اطلاعات این غذا پیدا نشد.</p>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="rounded-xl bg-orange-500 px-5 py-3 font-bold text-black transition hover:bg-orange-400"
        >
          بازگشت به صفحه اصلی
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    const added = addItem(food, quantity);

    if (added) {
      setShowNotification(false);

      requestAnimationFrame(() => {
        setShowNotification(true);
      });
    }
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#111111] pb-8 text-white lg:hidden"
    >
      {/* اعلان موفقیت */}
      <div
        className={`fixed right-3 top-20 z-[100] w-[calc(100%-24px)] max-w-sm transition-all duration-500 ease-out sm:right-6 sm:top-24 ${
          showNotification
            ? "translate-x-0 opacity-100"
            : "pointer-events-none translate-x-[120%] opacity-0"
        }`}
      >
        <div className="flex items-center gap-3 rounded-xl border border-orange-500/30 bg-[#242424] p-3.5 shadow-[0_10px_35px_rgba(0,0,0,0.5)] sm:p-4">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-green-500/15 text-green-400">
            <CheckCircle2 size={21} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-black text-white sm:text-sm">
              سفارش با موفقیت اضافه شد
            </p>

            <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
              {food.name} به سبد خرید اضافه شد.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowNotification(false)}
            aria-label="بستن اعلان"
            className="flex size-7 shrink-0 items-center justify-center rounded-lg text-gray-400 transition hover:bg-white/10 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* نوار بالای صفحه */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-white/10 bg-[#171717]/95 px-4 backdrop-blur-xl sm:h-16 sm:px-6">
        <button
          type="button"
          onClick={() => navigate(-1)}
          style={{ fontSize: "11px", padding: "6px 10px" }}
          className="flex items-center gap-1.5 rounded-lg bg-white/[0.06] font-medium text-white transition hover:bg-white/10"
        >
          <ArrowRight size={13} />
          بازگشت
        </button>

        <span className="text-sm font-black text-orange-400">جزئیات غذا</span>

        <span className="w-[76px]" />
      </div>

      {/* تصویر غذا */}
      <div className="relative h-[300px] overflow-hidden sm:h-[420px]">
        <img
          src={food.image}
          alt={food.name}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-black/10 to-transparent" />

        {food.discount && (
          <span className="absolute right-4 top-4 rounded-xl bg-orange-500 px-4 py-2 text-sm font-black text-black shadow-lg sm:right-6 sm:top-6">
            {food.discount}
          </span>
        )}

        <div className="absolute bottom-5 right-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-4 py-2 backdrop-blur-xl sm:right-6">
          <Star size={17} fill="currentColor" className="text-yellow-400" />
          <span className="text-sm font-bold">{food.rating}</span>
          <span className="text-xs text-gray-400">امتیاز غذا</span>
        </div>
      </div>

      {/* اطلاعات اصلی */}
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="relative z-10 -mt-2">
          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold tracking-widest text-orange-400 sm:text-xs">
            <span className="size-1.5 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)]" />
            BEHSHAHR FOOD
          </span>

          <h1 className="text-2xl font-black leading-relaxed sm:text-3xl">
            {food.name}
          </h1>

          <p className="mt-1 text-sm text-gray-400 sm:text-base">
            {food.restaurant}
          </p>
        </div>

        {/* ویژگی‌ها */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#1c1c1c] p-3 sm:p-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400">
              <Clock3 size={20} />
            </div>

            <div>
              <p className="text-xs text-gray-500">زمان آماده‌سازی</p>
              <p className="mt-1 text-sm font-bold">۲۵ تا ۳۵ دقیقه</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#1c1c1c] p-3 sm:p-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400">
              <Bike size={20} />
            </div>

            <div>
              <p className="text-xs text-gray-500">ارسال سفارش</p>
              <p className="mt-1 text-sm font-bold">با پیک رستوران</p>
            </div>
          </div>
        </div>

        {/* توضیحات */}
        <section className="mt-7">
          <h2 className="mb-3 text-base font-black sm:text-lg">
            درباره این غذا
          </h2>

          <p className="text-sm leading-8 text-gray-400 sm:text-base">
            {food.description}
          </p>
        </section>

        {/* اطلاعات تکمیلی */}
        <div className="my-7 border-t border-white/10" />

        <div className="flex items-center gap-3 text-sm text-gray-400">
          <ShieldCheck size={19} className="shrink-0 text-orange-400" />
          <span>سفارش مستقیم از رستوران</span>
        </div>

        <div className="my-7 border-t border-white/10" />

        {/* قیمت و تعداد */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-xs text-gray-500">قیمت هر پرس</p>

            {food.originalPrice > 0 && (
              <p className="text-sm text-gray-500 line-through">
                {formatPrice(food.originalPrice)} تومان
              </p>
            )}

            <p className="mt-1 text-xl font-black text-orange-400 sm:text-2xl">
              {formatPrice(food.price)} تومان
            </p>
          </div>

          <div>
            <p className="mb-2 text-xs text-gray-500">تعداد سفارش</p>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-1.5">
              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                aria-label="کم کردن تعداد"
                className="flex size-9 items-center justify-center rounded-lg bg-white/[0.06] text-white transition hover:bg-orange-500 hover:text-black"
              >
                <Minus size={16} />
              </button>

              <span className="min-w-6 text-center text-sm font-bold">
                {formatPrice(quantity)}
              </span>

              <button
                type="button"
                onClick={() => setQuantity((prev) => prev + 1)}
                aria-label="زیاد کردن تعداد"
                className="flex size-9 items-center justify-center rounded-lg bg-white/[0.06] text-white transition hover:bg-orange-500 hover:text-black"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* افزودن به سبد خرید */}
        <button
          type="button"
          onClick={handleAddToCart}
          style={{ fontSize: "13px", height: "38px" }}
          className="mt-5 flex w-full items-center justify-center gap-1 rounded-lg bg-orange-500 font-bold text-black shadow-[0_6px_20px_rgba(249,115,22,0.18)] transition hover:bg-orange-400 active:scale-[0.98]"
        >
          <ShoppingCart size={15} />
          افزودن {formatPrice(quantity)} عدد به سبد خرید
        </button>
      </div>
    </div>
  );
}

export default FoodDetailResponsive;
