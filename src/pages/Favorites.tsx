"use client";

import { useEffect, useState } from "react";
import { Link } from "../lib/navigation";
import {
  Heart,
  ShoppingBag,
  Store,
  ArrowLeft,
  UtensilsCrossed,
  Search,
  Star,
} from "lucide-react";

import { useFavorites } from "../contexts/FavoritesContext";
import { useCart } from "../contexts/CartContext";

type FavoriteTab = "foods" | "restaurants";

function formatPrice(price: number) {
  return new Intl.NumberFormat("fa-IR").format(price);
}

function Favorites() {
  const [activeTab, setActiveTab] = useState<FavoriteTab>("foods");

  const {
    favoriteFoods,
    favoriteRestaurants,
    toggleFavoriteFood,
    toggleFavoriteRestaurant,
  } = useFavorites();

  const { addItem } = useCart();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);

  const handleOrderFood = (food: (typeof favoriteFoods)[number]) => {
    addItem(food);
  };

  const isEmpty =
    activeTab === "foods"
      ? favoriteFoods.length === 0
      : favoriteRestaurants.length === 0;

  return (
    <main
      dir="rtl"
      className={`bg-[#111111] px-4 text-white sm:px-6 lg:px-8 ${
        isEmpty
          ? "min-h-0 pb-6 pt-5 sm:pb-8 sm:pt-7"
          : "min-h-screen pb-10 pt-7 sm:pt-10 lg:pb-16"
      }`}
    >
      <div className="mx-auto max-w-[1250px]">
        {/* Page Header */}
        <section className="mb-7 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-orange-400">
              <Heart size={17} className="fill-orange-400" />
              <span className="text-[10px] font-bold tracking-wider sm:text-xs">
                BEHSHAHR FOOD
              </span>
            </div>

            <h1 className="text-2xl font-black text-white sm:text-3xl lg:text-4xl">
              علاقه‌مندی‌های من
            </h1>

            <p className="mt-2 text-[11px] leading-6 text-gray-500 sm:text-sm">
              غذاها و رستوران‌هایی که دوست داری، اینجا نگهداری می‌شن.
            </p>
          </div>

          <Link
            to="/"
            className="flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-[#1d1d1d] px-4 py-2.5 text-[11px] font-bold text-gray-300 transition hover:border-orange-500/40 hover:text-orange-400 sm:text-xs"
          >
            بازگشت به صفحه اصلی
            <ArrowLeft size={15} />
          </Link>
        </section>

        {/* Tabs */}
        <section className="mb-6 rounded-xl border border-white/[0.07] bg-[#191919] p-1 sm:mb-8 sm:inline-flex sm:gap-2 sm:rounded-xl sm:p-2">
          <div className="grid grid-cols-2 gap-1 sm:flex sm:gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("foods")}
              className={`flex items-center justify-center gap-1 rounded-md px-1.5 py-1.5 text-[10px] font-bold transition-all sm:min-w-[150px] sm:gap-2 sm:rounded-xl sm:px-6 sm:py-3 sm:text-xs ${
                activeTab === "foods"
                  ? "bg-orange-500 text-black shadow-lg shadow-orange-500/10"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <UtensilsCrossed size={13} className="sm:h-4 sm:w-4" />
              <span className="text-[11px] sm:text-[12px] lg:text-xs">
                غذاهای محبوب
              </span>
              <span className="rounded-full bg-black/10 px-1 py-0.5 text-[10px] sm:px-2 sm:text-[10px]">
                {favoriteFoods.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("restaurants")}
              className={`flex items-center justify-center gap-1 rounded-md px-1.5 py-1.5 text-[8px] font-bold transition-all sm:min-w-[150px] sm:gap-2 sm:rounded-xl sm:px-6 sm:py-3 sm:text-xs ${
                activeTab === "restaurants"
                  ? "bg-orange-500 text-black shadow-lg shadow-orange-500/10"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Store size={13} className="sm:h-4 sm:w-4" />
              <span className="text-[11px] sm:text-[12px] lg:text-xs">
                رستوران‌های محبوب
              </span>
              <span className="rounded-full bg-black/10 px-1 py-0.5 text-[10px] sm:px-2 sm:text-[10px]">
                {favoriteRestaurants.length}
              </span>
            </button>
          </div>
        </section>

        {/* Favorites Content */}
        <section
          className={`rounded-2xl border border-white/[0.07] bg-[#191919] p-4 sm:rounded-3xl sm:p-8 lg:p-10 ${
            isEmpty ? "min-h-0" : "min-h-[350px] sm:min-h-[420px]"
          }`}
        >
          {activeTab === "foods" ? (
            favoriteFoods.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {favoriteFoods.map((food) => (
                  <article
                    key={food.id}
                    className="group overflow-hidden rounded-2xl border border-white/[0.07] bg-[#222222] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/30 hover:shadow-[0_12px_30px_rgba(249,115,22,0.08)]"
                  >
                    <div className="relative aspect-[1.7/1] overflow-hidden">
                      <img
                        src={food.image}
                        alt={food.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                      <button
                        type="button"
                        onClick={() => toggleFavoriteFood(food)}
                        aria-label="حذف از علاقه‌مندی‌ها"
                        className="absolute left-3 top-3 flex size-9 items-center justify-center rounded-full border border-red-500/30 bg-red-500 text-white shadow-lg transition hover:scale-110 hover:bg-red-600"
                      >
                        <Heart size={17} fill="currentColor" />
                      </button>

                      <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-lg bg-black/65 px-2 py-1 text-xs font-bold text-yellow-400 backdrop-blur-md">
                        <Star size={12} fill="currentColor" />
                        {food.rating}
                      </span>
                    </div>

                    <div className="p-4">
                      <h3 className="truncate text-sm font-black text-white transition-colors group-hover:text-orange-400 sm:text-base">
                        {food.name}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        {food.restaurant}
                      </p>

                      <div className="mt-4 flex items-end justify-between gap-2 border-t border-white/[0.07] pt-3">
                        <div>
                          {food.originalPrice > 0 && (
                            <p className="text-[10px] text-gray-500 line-through">
                              {formatPrice(food.originalPrice)} تومان
                            </p>
                          )}

                          <p className="mt-1 text-sm font-black text-orange-400">
                            {formatPrice(food.price)} تومان
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleOrderFood(food)}
                          className="flex items-center justify-center gap-1 rounded-lg bg-orange-500 px-3 py-2 text-[8px] !font-bold !text-black transition hover:bg-orange-400 sm:px-3 sm:py-2 sm:text-[9px] lg:px-3 lg:py-2 lg:text-[10px]"
                        >
                          <ShoppingBag
                            size={13}
                            className="!h-[13px] !w-[13px] sm:!h-[11px] sm:!w-[11px] lg:!h-3 lg:!w-3"
                          />
                          <span className="!text-[12px] sm:!text-[12px] lg:!text-[13px]">
                            سفارش غذا
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center sm:py-10">
                <div className="relative mb-5 flex size-20 items-center justify-center rounded-full border border-orange-500/20 bg-orange-500/10 sm:size-24">
                  <ShoppingBag
                    size={34}
                    className="text-orange-400 sm:hidden"
                  />
                  <ShoppingBag
                    size={42}
                    className="hidden text-orange-400 sm:block"
                  />
                  <span className="absolute -right-1 -top-1 flex size-7 items-center justify-center rounded-full bg-[#292929] text-orange-400">
                    <Heart size={14} className="fill-orange-400" />
                  </span>
                </div>

                <h2 className="text-base font-black text-white sm:text-lg">
                  هنوز غذایی انتخاب نکردی!
                </h2>

                <p className="mt-2 max-w-[320px] text-[10px] leading-6 text-gray-500 sm:text-xs">
                  هر غذایی رو که دوست داشتی با زدن علامت قلب به لیست
                  علاقه‌مندی‌هات اضافه کن.
                </p>

                <Link
                  to="/"
                  className="mt-6 flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-xs font-black text-black transition hover:bg-orange-400 sm:px-6 sm:text-sm"
                >
                  <Search size={16} />
                  مشاهده غذاها
                  <ArrowLeft size={15} />
                </Link>
              </div>
            )
          ) : favoriteRestaurants.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {favoriteRestaurants.map((restaurant) => (
                <article
                  key={restaurant.id}
                  className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#222222]"
                >
                  <div className="relative aspect-[1.7/1] overflow-hidden">
                    <img
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="h-full w-full object-cover"
                    />

                    <button
                      type="button"
                      onClick={() => toggleFavoriteRestaurant(restaurant)}
                      aria-label="حذف از علاقه‌مندی‌ها"
                      className="absolute left-3 top-3 flex size-9 items-center justify-center rounded-full bg-red-500 text-white"
                    >
                      <Heart size={17} fill="currentColor" />
                    </button>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="truncate text-sm font-black text-white">
                        {restaurant.name}
                      </h3>

                      <span className="flex items-center gap-1 text-xs text-yellow-400">
                        <Star size={12} fill="currentColor" />
                        {restaurant.rating}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-gray-500">
                      {restaurant.category}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center sm:py-10">
              <div className="relative mb-5 flex size-20 items-center justify-center rounded-full border border-orange-500/20 bg-orange-500/10 sm:size-24">
                <Store size={36} className="text-orange-400" />
                <span className="absolute -right-1 -top-1 flex size-7 items-center justify-center rounded-full bg-[#292929] text-orange-400">
                  <Heart size={14} className="fill-orange-400" />
                </span>
              </div>

              <h2 className="text-base font-black text-white sm:text-lg">
                هنوز رستورانی انتخاب نکردی!
              </h2>

              <p className="mt-2 max-w-[320px] text-[10px] leading-6 text-gray-500 sm:text-xs">
                رستوران‌های مورد علاقه‌ات رو ذخیره کن تا همیشه به‌راحتی به
                اون‌ها دسترسی داشته باشی.
              </p>

              <Link
                to="/"
                className="mt-6 flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-xs font-black text-black transition hover:bg-orange-400 sm:px-6 sm:text-sm"
              >
                <Store size={16} />
                مشاهده رستوران‌ها
                <ArrowLeft size={15} />
              </Link>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Favorites;
