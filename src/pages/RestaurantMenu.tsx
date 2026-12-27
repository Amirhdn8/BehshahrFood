"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "../lib/navigation";
import {
  ArrowRight,
  Search,
  Star,
  Clock3,
  Bike,
  Heart,
  ShoppingBag,
  SlidersHorizontal,
  ShoppingCart,
  Eye,
} from "lucide-react";

import RestaurantMenuModal, {
  type MenuFood,
} from "../components/home/RestaurantMenuModal";

import { useCart } from "../contexts/CartContext";
import { useFavorites } from "../contexts/FavoritesContext";
import type { FoodItem } from "../components/home/FoodDetailModal";

import { restaurantMenus } from "../data/restaurantMenus";

type RestaurantView = {
  id: string | number;
  name: string;
  category: string;
  rating: string;
  deliveryTime: string;
  deliveryCost: string;
  image: string;
  discount: string;
  isOpen: boolean;
};

type ApiRestaurant = {
  id?: string | number;
  name?: string;
  category?: string;
  image?: string;
  isOpen?: boolean;
  description?: string;
  address?: string;
};

type ApiFood = {
  id: string;
  name: string;
  description?: string;
  category?: string;
  price: number;
  image?: string;
  isAvailable?: boolean;
};

const categories = [
  "همه غذاها",
  "برگر",
  "پیتزا",
  "ساندویچ",
  "سوخاری",
  "کباب",
  "نوشیدنی",
  "غذای ایرانی",
  "سالاد",
  "دسر",
  "بستنی",
];

const fallbackImage =
  "https://cdn.stocksnap.io/img-thumbs/960w/restaurant-bar_THXU08ODDE.jpg";

function formatPrice(price: number) {
  return new Intl.NumberFormat("fa-IR").format(price) + " تومان";
}

function mapApiFood(food: ApiFood, index: number): MenuFood {
  const numericId =
    Number(String(food.id).replace(/\D/g, "").slice(-8)) || 90000 + index;

  return {
    id: numericId,
    name: food.name || "غذا",
    description: food.description || "",
    category: food.category || "سایر",
    price: Number(food.price) || 0,
    image: food.image || fallbackImage,
    rating: "جدید",
  };
}

