"use client";

import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "../../../lib/navigation";
import { useFavorites } from "../../../contexts/FavoritesContext";
import RestaurantCard from "./RestaurantCard";

type RestaurantItem = {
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

function mapRestaurant(r: any): RestaurantItem {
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

export default function RestaurantSection() {
  const navigate = useNavigate();

  const [restaurants, setRestaurants] = useState<RestaurantItem[]>([]);
  const [loading, setLoading] = useState(true);

  const { toggleFavoriteRestaurant, isFavoriteRestaurant } = useFavorites();

  useEffect(() => {
    let active = true;

    async function loadRestaurants() {
      try {
        setLoading(true);

        const response = await fetch("/api/restaurants", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(`خطا در دریافت رستوران‌ها: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data.restaurants)) {
          throw new Error("پاسخ API رستوران‌ها معتبر نیست.");
        }

        const mapped: RestaurantItem[] = data.restaurants
          .filter(
            (item: any) =>
              item &&
              item.id !== undefined &&
              item.id !== null &&
              String(item.id).trim() !== "",
          )
          .map(mapRestaurant)
          .sort(
            (a: RestaurantItem, b: RestaurantItem) =>
              Number(b.featured) - Number(a.featured),
          );

        if (active) {
          setRestaurants(mapped);
        }
      } catch (error) {
        console.error("HOME RESTAURANTS API ERROR:", error);

        if (active) {
          setRestaurants([]);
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

  return (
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
            رستوران‌های <span className="text-orange-500">بهشهر</span>
          </h2>

          <p className="mt-1.5 text-[9px] leading-5 text-gray-500 sm:mt-2 sm:text-xs lg:text-sm">
            طعم‌های خوشمزه شهر، فقط چند کلیک با تو فاصله دارن!
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/restaurants")}
          className="view-all-button"
        >
          <span>مشاهده همه</span>
          <ArrowLeft className="view-all-icon" />
        </button>
      </div>

      <div
        dir="rtl"
        className="flex gap-3 overflow-x-auto overflow-y-hidden snap-x snap-proximity scroll-smooth pb-3 pl-5 sm:gap-4 sm:pl-6 lg:gap-5 lg:pl-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {loading ? (
          <div className="flex min-h-[180px] w-full items-center justify-center">
            <div className="size-8 animate-spin rounded-full border-4 border-white/10 border-t-orange-500" />
            <span className="mr-3 text-xs text-gray-400">
              در حال دریافت رستوران‌ها...
            </span>
          </div>
        ) : restaurants.length > 0 ? (
          restaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              favorite={isFavoriteRestaurant(restaurant.id)}
              onToggleFavorite={toggleFavoriteRestaurant}
              onOpen={(item) =>
                navigate(`/restaurant/${encodeURIComponent(String(item.id))}`)
              }
            />
          ))
        ) : (
          <div className="flex min-h-[180px] w-full items-center justify-center rounded-2xl border border-white/10 bg-[#191919] px-4 text-center">
            <p className="text-xs leading-6 text-gray-400">
              در حال حاضر رستورانی برای نمایش وجود ندارد.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
