"use client";

import { useEffect, useMemo } from "react";
import { useNavigate } from "../lib/navigation";
import {
  ArrowLeft,
  Beef,
  Pizza,
  Drumstick,
  Utensils,
  Sandwich,
  Coffee,
  Cake,
  IceCream,
  Sparkles,
} from "lucide-react";
import { restaurantMenus } from "../data/restaurantMenus";

const categoryDefinitions = [
  {
    id: "burger",
    name: "برگر",
    description: "برگرهای خوشمزه و تازه",
    icon: Beef,
    accent: "from-orange-500/25 to-amber-500/5",
  },
  {
    id: "pizza",
    name: "پیتزا",
    description: "پیتزاهای داغ و دلچسب",
    icon: Pizza,
    accent: "from-red-500/25 to-orange-500/5",
  },
  {
    id: "fried-chicken",
    name: "سوخاری",
    description: "سوخاری ترد و طلایی",
    icon: Drumstick,
    accent: "from-amber-500/25 to-yellow-500/5",
  },
  {
    id: "kebab",
    name: "کباب",
    description: "کباب‌های اصیل ایرانی",
    icon: Utensils,
    accent: "from-emerald-500/20 to-lime-500/5",
  },
  {
    id: "sandwich",
    name: "ساندویچ",
    description: "ساندویچ‌های متنوع و لذیذ",
    icon: Sandwich,
    accent: "from-yellow-500/20 to-orange-500/5",
  },
  {
    id: "drinks",
    name: "نوشیدنی",
    description: "نوشیدنی‌های خنک و دلچسب",
    icon: Coffee,
    accent: "from-sky-500/25 to-cyan-500/5",
  },
  {
    id: "dessert",
    name: "دسر",
    description: "پایان شیرین یک وعده",
    icon: Cake,
    accent: "from-pink-500/25 to-rose-500/5",
  },
  {
    id: "ice-cream",
    name: "بستنی",
    description: "طعم‌های خنک و دوست‌داشتنی",
    icon: IceCream,
    accent: "from-violet-500/25 to-fuchsia-500/5",
  },
];

function HeaderCategories() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);

  const categories = useMemo(
    () =>
      categoryDefinitions.map((category) => {
        const matchingFoods = restaurantMenus.flatMap(({ foods }) =>
          foods.filter((food) => food.category === category.name),
        );

        return {
          ...category,
          count: matchingFoods.length,
          image: matchingFoods[0]?.image,
        };
      }),
    [],
  );

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#101010] px-4 pb-12 pt-7 sm:px-6 sm:pt-10 lg:px-8 lg:pb-16"
    >
      <div className="mx-auto w-full max-w-[1380px]">
        <section className="relative mb-7 overflow-hidden rounded-3xl border border-white/[0.07] bg-[#191919] px-5 py-7 sm:mb-9 sm:px-8 sm:py-9 lg:px-12 lg:py-12">
          <div className="pointer-events-none absolute -left-16 -top-20 size-64 rounded-full bg-orange-500/10 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/[0.08] px-3 py-1.5 text-[10px] font-bold text-orange-400 sm:text-xs">
              <Sparkles size={14} />
              BEHSHAHR FOOD
            </div>

            <h1 className="text-2xl font-black leading-relaxed text-white sm:text-3xl lg:text-4xl">
              دسته‌بندی غذاها
              <span className="text-orange-500">، انتخاب با تو!</span>
            </h1>

            <p className="mt-2 text-xs leading-7 text-gray-400 sm:text-sm">
              از بین دسته‌بندی‌های متنوع بهشهر فود، غذای مورد علاقه‌ات رو پیدا
              کن.
            </p>
          </div>
        </section>

        <div className="mb-5 flex items-center justify-between gap-3 sm:mb-6">
          <div>
            <h2 className="text-base font-black text-white sm:text-lg">
              همه دسته‌بندی‌ها
            </h2>

            <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
              {categories.length.toLocaleString("fa-IR")} دسته برای انتخاب
            </p>
          </div>

          <span className="rounded-xl border border-white/[0.08] bg-[#1a1a1a] px-3 py-2 text-[10px] font-bold text-gray-400 sm:text-xs">
            بهشهر، مازندران
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => navigate(`/category/${category.id}`)}
                className="group relative isolate min-w-0 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1a1a1a] text-right transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-[0_14px_35px_rgba(249,115,22,0.10)] sm:rounded-3xl"
              >
                <div className="relative aspect-[1.55/1] overflow-hidden">
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${category.accent}`}
                    >
                      <Icon
                        className="size-14 text-orange-300/80 sm:size-16"
                        strokeWidth={1.3}
                      />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/5" />

                  <div className="absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-xl border border-white/15 bg-black/35 text-orange-300 backdrop-blur-md sm:bottom-4 sm:right-4 sm:size-11 sm:rounded-2xl">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>

                  <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/40 px-2 py-1 text-[9px] font-bold text-white backdrop-blur-md sm:left-4 sm:top-4 sm:text-[10px]">
                    {category.count.toLocaleString("fa-IR")} غذا
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 p-3 sm:p-4">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-black text-white transition-colors group-hover:text-orange-400 sm:text-base">
                      {category.name}
                    </h3>

                    <p className="mt-1 truncate text-[9px] text-gray-500 sm:text-[11px]">
                      {category.description}
                    </p>
                  </div>

                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/[0.05] text-gray-400 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-black sm:size-9">
                    <ArrowLeft size={15} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
}

export default HeaderCategories;
