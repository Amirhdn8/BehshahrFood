"use client";

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "../lib/navigation";
import {
  Search,
  Star,
  Clock3,
  Bike,
  Heart,
  ArrowLeft,
  SlidersHorizontal,
  Store,
  RotateCcw,
  Utensils,
} from "lucide-react";

import { useFavorites } from "../contexts/FavoritesContext";

type SortOption = "recommended" | "rating" | "delivery";

type Restaurant = {
  id: string | number;
  name: string;
  category: string;
  rating: string;
  deliveryTime: string;
  deliveryCost: string;
  image: string;
  discount: string;
  isOpen: boolean;
  featured?: boolean;
};

const fallbackImage =
  "https://cdn.stocksnap.io/img-thumbs/960w/restaurant-bar_THXU08ODDE.jpg";

function mapRestaurant(r: any): Restaurant {
  return {
    id: r.id,
    name: r.name || "رستوران",
    category: r.category || "رستوران",
    rating: r.rating ? String(r.rating) : "جدید",
    deliveryTime: r.deliveryTime || "زمان ارسال متغیر",
    deliveryCost: r.deliveryCost || "هزینه ارسال متغیر",
    image: r.image || fallbackImage,
    discount: r.discount || "",
    isOpen: Boolean(r.isOpen),
    featured: Boolean(r.featured),
  };
}

