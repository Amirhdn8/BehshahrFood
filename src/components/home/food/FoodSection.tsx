"use client";

import { useEffect, useState } from "react";
import { useNavigate } from "../../../lib/navigation";
import {
  Star,
  Heart,
  ShoppingCart,
  Eye,
  Check,
  CheckCircle2,
  X,
} from "lucide-react";

import FoodDetails, { type FoodItem } from "./FoodDetailModal";
import { useCart } from "../../../contexts/CartContext";
import { useFavorites } from "../../../contexts/FavoritesContext";

const foods: FoodItem[] = [
  {
    id: 1,
    name: "برگر مخصوص بهشهر",
    restaurant: "فست فود نمونه",
    description: "برگر گوشت دست‌ساز با پنیر چدار، کاهو، گوجه و سس مخصوص",
    rating: "4.9",
    price: 185000,
    originalPrice: 220000,
    discount: "۱۶٪ تخفیف",
    image: "https://cdn.stocksnap.io/img-thumbs/960w/ham-burger_JSFGN9B9CV.jpg",
  },
  {
    id: 2,
    name: "مرغ سوخاری ویژه",
    restaurant: "فست فود نمونه",
    description: "مرغ سوخاری ترد و طلایی با ادویه مخصوص و سس دست‌ساز",
    rating: "4.8",
    price: 210000,
    originalPrice: 250000,
    discount: "۱۶٪ تخفیف",
    image:
      "https://cdn.stocksnap.io/img-thumbs/960w/fried%20chicken-wings_965IKP653U.jpg",
  },
  {
    id: 3,
    name: "پیتزای پپرونی",
    restaurant: "پیتزا نمونه",
    description: "پیتزای ایتالیایی با پنیر کش‌دار، پپرونی و سس مخصوص",
    rating: "4.9",
    price: 275000,
    originalPrice: 310000,
    discount: "۱۱٪ تخفیف",
    image:
      "https://cdn.stocksnap.io/img-thumbs/960w/sliced-homemade_5BADCUBZS9.jpg",
  },
  {
    id: 4,
    name: "جوجه کباب",
    restaurant: "کبابی نمونه",
    description: "دو سیخ کباب کوبیده تازه همراه برنج زعفرانی و گوجه کبابی",
    rating: "4.7",
    price: 320000,
    originalPrice: 0,
    discount: "",
    image:
      "https://cdn.stocksnap.io/img-thumbs/960w/kabob-skewers_LVXXHV4D98.jpg",
  },
];

function formatPrice(price: number) {
  return new Intl.NumberFormat("fa-IR").format(price);
}

