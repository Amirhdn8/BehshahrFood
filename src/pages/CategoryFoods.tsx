"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "../lib/navigation";
import {
  Search,
  Star,
  ShoppingCart,
  Heart,
  ArrowRight,
  SlidersHorizontal,
  RotateCcw,
  X,
  Utensils,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { restaurantMenus } from "../data/restaurantMenus";
import type { MenuFood } from "../components/home/RestaurantMenuModal";
import type { FoodItem } from "../components/home/FoodDetailModal";

import { useCart } from "../contexts/CartContext";
import { useFavorites } from "../contexts/FavoritesContext";

const categoryNames: Record<string, string> = {
  burger: "برگر",
  pizza: "پیتزا",
  "fried-chicken": "سوخاری",
  kebab: "کباب",
  sandwich: "ساندویچ",
  drinks: "نوشیدنی",
  dessert: "دسر",
  "ice-cream": "بستنی",
};

type CategoryFood = {
  food: MenuFood;
  restaurant: {
    id: number;
    name: string;
    rating: string;
    image: string;
    isOpen: boolean;
  };
};

function formatPrice(price: number) {
  return new Intl.NumberFormat("fa-IR").format(price);
}

function CategoryFoods() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const { addItem } = useCart();
  const { toggleFavoriteFood, isFavoriteFood } = useFavorites();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [slug]);

  const categoryName = slug ? categoryNames[slug] : undefined;

  const [search, setSearch] = useState("");
  const [selectedRestaurant, setSelectedRestaurant] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [notice, setNotice] = useState("");
  const [noticeType, setNoticeType] = useState<"success" | "error">("success");

  useEffect(() => {
    if (!notice) return;

    const timer = window.setTimeout(() => {
      setNotice("");
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [notice]);

  const showNotice = (message: string, type: "success" | "error") => {
    setNotice("");
    setNoticeType(type);

    window.setTimeout(() => {
      setNotice(message);
    }, 20);
  };

  const allFoods = useMemo<CategoryFood[]>(() => {
    return restaurantMenus.flatMap((menu) =>
      menu.foods
        .filter((food) => food.category === categoryName)
        .map((food) => ({
          food,
          restaurant: {
            id: menu.restaurant.id,
            name: menu.restaurant.name,
            rating: menu.restaurant.rating,
            image: menu.restaurant.image,
            isOpen: menu.restaurant.isOpen,
          },
        })),
    );
  }, [categoryName]);

  const filteredFoods = useMemo(() => {
    let result = [...allFoods];

    const searchText = search.trim().toLowerCase();

    if (searchText) {
      result = result.filter(
        ({ food }) =>
          food.name.toLowerCase().includes(searchText) ||
          food.description.toLowerCase().includes(searchText),
      );
    }

    if (selectedRestaurant !== "all") {
      result = result.filter(
        ({ restaurant }) => restaurant.id === Number(selectedRestaurant),
      );
    }

    if (minPrice !== "" && Number(minPrice) >= 0) {
      result = result.filter(({ food }) => food.price >= Number(minPrice));
    }

    if (maxPrice !== "" && Number(maxPrice) >= 0) {
      result = result.filter(({ food }) => food.price <= Number(maxPrice));
    }

    if (sortBy === "cheap") {
      result.sort((a, b) => a.food.price - b.food.price);
    } else if (sortBy === "expensive") {
      result.sort((a, b) => b.food.price - a.food.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => Number(b.food.rating) - Number(a.food.rating));
    }

    return result;
  }, [allFoods, search, selectedRestaurant, minPrice, maxPrice, sortBy]);

  const handleAddToCart = (item: CategoryFood) => {
    if (!item.restaurant.isOpen) {
      showNotice("این رستوران در حال حاضر بسته است.", "error");
      return;
    }

    const food: FoodItem = {
      id: item.food.id,
      name: item.food.name,
      restaurant: item.restaurant.name,
      description: item.food.description,
      rating: item.food.rating,
      price: item.food.price,
      originalPrice: 0,
      discount: "",
      image: item.food.image,
    };

    const added = addItem(food);

    if (added) {
      showNotice(`${food.name} به سبد خرید اضافه شد.`, "success");
    } else {
      showNotice("افزودن غذا به سبد خرید لغو شد.", "error");
    }
  };

  const handleFavorite = (item: CategoryFood) => {
    const food: FoodItem = {
      id: item.food.id,
      name: item.food.name,
      restaurant: item.restaurant.name,
      description: item.food.description,
      rating: item.food.rating,
      price: item.food.price,
      originalPrice: 0,
      discount: "",
      image: item.food.image,
    };

    toggleFavoriteFood(food);
  };

  const resetFilters = () => {
    setSearch("");
    setSelectedRestaurant("all");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("default");
  };

  const hasActiveFilters =
    search !== "" ||
    selectedRestaurant !== "all" ||
    minPrice !== "" ||
    maxPrice !== "" ||
    sortBy !== "default";

  if (!categoryName) {
    return (
      <div
        dir="rtl"
        className="mx-auto max-w-7xl px-4 py-12 text-center sm:py-16"
      >
        <Utensils className="mx-auto text-orange-500" size={42} />
        <h1 className="mt-5 text-xl font-black text-white">
          دسته‌بندی موردنظر پیدا نشد.
        </h1>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mt-6 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-black transition hover:bg-orange-400"
        >
          بازگشت به صفحه اصلی
        </button>
      </div>
    );
  }

  return (
    <main
      dir="rtl"
      className="mx-auto w-full max-w-7xl px-4 pb-6 pt-5 sm:px-6 sm:pb-8 sm:pt-8 lg:px-8 lg:pb-12 lg:pt-10"
    >
      {/* Toast Notification */}
      {notice && (
        <div
          key={notice}
          role="status"
          className="fixed right-3 top-20 z-[100] flex w-[calc(100%-48px)] max-w-[320px] animate-[menuReveal_0.3s_ease-out] items-center gap-2 rounded-xl border border-white/10 bg-[#242424]/95 p-3 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:right-4 sm:top-24 sm:w-[calc(100%-32px)] sm:max-w-[360px] sm:gap-3 sm:rounded-2xl sm:p-4"
        >
          <span
            className={`flex size-9 shrink-0 items-center justify-center rounded-lg sm:size-10 sm:rounded-xl ${
              noticeType === "success"
                ? "bg-green-500/15 text-green-400"
                : "bg-red-500/15 text-red-400"
            }`}
          >
            {noticeType === "success" ? (
              <CheckCircle2 size={20} className="sm:h-[23px] sm:w-[23px]" />
            ) : (
              <AlertCircle size={20} className="sm:h-[23px] sm:w-[23px]" />
            )}
          </span>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-black text-white sm:text-sm">
              {noticeType === "success" ? "با موفقیت اضافه شد" : "توجه"}
            </p>
            <p className="mt-1 text-[11px] leading-5 text-gray-300 sm:text-xs">
              {notice}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="بستن پیام"
            className="shrink-0 text-gray-400 transition hover:text-white"
          >
            <X size={16} className="sm:h-[18px] sm:w-[18px]" />
          </button>
        </div>
      )}

      {/* Header */}
      <div className="mb-7 flex items-center gap-3 sm:mb-9">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="بازگشت"
          className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#202020] text-gray-300 transition hover:border-orange-500/40 hover:text-orange-400 sm:size-12"
        >
          <ArrowRight size={20} />
        </button>

        <div className="min-w-0">
          <p className="text-[11px] font-bold tracking-wider text-orange-400 sm:text-xs">
            BEHSHAHR FOOD
          </p>
          <h1 className="mt-1 text-xl font-black text-white sm:text-2xl lg:text-[28px]">
            غذاهای {categoryName}
          </h1>
          <p className="mt-1 text-xs text-gray-400 sm:text-sm">
            انتخاب غذای موردعلاقه از رستوران‌های بهشهر
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6 w-full">
        <div className="flex h-13 w-full items-center overflow-hidden rounded-xl border border-white/10 bg-[#1c1c1c] transition focus-within:border-orange-500/70 focus-within:bg-[#202020] sm:h-14 sm:rounded-2xl lg:h-16">
          <div className="flex h-full shrink-0 items-center justify-center pr-4 pl-3 sm:pr-5 sm:pl-4">
            <Search
              size={24}
              className="!h-[21px] !w-[21px] text-gray-400 sm:!h-6 sm:!w-6"
            />
          </div>

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="نام غذا یا توضیحات آن را جست‌وجو کنید..."
            className="h-full min-w-0 flex-1 bg-transparent text-right !text-[13px] text-white outline-none placeholder:!text-[11px] placeholder:text-gray-500 sm:!text-base sm:placeholder:!text-sm"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="پاک کردن جست‌وجو"
              className="flex h-full shrink-0 items-center justify-center px-4 text-gray-400 transition hover:text-white"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <section className="mb-6 w-full rounded-2xl border border-white/[0.08] bg-[#191919] p-3 shadow-[0_12px_35px_rgba(0,0,0,0.18)] sm:mb-8 sm:p-5 lg:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-400 sm:size-10">
              <SlidersHorizontal size={18} />
            </span>

            <div className="min-w-0">
              <h2 className="text-[13px] font-bold text-white sm:text-base">
                فیلتر و مرتب‌سازی
              </h2>
              <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                غذای مناسب خودت رو راحت‌تر پیدا کن
              </p>
            </div>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-2 text-[11px] font-medium text-orange-400 transition hover:bg-orange-500/10 sm:px-3 sm:text-sm"
            >
              <RotateCcw size={14} className="sm:h-4 sm:w-4" />
              حذف فیلترها
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-4">
          <div className="min-w-0">
            <label
              htmlFor="restaurant-filter"
              className="mb-2 block text-[11px] font-medium text-gray-300 sm:text-sm"
            >
              انتخاب رستوران
            </label>

            <select
              id="restaurant-filter"
              value={selectedRestaurant}
              onChange={(event) => setSelectedRestaurant(event.target.value)}
              className="h-11 w-full min-w-0 rounded-xl border border-white/10 bg-[#252525] px-3 text-xs text-white outline-none transition focus:border-orange-500/60 sm:h-12 sm:text-sm"
            >
              <option value="all">همه رستوران‌ها</option>
              {restaurantMenus.map((menu) => (
                <option key={menu.restaurant.id} value={menu.restaurant.id}>
                  {menu.restaurant.name}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="min-price"
              className="mb-2 block text-[11px] font-medium text-gray-300 sm:text-sm"
            >
              حداقل قیمت (تومان)
            </label>

            <input
              id="min-price"
              type="number"
              min="0"
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
              placeholder="مثلاً ۱۰۰۰۰۰"
              className="h-11 w-full min-w-0 rounded-xl border border-white/10 bg-[#252525] px-3 text-xs text-white outline-none transition placeholder:text-[10px] placeholder:text-gray-500 focus:border-orange-500/60 sm:h-12 sm:text-sm sm:placeholder:text-xs"
            />
          </div>

          <div className="min-w-0">
            <label
              htmlFor="max-price"
              className="mb-2 block text-[11px] font-medium text-gray-300 sm:text-sm"
            >
              حداکثر قیمت (تومان)
            </label>

            <input
              id="max-price"
              type="number"
              min="0"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              placeholder="مثلاً ۳۰۰۰۰۰"
              className="h-11 w-full min-w-0 rounded-xl border border-white/10 bg-[#252525] px-3 text-xs text-white outline-none transition placeholder:text-[10px] placeholder:text-gray-500 focus:border-orange-500/60 sm:h-12 sm:text-sm sm:placeholder:text-xs"
            />
          </div>

          <div className="min-w-0">
            <label
              htmlFor="sort-filter"
              className="mb-2 block text-[11px] font-medium text-gray-300 sm:text-sm"
            >
              مرتب‌سازی غذاها
            </label>

            <select
              id="sort-filter"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="h-11 w-full min-w-0 rounded-xl border border-white/10 bg-[#252525] px-3 text-xs text-white outline-none transition focus:border-orange-500/60 sm:h-12 sm:text-sm"
            >
              <option value="default">پیش‌فرض</option>
              <option value="cheap">ارزان‌ترین</option>
              <option value="expensive">گران‌ترین</option>
              <option value="rating">بالاترین امتیاز</option>
            </select>
          </div>
        </div>
      </section>

      {/* Results heading */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-black text-white sm:text-lg">
            فهرست غذاها
          </h2>
          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            غذاهای موجود در دسته {categoryName}
          </p>
        </div>

        <span className="shrink-0 rounded-lg border border-orange-500/20 bg-orange-500/10 px-3 py-2 text-xs font-bold text-orange-400 sm:text-sm">
          {formatPrice(filteredFoods.length)} غذا
        </span>
      </div>

      {/* Food Cards */}
      {filteredFoods.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4">
          {filteredFoods.map((item) => {
            const favorite = isFavoriteFood(item.food.id);

            return (
              <article
                key={`${item.restaurant.id}-${item.food.id}`}
                className="group overflow-hidden rounded-2xl border border-white/[0.07] bg-[#1b1b1b] shadow-[0_8px_25px_rgba(0,0,0,0.15)] transition duration-300 hover:-translate-y-1 hover:border-orange-500/30 hover:shadow-[0_15px_35px_rgba(0,0,0,0.3)]"
              >
                <div className="relative h-[145px] overflow-hidden sm:h-[165px] lg:h-[190px]">
                  <img
                    src={item.food.image}
                    alt={item.food.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

                  <button
                    type="button"
                    onClick={() => handleFavorite(item)}
                    aria-label={
                      favorite
                        ? "حذف از علاقه‌مندی‌ها"
                        : "افزودن به علاقه‌مندی‌ها"
                    }
                    aria-pressed={favorite}
                    className={`absolute left-2.5 top-2.5 flex size-8 items-center justify-center rounded-full border backdrop-blur-md transition sm:left-3 sm:top-3 sm:size-9 lg:size-10 ${
                      favorite
                        ? "border-red-500 bg-red-500 text-white"
                        : "border-white/20 bg-black/45 text-white hover:border-red-500 hover:bg-red-500"
                    }`}
                  >
                    <Heart
                      size={16}
                      className="sm:h-[17px] sm:w-[17px] lg:h-[18px] lg:w-[18px]"
                      fill={favorite ? "currentColor" : "none"}
                    />
                  </button>

                  <span className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-lg border border-white/10 bg-black/55 px-2 py-1 text-[10px] font-bold text-yellow-400 backdrop-blur-md sm:bottom-3 sm:right-3 sm:px-2.5 sm:py-1.5 sm:text-xs">
                    <Star size={12} fill="currentColor" />
                    {item.food.rating}
                  </span>

                  {!item.restaurant.isOpen && (
                    <span className="absolute right-2.5 top-2.5 rounded-lg bg-black/75 px-2.5 py-1 text-[10px] font-bold text-red-400 sm:right-3 sm:top-3 sm:px-3 sm:py-1.5 sm:text-[11px]">
                      رستوران بسته است
                    </span>
                  )}
                </div>

                <div className="p-3 sm:p-3.5 lg:p-4">
                  <h3 className="text-sm font-black leading-6 text-white sm:text-[15px] lg:text-base">
                    {item.food.name}
                  </h3>

                  <p className="mt-1 text-[11px] font-medium text-orange-400 sm:text-xs lg:text-[13px]">
                    {item.restaurant.name}
                  </p>

                  <p className="mt-2 min-h-[42px] text-xs leading-5 text-gray-400 sm:mt-3 sm:min-h-[46px] sm:text-[13px] sm:leading-6">
                    {item.food.description}
                  </p>

                  <div className="mt-3 flex w-full items-center justify-between gap-2 border-t border-white/[0.08] pt-3 sm:mt-4 sm:pt-4">
                    <div className="min-w-0">
                      <p className="text-[9px] text-gray-500 sm:text-xs">
                        قیمت محصول
                      </p>

                      <p className="mt-1 whitespace-nowrap text-xs font-black text-orange-400 sm:text-sm lg:text-base">
                        {formatPrice(item.food.price)}
                        <span className="mr-1 text-[9px] font-medium text-gray-400 sm:text-[10px] lg:text-xs">
                          تومان
                        </span>
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={!item.restaurant.isOpen}
                      onClick={() => handleAddToCart(item)}
                      className="inline-flex h-8 shrink-0 items-center justify-center gap-1 rounded-lg bg-orange-500 px-2 text-black transition hover:bg-orange-400 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 sm:h-11 sm:gap-2 sm:rounded-xl sm:px-4 lg:h-12 lg:px-5"
                    >
                      <ShoppingCart className="!h-3 !w-3 shrink-0 sm:!h-[17px] sm:!w-[17px] lg:!h-[18px] lg:!w-[18px]" />

                      <span className="whitespace-nowrap text-[9px] font-black sm:text-[13px] lg:text-sm">
                        سفارش غذا
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/[0.07] bg-[#191919] px-5 py-10 text-center sm:py-14">
          <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-400">
            <Search size={30} />
          </span>

          <h3 className="mt-5 text-lg font-black text-white">
            غذایی پیدا نشد!
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-7 text-gray-400">
            با فیلترها یا عبارت جست‌وجوی فعلی غذایی پیدا نکردیم. فیلترها رو
            تغییر بده و دوباره امتحان کن.
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-orange-500 px-5 text-sm font-bold text-black transition hover:bg-orange-400"
          >
            <RotateCcw size={16} />
            پاک کردن فیلترها
          </button>
        </div>
      )}
    </main>
  );
}

export default CategoryFoods;