function Restaurants() {
  const navigate = useNavigate();

  const { toggleFavoriteRestaurant, isFavoriteRestaurant } = useFavorites();

  const [searchValue, setSearchValue] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("همه");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("recommended");

  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let active = true;

    async function loadRestaurants() {
      try {
        setLoading(true);
        setLoadError("");

        const response = await fetch("/api/restaurants", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(
            `دریافت رستوران‌ها ناموفق بود. کد خطا: ${response.status}`,
          );
        }

        const data = await response.json();

        if (!Array.isArray(data.restaurants)) {
          throw new Error("ساختار پاسخ سرور معتبر نیست.");
        }

        const apiRestaurants: Restaurant[] = data.restaurants
          .filter(
            (restaurant: any) =>
              restaurant &&
              restaurant.id !== undefined &&
              restaurant.id !== null &&
              String(restaurant.id).trim() !== "",
          )
          .map(mapRestaurant);

        apiRestaurants.sort((a, b) => Number(b.featured) - Number(a.featured));

        if (active) {
          setRestaurants(apiRestaurants);
        }
      } catch (error) {
        console.error("Restaurants API Error:", error);

        if (active) {
          setRestaurants([]);
          setLoadError(
            error instanceof Error
              ? error.message
              : "خطا در دریافت فهرست رستوران‌ها",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadRestaurants();

    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(
    () => ["همه", ...new Set(restaurants.map((item) => item.category))],
    [restaurants],
  );

  const normalizeDigits = (value: string) =>
    value.replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)));

  const getDeliveryMinutes = (value: string) => {
    const normalized = normalizeDigits(value);
    const numbers = normalized.match(/\d+/g);

    return numbers ? Number(numbers[0]) : 999;
  };

  const filteredRestaurants = useMemo(() => {
    let result = [...restaurants];

    if (searchValue.trim()) {
      const search = searchValue.trim().toLowerCase();

      result = result.filter(
        (restaurant) =>
          restaurant.name.toLowerCase().includes(search) ||
          restaurant.category.toLowerCase().includes(search),
      );
    }

    if (selectedCategory !== "همه") {
      result = result.filter(
        (restaurant) => restaurant.category === selectedCategory,
      );
    }

    if (selectedStatus === "open") {
      result = result.filter((restaurant) => restaurant.isOpen);
    } else if (selectedStatus === "closed") {
      result = result.filter((restaurant) => !restaurant.isOpen);
    }

    if (sortBy === "rating") {
      result.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0));
    }

    if (sortBy === "delivery") {
      result.sort(
        (a, b) =>
          getDeliveryMinutes(a.deliveryTime) -
          getDeliveryMinutes(b.deliveryTime),
      );
    }

    return result;
  }, [restaurants, searchValue, selectedCategory, selectedStatus, sortBy]);

  const handleOpenMenu = (restaurant: Restaurant) => {
    if (
      restaurant.id === undefined ||
      restaurant.id === null ||
      String(restaurant.id).trim() === ""
    ) {
      console.error("Restaurant ID is invalid:", restaurant);
      return;
    }

    navigate(`/restaurant/${encodeURIComponent(String(restaurant.id))}`, {
      state: { restaurant },
    });
  };

  const resetFilters = () => {
    setSearchValue("");
    setSelectedCategory("همه");
    setSelectedStatus("all");
    setSortBy("recommended");
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#101010] px-4 pb-12 pt-7 sm:px-6 sm:pt-10 lg:px-8 lg:pb-16"
    >
      <div className="mx-auto w-full max-w-[1380px]">
        <div className="mb-7 sm:mb-9">
          <div className="mb-2 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.8)]" />

              <span className="text-[10px] font-bold tracking-wider text-orange-400 sm:text-xs">
                BEHSHAHR FOOD
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex shrink-0 items-center gap-1.5 text-[11px] font-bold text-gray-400 transition-colors hover:text-orange-400 sm:gap-2 sm:text-xs lg:text-sm"
            >
              <ArrowLeft className="size-3.5 sm:size-4 lg:size-[18px]" />
              <span>بازگشت</span>
            </button>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl font-black text-white sm:text-3xl lg:text-4xl">
                همه رستوران‌های <span className="text-orange-500">بهشهر</span>
              </h1>

              <p className="mt-2 text-xs leading-6 text-gray-500 sm:text-sm">
                رستوران مورد علاقه‌ات رو پیدا کن و غذای دلخواهت رو سفارش بده.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#1a1a1a] px-3 py-2">
              <Store size={17} className="text-orange-400" />
              <span className="text-xs font-bold text-white sm:text-sm">
                {restaurants.length} رستوران
              </span>
            </div>
          </div>
        </div>

        <div className="mb-5 w-full sm:mb-6 lg:mb-7">
          <div className="relative w-full">
            <Search className="absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-orange-400 sm:right-4 sm:size-[18px] lg:size-5" />

            <input
              type="text"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="جست‌وجوی نام یا نوع رستوران..."
              className="h-10 w-full rounded-xl border border-white/[0.08] bg-[#1a1a1a] pr-10 pl-3 text-[11px] text-white outline-none transition-all placeholder:text-gray-600 focus:border-orange-500/50 focus:bg-[#202020] sm:h-12 sm:rounded-2xl sm:pr-12 sm:pl-4 sm:text-xs lg:h-14 lg:text-sm"
            />
          </div>
        </div>

        <div className="mb-7 rounded-2xl border border-white/[0.07] bg-[#191919] p-3 sm:mb-9 sm:rounded-3xl sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <SlidersHorizontal size={17} className="text-orange-400" />
            <h2 className="text-sm font-black text-white">فیلتر و مرتب‌سازی</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="mb-2 block text-[11px] font-bold text-gray-400 sm:text-xs">
                نوع رستوران
              </label>

              <select
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
                className="h-11 w-full rounded-xl border border-white/10 bg-[#242424] px-3 text-xs text-white outline-none focus:border-orange-500/50 sm:text-sm"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-[11px] font-bold text-gray-400 sm:text-xs">
                وضعیت رستوران
              </label>

              <select
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
                className="h-11 w-full rounded-xl border border-white/10 bg-[#242424] px-3 text-xs text-white outline-none focus:border-orange-500/50 sm:text-sm"
              >
                <option value="all">همه رستوران‌ها</option>
                <option value="open">فقط رستوران‌های باز</option>
                <option value="closed">فقط رستوران‌های بسته</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-[11px] font-bold text-gray-400 sm:text-xs">
                مرتب‌سازی
              </label>

              <select
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value as SortOption)
                }
                className="h-11 w-full rounded-xl border border-white/10 bg-[#242424] px-3 text-xs text-white outline-none focus:border-orange-500/50 sm:text-sm"
              >
                <option value="recommended">پیشنهادی</option>
                <option value="rating">بالاترین امتیاز</option>
                <option value="delivery">سریع‌ترین ارسال</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
            <p className="text-[11px] text-gray-500 sm:text-xs">
              نمایش{" "}
              <span className="font-bold text-orange-400">
                {filteredRestaurants.length}
              </span>{" "}
              رستوران از {restaurants.length} رستوران
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="flex items-center gap-1 rounded-lg px-1.5 py-1 text-gray-400 transition hover:bg-orange-500/10 hover:text-orange-400 sm:gap-2 sm:px-3 sm:py-2 lg:gap-2.5 lg:px-3.5"
            >
              <RotateCcw className="size-2.5 shrink-0 sm:size-3.5 lg:size-4" />

              <span className="!text-[12px] !font-bold sm:!text-xs lg:!text-sm">
                پاک کردن فیلترها
              </span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-white/[0.07] bg-[#191919]">
            <div className="size-10 animate-spin rounded-full border-4 border-white/10 border-t-orange-500" />
            <p className="mt-4 text-sm text-gray-400">
              در حال دریافت رستوران‌ها...
            </p>
          </div>
        ) : loadError ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-red-500/20 bg-[#191919] px-5 py-10 text-center">
            <Store size={34} className="text-red-400" />

            <h3 className="mt-4 text-base font-black text-white">
              دریافت رستوران‌ها ناموفق بود
            </h3>

            <p className="mt-2 max-w-md text-xs leading-6 text-gray-400">
              {loadError}
            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-xs font-black text-black transition hover:bg-orange-400"
            >
              <RotateCcw size={14} />
              تلاش دوباره
            </button>
          </div>
        ) : filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4">
            {filteredRestaurants.map((restaurant) => {
              const isFavorite = isFavoriteRestaurant(restaurant.id);

              return (
                <article
                  key={restaurant.id}
                  className="group min-w-0 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#1a1a1a] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/30 hover:shadow-[0_12px_35px_rgba(249,115,22,0.08)] sm:rounded-3xl"
                >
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
                        isFavorite
                          ? "حذف از علاقه‌مندی‌ها"
                          : "افزودن به علاقه‌مندی‌ها"
                      }
                      aria-pressed={isFavorite}
                      onClick={() => toggleFavoriteRestaurant(restaurant)}
                      className={`absolute left-2 top-2 flex size-7 items-center justify-center rounded-full border border-white/20 backdrop-blur-md transition-all duration-300 hover:scale-110 sm:left-3 sm:top-3 sm:size-9 ${
                        isFavorite
                          ? "border-red-500 bg-red-500 text-white"
                          : "bg-black/40 text-white hover:bg-red-500"
                      }`}
                    >
                      <Heart
                        size={14}
                        className="sm:hidden"
                        fill={isFavorite ? "currentColor" : "none"}
                      />
                      <Heart
                        size={16}
                        className="hidden sm:block"
                        fill={isFavorite ? "currentColor" : "none"}
                      />
                    </button>

                    <span
                      className={`absolute bottom-2 right-2 rounded-md px-1.5 py-0.5 text-[8px] font-bold sm:bottom-3 sm:right-3 sm:rounded-lg sm:px-2 sm:py-1 sm:text-[9px] lg:text-[10px] ${
                        restaurant.isOpen
                          ? "bg-green-500/90 text-white"
                          : "bg-red-500/90 text-white"
                      }`}
                    >
                      {restaurant.isOpen ? "اکنون باز است" : "فعلاً بسته است"}
                    </span>
                  </div>

                  <div className="p-2.5 sm:p-3.5 lg:p-4">
                    <div className="mb-1.5 flex items-start justify-between gap-1 sm:mb-2">
                      <h3 className="truncate text-[11px] font-black text-white transition-colors group-hover:text-orange-400 sm:text-sm lg:text-base">
                        {restaurant.name}
                      </h3>

                      <span className="flex shrink-0 items-center gap-0.5 rounded-md bg-yellow-500/10 px-1 py-1 text-[9px] font-bold text-yellow-400 sm:gap-1 sm:rounded-lg sm:px-1.5 sm:text-xs">
                        <Star
                          size={10}
                          fill="currentColor"
                          className="sm:hidden"
                        />
                        <Star
                          size={12}
                          fill="currentColor"
                          className="hidden sm:block"
                        />
                        {restaurant.rating}
                      </span>
                    </div>

                    <p className="mb-2.5 truncate text-[9px] text-gray-500 sm:mb-3 sm:text-[11px] lg:text-xs">
                      {restaurant.category}
                    </p>

                    <div className="space-y-1.5 border-t border-white/[0.07] pt-2.5 sm:space-y-2 sm:pt-3">
                      <div className="flex items-center gap-1.5 text-gray-400">
                        <Clock3 className="size-3 shrink-0 text-orange-400 sm:size-[14px]" />
                        <span className="text-[9px] sm:text-[11px] lg:text-[13px]">
                          {restaurant.deliveryTime}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 text-gray-400">
                        <Bike className="size-3 shrink-0 text-orange-400 sm:size-[14px]" />
                        <span className="text-[9px] sm:text-[11px] lg:text-[13px]">
                          {restaurant.deliveryCost}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenMenu(restaurant)}
                      className="mt-2.5 flex h-8 w-full items-center justify-center gap-1 rounded-lg bg-white/[0.05] !text-[9px] !font-bold text-white transition-all duration-300 hover:bg-orange-500 hover:text-black sm:mt-3 sm:h-10 sm:gap-1.5 sm:rounded-xl sm:!text-xs lg:mt-4 lg:h-11 lg:gap-2 lg:!text-sm"
                    >
                      <span>مشاهده منو</span>
                      <ArrowLeft className="size-3 sm:size-3.5 lg:size-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-[#191919] px-5 py-10 text-center">
            <div className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-orange-500/10">
              <Utensils size={28} className="text-orange-400" />
            </div>

            <h3 className="text-base font-black text-white sm:text-lg">
              رستورانی پیدا نشد!
            </h3>

            <p className="mt-2 max-w-sm text-xs leading-6 text-gray-500 sm:text-sm">
              در حال حاضر رستوران تأییدشده‌ای برای نمایش وجود ندارد، یا با عبارت
              جست‌وجو و فیلترهای انتخاب‌شده نتیجه‌ای پیدا نشد.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-xs font-black text-black transition hover:bg-orange-400"
            >
              <RotateCcw size={14} />
              پاک کردن فیلترها
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default Restaurants;