function FoodSection() {
  const navigate = useNavigate();

  const [featuredFoods, setFeaturedFoods] = useState<FoodItem[] | null>(null);
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [notification, setNotification] = useState<{
    foodName: string;
    id: number;
  } | null>(null);

  const { items, addItem } = useCart();
  const { toggleFavoriteFood, isFavoriteFood } = useFavorites();

  useEffect(() => {
    fetch("/api/public/featured", { cache: "no-store" }).then(r => r.json()).then(data => {
      const selected = Array.isArray(data.foods) ? data.foods.map((f: any, i: number) => ({ id: f.id, name: f.name, restaurant: f.restaurantName, description: f.description, rating: "جدید", price: f.price, originalPrice: 0, discount: "", image: f.image || foods[i % foods.length].image })) : [];
      const ids = new Set(selected.map((food: FoodItem) => String(food.id)));
      const fallback = foods.filter(food => !ids.has(String(food.id)));
      setFeaturedFoods([...selected, ...fallback].slice(0, 4));
    }).catch(() => setFeaturedFoods(null));
  }, []);

  useEffect(() => {
    if (!notification) return;

    const timer = window.setTimeout(() => {
      setNotification(null);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [notification]);

  const addToCart = (food: FoodItem, quantity = 1) => {
    return addItem(food, quantity);
  };

  const handleQuickAdd = (food: FoodItem) => {
    const added = addToCart(food, 1);

    if (added) {
      setNotification({
        foodName: food.name,
        id: Date.now(),
      });
    }
  };

  // موبایل و تبلت: ورود به صفحه جزئیات
  // دسکتاپ: نمایش مودال در همان صفحه
  const handleFoodDetails = (food: FoodItem) => {
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

    console.log("FOOD DETAILS CLICK:", {
      food: food.name,
      isDesktop,
      width: window.innerWidth,
    });

    if (isDesktop) {
      setSelectedFood(food);
      return;
    }

    navigate(`/food/${food.id}`, {
      state: { food },
    });
  };

  return (
    <>
      <div
        dir="rtl"
        className={`fixed right-3 top-20 z-[100] w-[calc(100%-24px)] max-w-sm transition-all duration-500 ease-out sm:right-6 sm:top-24 ${
          notification
            ? "translate-x-0 opacity-100"
            : "pointer-events-none translate-x-[120%] opacity-0"
        }`}
      >
        {notification && (
          <div
            key={notification.id}
            className="flex items-center gap-3 rounded-xl border border-orange-500/30 bg-[#242424] p-3.5 shadow-[0_10px_35px_rgba(0,0,0,0.5)] sm:p-4"
          >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-green-500/15 text-green-400">
              <CheckCircle2 size={21} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-black text-white sm:text-sm">
                سفارش با موفقیت اضافه شد
              </p>

              <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
                {notification.foodName} به سبد خرید اضافه شد.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setNotification(null)}
              aria-label="بستن اعلان"
              className="flex size-7 shrink-0 items-center justify-center rounded-lg text-gray-400 transition hover:bg-white/10 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>
        )}
      </div>

      <section className="mx-auto w-full max-w-[1380px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-6 flex items-end justify-between gap-2 sm:mb-8 sm:gap-4 lg:mb-9">
          <div className="min-w-0">
            <div className="mb-1.5 flex items-center gap-1.5 sm:mb-2 sm:gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.8)] sm:h-2 sm:w-2" />
              <span className="text-[9px] font-bold tracking-wider text-orange-400 sm:text-[11px] lg:text-xs">
                BEHSHAHR FOOD
              </span>
            </div>

            <h2 className="text-[17px] font-black text-white sm:text-[22px] lg:text-3xl">
              غذاهای <span className="text-orange-500">محبوب</span>
            </h2>

            <p className="mt-1.5 text-[9px] leading-5 text-gray-500 sm:mt-2 sm:text-xs lg:text-sm">
              خوشمزه‌ترین انتخاب‌ها برای یک وعده دلچسب!
            </p>
          </div>
        </div>

        <div
          dir="rtl"
          className="flex items-stretch gap-3 overflow-x-auto overflow-y-hidden snap-x snap-proximity scroll-smooth pb-3 pl-5 sm:gap-4 sm:pl-6 lg:gap-5 lg:pl-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {(featuredFoods ?? foods).slice(0, 4).map((food) => {
            const isFavorite = isFavoriteFood(food.id);
            const isAdded = items.some((item) => item.food.id === food.id);

            return (
              <article
                key={food.id}
                className="group flex h-full w-[calc((100%-12px)/2)] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#1a1a1a] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/30 hover:shadow-[0_12px_35px_rgba(249,115,22,0.12)] sm:w-[calc((100%-32px)/3)] sm:rounded-3xl lg:w-[calc((100%-60px)/4)]"
              >
                <div className="relative aspect-[1.2/1] shrink-0 overflow-hidden">
                  <img
                    src={food.image}
                    alt={food.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                  {food.discount && (
                    <span className="absolute right-2 top-2 rounded-md bg-orange-500 px-1.5 py-1 text-[9px] font-black text-black sm:right-3 sm:top-3 sm:rounded-lg sm:px-2 sm:text-xs">
                      {food.discount}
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
                    onClick={() => toggleFavoriteFood(food)}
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

                  <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-md bg-black/60 px-1.5 py-1 text-[9px] font-bold text-yellow-400 backdrop-blur-md sm:bottom-3 sm:right-3 sm:rounded-lg sm:px-2 sm:text-xs">
                    <Star size={11} fill="currentColor" />
                    {food.rating}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-2 sm:p-3.5 lg:p-4">
                  <h3 className="truncate text-[11px] font-black text-white transition-colors group-hover:text-orange-400 sm:text-sm lg:text-base">
                    {food.name}
                  </h3>

                  <p className="mt-1 truncate text-[9px] text-gray-500 sm:text-[11px] lg:text-xs">
                    {food.restaurant}
                  </p>

                  <div className="mt-3 flex min-h-[54px] flex-nowrap items-center justify-between gap-1 border-t border-white/[0.07] pt-2.5 sm:mt-4 sm:min-h-[62px] sm:pt-3">
                    <div className="flex min-w-0 flex-col justify-center gap-1">
                      {food.originalPrice > 0 ? (
                        <span className="whitespace-nowrap text-[9px] text-gray-500 line-through sm:text-[11px]">
                          {formatPrice(food.originalPrice)} تومان
                        </span>
                      ) : (
                        <span className="invisible text-[9px] sm:text-[11px]">
                          -
                        </span>
                      )}

                      <span className="whitespace-nowrap text-[11px] font-black text-orange-400 sm:text-sm lg:text-base">
                        {formatPrice(food.price)} تومان
                      </span>
                    </div>

                    {food.discount && (
                      <span className="shrink-0 text-[8px] font-bold text-green-400 sm:text-[10px]">
                        قیمت ویژه
                      </span>
                    )}
                  </div>

                  <div className="food-actions mt-auto flex h-9 w-full shrink-0 items-center gap-2 pt-1 sm:h-10 lg:mt-4 lg:h-11">
                    <button
                      type="button"
                      onClick={() => handleFoodDetails(food)}
                      className="food-details-btn flex h-full min-w-0 flex-1 items-center justify-center gap-1.5 rounded-lg bg-orange-500 px-2 text-[10px] font-bold text-black transition-all duration-300 hover:bg-orange-400 sm:text-xs"
                    >
                      <Eye size={15} />
                      <span>جزئیات</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleQuickAdd(food)}
                      aria-label="افزودن به سبد خرید"
                      title="افزودن به سبد خرید"
                      className={`food-cart-btn flex h-full w-10 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 sm:w-11 ${
                        isAdded
                          ? "border-green-500/40 bg-green-500/15 text-green-400"
                          : "border-orange-500/50 bg-[#292929] text-orange-400 hover:bg-orange-500 hover:text-black"
                      }`}
                    >
                      {isAdded ? (
                        <Check size={18} />
                      ) : (
                        <ShoppingCart size={18} />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <FoodDetails
        food={selectedFood}
        onClose={() => setSelectedFood(null)}
        onAddToCart={addToCart}
      />
    </>
  );
}

export default FoodSection;