function RestaurantMenu() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams<{ id: string }>();

  const { addItem } = useCart();
  const { toggleFavoriteFood, isFavoriteFood } = useFavorites();

  const restaurantFromState = location.state?.restaurant as
    | Partial<RestaurantView>
    | undefined;

  const restaurantData = restaurantMenus.find(
    (item) => String(item.restaurant.id) === String(id),
  );

  const fallbackRestaurant = restaurantData?.restaurant;

  const [apiRestaurant, setApiRestaurant] = useState<ApiRestaurant | null>(
    null,
  );

  const [apiFoods, setApiFoods] = useState<MenuFood[] | null>(null);

  const [menuLoading, setMenuLoading] = useState(true);

  const [menuError, setMenuError] = useState("");

  const [activeCategoryState, setActiveCategory] = useState("همه غذاها");
  const [search, setSearch] = useState("");
  const [notification, setNotification] = useState("");
  const [selectedFood, setSelectedFood] = useState<MenuFood | null>(null);

  useEffect(() => {
    if (!id) return;

    let active = true;

    async function loadRestaurantMenu() {
      setMenuLoading(true);
      setMenuError("");

      try {
        const response = await fetch(
          `/api/restaurants/${encodeURIComponent(String(id))}/menu`,
          { cache: "no-store" },
        );

        if (!response.ok) {
          const errorBody = await response.text();

          console.error(
            "RESTAURANT MENU DEBUG => " +
              "ID: " +
              String(id) +
              " | STATUS: " +
              String(response.status) +
              " | URL: " +
              response.url +
              " | BODY: " +
              errorBody,
          );

          throw new Error("خطای دریافت منوی رستوران");
        }

        const data = await response.json();

        if (!active) return;

        if (!data?.restaurant) {
          throw new Error("اطلاعات این رستوران پیدا نشد.");
        }

        setApiRestaurant(data.restaurant);

        const receivedFoods: ApiFood[] = Array.isArray(data.foods)
          ? data.foods
          : [];

        setApiFoods(
          receivedFoods
            .filter((food) => food.isAvailable !== false)
            .map(mapApiFood),
        );
      } catch (error) {
        if (!active) return;

        console.error("Restaurant menu error:", error);

        setMenuError(
          error instanceof Error
            ? error.message
            : "خطا در دریافت اطلاعات رستوران.",
        );
      } finally {
        if (active) {
          setMenuLoading(false);
        }
      }
    }

    loadRestaurantMenu();

    return () => {
      active = false;
    };
  }, [id]);

  const restaurant: RestaurantView = {
    id:
      apiRestaurant?.id ??
      restaurantFromState?.id ??
      fallbackRestaurant?.id ??
      id ??
      "",

    name:
      apiRestaurant?.name ||
      restaurantFromState?.name ||
      fallbackRestaurant?.name ||
      "رستوران",

    category:
      apiRestaurant?.category ||
      restaurantFromState?.category ||
      fallbackRestaurant?.category ||
      "رستوران",

    rating: restaurantFromState?.rating || fallbackRestaurant?.rating || "جدید",

    deliveryTime:
      restaurantFromState?.deliveryTime ||
      fallbackRestaurant?.deliveryTime ||
      "زمان ارسال متغیر",

    deliveryCost:
      restaurantFromState?.deliveryCost ||
      fallbackRestaurant?.deliveryCost ||
      "هزینه ارسال متغیر",

    image:
      apiRestaurant?.image ||
      restaurantFromState?.image ||
      fallbackRestaurant?.image ||
      fallbackImage,

    discount:
      restaurantFromState?.discount || fallbackRestaurant?.discount || "",

    isOpen:
      apiRestaurant?.isOpen ??
      restaurantFromState?.isOpen ??
      fallbackRestaurant?.isOpen ??
      false,
  };

  const restaurantIsOpen = restaurant.isOpen;

  const foods: MenuFood[] = apiFoods ?? restaurantData?.foods ?? [];

  const availableCategories = useMemo(() => {
    const foodCategories = foods
      .map((food) => food.category)
      .filter((category): category is string => Boolean(category));

    return [
      "همه غذاها",
      ...new Set([...categories.slice(1), ...foodCategories]),
    ];
  }, [foods]);

  useEffect(() => {
    if (
      activeCategoryState !== "همه غذاها" &&
      !availableCategories.includes(activeCategoryState)
    ) {
      setActiveCategory("همه غذاها");
    }
  }, [availableCategories, activeCategoryState]);

  const filteredFoods = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return foods.filter((food) => {
      const matchesCategory =
        activeCategoryState === "همه غذاها" ||
        food.category === activeCategoryState;

      const matchesSearch =
        food.name.toLowerCase().includes(searchText) ||
        food.description.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [foods, activeCategoryState, search]);

  const convertToCartFood = (food: MenuFood): FoodItem => {
    return {
      id: food.id,
      name: food.name,
      restaurant: restaurant.name,
      description: food.description,
      rating: food.rating,
      price: food.price,
      originalPrice: 0,
      discount: restaurant.discount,
      image: food.image,
    };
  };

  const handleToggleFavorite = (food: MenuFood) => {
    toggleFavoriteFood(convertToCartFood(food));
  };

  const handleAddFood = (food: MenuFood): boolean => {
    if (!restaurantIsOpen) {
      setNotification("این رستوران در حال حاضر بسته است");

      window.setTimeout(() => {
        setNotification("");
      }, 2500);

      return false;
    }

    const cartFood = convertToCartFood(food);
    const added = addItem(cartFood, 1);

    if (added) {
      setNotification(`${food.name} به سبد خرید اضافه شد`);

      window.setTimeout(() => {
        setNotification("");
      }, 2500);
    }

    return added;
  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);

  return (
    <main className="min-h-screen bg-[#111111] pb-8 text-white">
      <div className="mx-auto max-w-[1380px] px-4 pt-5 sm:px-6 sm:pt-7 lg:px-8 lg:pt-9">
        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-4 flex items-center gap-1.5 text-[10px] font-bold text-gray-400 transition hover:text-orange-400 sm:mb-6 sm:gap-2 sm:text-xs lg:text-sm"
        >
          <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 lg:h-[17px] lg:w-[17px]" />
          بازگشت به رستوران‌ها
        </button>

        {/* Restaurant Header */}
        <section className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#1b1b1b] sm:rounded-3xl">
          <div className="relative h-[170px] overflow-hidden sm:h-[240px] lg:h-[300px]">
            <img
              src={restaurant.image}
              alt={restaurant.name}
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-black/35 to-black/10" />

            {restaurant.discount && (
              <span className="absolute right-3 top-3 z-20 rounded-lg bg-orange-500 px-3 py-1.5 text-[10px] font-black text-black sm:right-5 sm:top-5 sm:text-xs">
                {restaurant.discount}
              </span>
            )}

            <span
              className={`absolute left-3 top-3 z-20 rounded-lg px-3 py-1.5 text-[10px] font-bold shadow-lg sm:hidden ${
                restaurantIsOpen
                  ? "bg-green-500/90 text-white"
                  : "bg-red-500/90 text-white"
              }`}
            >
              {restaurantIsOpen ? "اکنون باز است" : "فعلاً بسته است"}
            </span>
          </div>

          <div className="relative -mt-12 flex flex-col gap-4 px-4 pb-5 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between sm:px-6 sm:pb-6 lg:px-8">
            <div>
              <h1 className="text-xl font-black text-white sm:text-2xl lg:text-3xl">
                {restaurant.name}
              </h1>

              <p className="mt-2 text-[11px] text-gray-400 sm:text-sm">
                {restaurant.category}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-[10px] text-gray-300 sm:gap-5 sm:text-xs">
                <span className="flex items-center gap-1.5">
                  <Star size={14} className="fill-yellow-400 text-yellow-400" />
                  {restaurant.rating}
                </span>

                <span className="flex items-center gap-1.5">
                  <Clock3 size={14} className="text-orange-400" />
                  {restaurant.deliveryTime}
                </span>

                <span className="flex items-center gap-1.5">
                  <Bike size={15} className="text-orange-400" />
                  {restaurant.deliveryCost}
                </span>
              </div>
            </div>

            <span
              className={`hidden w-fit rounded-lg px-3 py-2 text-[10px] font-bold sm:inline-block sm:text-xs ${
                restaurantIsOpen
                  ? "bg-green-500/10 text-green-400"
                  : "bg-red-500/10 text-red-400"
              }`}
            >
              {restaurantIsOpen ? "اکنون باز است" : "فعلاً بسته است"}
            </span>
          </div>
        </section>

        {/* Menu Search */}
        <section className="mt-7 sm:mt-9">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black sm:text-xl">منوی رستوران</h2>

              <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                غذای مورد علاقه‌ات رو پیدا کن
              </p>
            </div>

            <SlidersHorizontal className="text-orange-400" size={20} />
          </div>

          <div className="relative">
            <Search
              size={15}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 sm:right-4 sm:h-[18px] sm:w-[18px]"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="جست‌وجو در منوی رستوران..."
              className="h-10 w-full rounded-xl border border-white/[0.08] bg-[#1b1b1b] pr-10 pl-3 text-[12px] text-white outline-none transition placeholder:text-[11px] placeholder:text-gray-600 focus:border-orange-500/50 sm:h-14 sm:pr-11 sm:pl-4 sm:text-sm sm:placeholder:text-sm"
            />
          </div>
        </section>

        {/* Categories */}
        <section className="mt-6 sm:mt-8">
          <div className="flex gap-1.5 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-2">
            {availableCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-lg px-3 py-2 !text-[12px] font-bold transition-all sm:rounded-xl sm:px-5 sm:py-3 sm:!text-xs ${
                  activeCategoryState === category
                    ? "bg-orange-500 text-black shadow-[0_5px_20px_rgba(249,115,22,0.2)]"
                    : "border border-white/[0.07] bg-[#1b1b1b] text-gray-400 hover:border-orange-500/30 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* Food List */}
        <section className="mt-5 sm:mt-7">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-black sm:text-lg">
              {activeCategoryState === "همه غذاها"
                ? "همه غذاها"
                : activeCategoryState}
            </h2>

            <span className="text-[10px] text-gray-500 sm:text-xs">
              {filteredFoods.length} غذا
            </span>
          </div>

          {menuLoading ? (
            <div className="rounded-2xl border border-white/[0.07] bg-[#1b1b1b] py-12 text-center">
              <p className="text-xs font-bold text-gray-400">
                در حال دریافت منوی رستوران...
              </p>
            </div>
          ) : menuError && !fallbackRestaurant && !restaurantFromState ? (
            <div className="rounded-2xl border border-white/[0.07] bg-[#1b1b1b] py-12 text-center">
              <ShoppingBag size={32} className="mx-auto text-gray-600" />

              <p className="mt-3 text-xs font-bold text-gray-400">
                {menuError}
              </p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 rounded-xl bg-orange-500 px-5 py-2.5 text-xs font-bold text-black"
              >
                تلاش دوباره
              </button>
            </div>
          ) : filteredFoods.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
              {filteredFoods.map((food) => {
                const favoriteFood = convertToCartFood(food);
                const isFavorite = isFavoriteFood(favoriteFood.id);

                return (
                  <article
                    key={food.id}
                    className="group flex min-h-[132px] overflow-hidden rounded-2xl border border-white/[0.07] bg-[#1b1b1b] transition-all duration-300 hover:border-orange-500/30 hover:shadow-[0_10px_30px_rgba(0,0,0,0.2)] sm:min-h-0 sm:flex-col sm:rounded-3xl"
                  >
                    {/* Food Image */}
                    <div className="relative h-[132px] w-[118px] shrink-0 overflow-hidden sm:h-auto sm:w-full sm:aspect-[1.5/1]">
                      <img
                        src={food.image || fallbackImage}
                        alt={food.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />

                      {food.popular && (
                        <span className="absolute right-2 top-2 rounded-md bg-orange-500 px-2 py-1 text-[8px] font-black text-black sm:text-[10px]">
                          محبوب
                        </span>
                      )}

                      {/* Favorite Button */}
                      <button
                        type="button"
                        onClick={() => handleToggleFavorite(food)}
                        aria-label={
                          isFavorite
                            ? "حذف از علاقه‌مندی‌ها"
                            : "افزودن به علاقه‌مندی‌ها"
                        }
                        aria-pressed={isFavorite}
                        className={`absolute left-2 top-2 flex size-7 items-center justify-center rounded-full border border-white/20 backdrop-blur-md transition ${
                          isFavorite
                            ? "bg-red-500 text-white"
                            : "bg-black/50 text-white hover:bg-red-500"
                        }`}
                      >
                        <Heart
                          size={14}
                          className={isFavorite ? "fill-current" : ""}
                        />
                      </button>
                    </div>

                    {/* Food Information */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between p-3 sm:p-4">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-xs font-black text-white sm:text-sm">
                            {food.name}
                          </h3>

                          <span className="flex shrink-0 items-center gap-1 text-[9px] text-yellow-400 sm:text-[10px]">
                            <Star size={11} fill="currentColor" />
                            {food.rating}
                          </span>
                        </div>

                        <p className="mt-2 line-clamp-2 text-[9px] leading-5 text-gray-500 sm:text-[11px]">
                          {food.description}
                        </p>
                      </div>

                      {/* Price and Action Buttons */}
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-black text-orange-400 sm:text-sm">
                          {formatPrice(food.price)}
                        </span>

                        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                          <button
                            type="button"
                            disabled={!restaurantIsOpen}
                            onClick={() => handleAddFood(food)}
                            aria-label="افزودن به سبد خرید"
                            title={
                              restaurantIsOpen
                                ? "افزودن به سبد خرید"
                                : "رستوران بسته است"
                            }
                            className="flex size-7 items-center justify-center rounded-lg bg-orange-500 text-black transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-40 sm:size-9 sm:rounded-xl"
                          >
                            <ShoppingCart size={13} className="sm:hidden" />
                            <ShoppingCart
                              size={15}
                              className="hidden sm:block"
                            />
                          </button>

                          <button
                            type="button"
                            onClick={() => setSelectedFood(food)}
                            aria-label="مشاهده جزئیات غذا"
                            title="مشاهده جزئیات"
                            className="flex size-7 items-center justify-center rounded-lg border border-orange-500/40 bg-orange-500/10 text-orange-400 transition hover:bg-orange-500 hover:text-black sm:size-9 sm:rounded-xl"
                          >
                            <Eye size={14} className="sm:hidden" />
                            <Eye size={16} className="hidden sm:block" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/[0.07] bg-[#1b1b1b] py-12 text-center">
              <ShoppingBag size={32} className="mx-auto text-gray-600" />

              <p className="mt-3 text-xs font-bold text-gray-400">
                غذایی با این مشخصات پیدا نشد.
              </p>
            </div>
          )}
        </section>
      </div>

      {/* Restaurant Menu Modal */}
      {selectedFood && (
        <RestaurantMenuModal
          food={selectedFood}
          restaurantIsOpen={restaurantIsOpen}
          onClose={() => setSelectedFood(null)}
          onAddFood={handleAddFood}
        />
      )}

      {/* Notification */}
      {notification && (
        <div className="fixed bottom-24 left-1/2 z-[120] -translate-x-1/2 rounded-xl border border-orange-500/20 bg-[#252525] px-5 py-3 text-center text-xs font-bold text-white shadow-2xl sm:bottom-8 sm:text-sm">
          <span className="text-orange-400">✓</span> {notification}
        </div>
      )}
    </main>
  );
}

export default RestaurantMenu;
