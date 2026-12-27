"use client";

import {
  useMemo,
  useState,
  useEffect,
  useRef,
  type FormEvent,
  type FocusEvent,
  type ChangeEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "../../../lib/navigation";
import {
  useFloating,
  autoUpdate,
  offset,
  shift,
  size,
} from "@floating-ui/react-dom";
import { Search, Star, Utensils, Store } from "lucide-react";

import { restaurantMenus } from "../../../data/restaurantMenus";
import type { MenuFood } from "../restaurants/RestaurantMenuModal";
import FoodDetailModal, { type FoodItem } from "../food/FoodDetailModal";
import { useCart } from "../../../contexts/CartContext";

type SearchSlots = {
  mobileSearch: ReactNode;
  desktopSearch: ReactNode;
};

type HeroSectionSearchProps = {
  children: (slots: SearchSlots) => ReactNode;
};

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ۀ/g, "ه")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/\u0640/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("fa-IR").format(price) + " تومان";
}

function HeroSectionSearch({ children }: HeroSectionSearchProps) {
  const [searchValue, setSearchValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);

  const mobileSearchRef = useRef<HTMLDivElement>(null);
  const desktopSearchRef = useRef<HTMLDivElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { addItem } = useCart();

  const normalizedQuery = normalizeText(searchValue);

  // بعد از عبور از ۱۹۰ پیکسل اسکرول، پیشنهادها بسته و سرچ پاک می‌شود.
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 190) {
        setShowSuggestions(false);
        setSearchValue("");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      const target = event.target as Node;

      const clickedInsideMobileSearch =
        mobileSearchRef.current?.contains(target);

      const clickedInsideDesktopSearch =
        desktopSearchRef.current?.contains(target);

      const clickedInsideSuggestions = suggestionsRef.current?.contains(target);

      if (
        !clickedInsideMobileSearch &&
        !clickedInsideDesktopSearch &&
        !clickedInsideSuggestions
      ) {
        setShowSuggestions(false);
        setSearchValue("");
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, []);

  const { refs, floatingStyles, isPositioned } = useFloating({
    open: showSuggestions && normalizedQuery.length >= 2,
    // در تمام اندازه‌ها پنجره فقط زیر فیلد جست‌وجو قرار می‌گیرد.
    placement: "bottom-start",
    // fixed به‌همراه autoUpdate باعث می‌شود هنگام اسکرول، پنجره
    // موقعیت input را دنبال کند و به بالای آن منتقل نشود.
    strategy: "fixed",
    middleware: [
      offset(8),
      // فقط جابه‌جایی افقی مجاز است؛ جابه‌جایی عمودی غیرفعال است.
      shift({ padding: 8, mainAxis: false, crossAxis: true }),
      size({
        apply({ rects, elements, availableHeight }) {
          elements.floating.style.width = `${rects.reference.width}px`;
          elements.floating.style.maxWidth = "calc(100vw - 16px)";
          elements.floating.style.maxHeight = `${Math.max(0, Math.min(availableHeight, 390))}px`;
        },
      }),
    ],
    whileElementsMounted: (reference, floating, update) =>
      autoUpdate(reference, floating, update, { animationFrame: true }),
  });

  const setSearchReference = (input: HTMLInputElement) => {
    refs.setReference(input);
  };

  const closeSearch = () => {
    setShowSuggestions(false);
    setSearchValue("");
  };

  const results = useMemo(() => {
    if (normalizedQuery.length < 2) {
      return { foods: [], restaurants: [] };
    }

    const foods = restaurantMenus.flatMap(({ restaurant, foods }) =>
      foods
        .filter((food) => {
          const searchableText = normalizeText(
            `${food.name} ${food.description} ${food.category} ${restaurant.name}`,
          );

          return searchableText.includes(normalizedQuery);
        })
        .map((food) => ({ food, restaurant })),
    );

    const restaurants = restaurantMenus.filter(({ restaurant }) => {
      const searchableText = normalizeText(
        `${restaurant.name} ${restaurant.category}`,
      );

      return searchableText.includes(normalizedQuery);
    });

    return {
      foods: foods.slice(0, 5),
      restaurants: restaurants.slice(0, 3),
    };
  }, [normalizedQuery]);

  const hasResults = results.foods.length > 0 || results.restaurants.length > 0;

  const handleOpenFood = (
    food: MenuFood,
    restaurant: (typeof restaurantMenus)[number]["restaurant"],
  ) => {
    const foodItem: FoodItem = {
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

    closeSearch();

    if (window.matchMedia("(min-width: 1024px)").matches) {
      setSelectedFood(foodItem);
      return;
    }

    navigate(`/food/${food.id}`, {
      state: { food: foodItem },
    });
  };

  const handleOpenRestaurant = (
    restaurant: (typeof restaurantMenus)[number]["restaurant"],
  ) => {
    closeSearch();

    navigate(`/restaurant/${restaurant.id}`, {
      state: { restaurant },
    });
  };

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (normalizedQuery.length < 2) return;

    if (results.foods.length > 0) {
      const firstResult = results.foods[0];
      handleOpenFood(firstResult.food, firstResult.restaurant);
      return;
    }

    if (results.restaurants.length > 0) {
      handleOpenRestaurant(results.restaurants[0].restaurant);
    }
  };

  const handleInputFocus = (event: FocusEvent<HTMLInputElement>) => {
    setSearchReference(event.currentTarget);
    setShowSuggestions(true);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchReference(event.currentTarget);
    setSearchValue(event.target.value);
    setShowSuggestions(true);
  };

  const mobileSearch = (
    <div ref={mobileSearchRef} className="relative z-10 px-4 pb-5">
      <form
        onSubmit={handleSearch}
        className="mx-auto flex h-9 w-full items-center gap-2 rounded-full border border-white/20 bg-white p-1 shadow-lg sm:h-10"
      >
        <input
          type="text"
          value={searchValue}
          onFocus={handleInputFocus}
          onChange={handleInputChange}
          placeholder="جست‌وجو در رستوران‌ها و غذاها..."
          style={{ fontSize: "9px" }}
          className="h-full min-w-0 flex-1 bg-transparent px-2 text-gray-900 outline-none placeholder:text-gray-500"
        />

        <button
          type="submit"
          aria-label="جست‌وجو"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white transition hover:bg-orange-400 sm:h-8 sm:w-8"
        >
          <Search size={15} />
        </button>
      </form>
    </div>
  );

  const desktopSearch = (
    <div
      ref={desktopSearchRef}
      className="relative mt-6 w-full max-w-[400px] lg:max-w-[470px]"
    >
      <form
        onSubmit={handleSearch}
        className="flex h-[48px] w-full items-center gap-2 rounded-full border border-white/20 bg-white p-1.5 lg:h-[52px]"
      >
        <input
          type="text"
          value={searchValue}
          onFocus={handleInputFocus}
          onChange={handleInputChange}
          placeholder="جست‌وجو در رستوران‌ها و غذاها..."
          className="h-full min-w-0 flex-1 bg-transparent px-4 text-sm text-gray-900 outline-none placeholder:text-gray-500"
        />

        <button
          type="submit"
          aria-label="جست‌وجو"
          className="flex h-full w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white transition hover:bg-orange-400"
        >
          <Search size={18} />
        </button>
      </form>
    </div>
  );

  const renderSuggestions = () => {
    if (!showSuggestions || normalizedQuery.length < 2) {
      return null;
    }

    const suggestionsContent = (
      <div
        ref={(element) => {
          suggestionsRef.current = element;
          refs.setFloating(element);
        }}
        dir="ltr"
        style={{
          ...floatingStyles,
          zIndex: 40,
          visibility: isPositioned ? "visible" : "hidden",
        }}
        className="max-h-[390px] overflow-y-auto rounded-2xl border border-white/10 bg-[#202020] p-3 text-right shadow-[0_15px_45px_rgba(0,0,0,0.65)]"
      >
        <div dir="rtl" className="animate-[menuReveal_0.2s_ease-out]">
          {!hasResults ? (
            <div className="py-7 text-center">
              <Search size={25} className="mx-auto text-gray-600" />
              <p className="mt-3 text-xs font-bold text-gray-300">
                موردی پیدا نشد!
              </p>
              <p className="mt-1 text-[10px] text-gray-500">
                نام غذا یا رستوران رو بررسی کن.
              </p>
            </div>
          ) : (
            <>
              {results.foods.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 px-1">
                    <Utensils size={14} className="text-orange-400" />
                    <span className="text-[11px] font-black text-gray-300">
                      غذاها
                    </span>
                  </div>

                  <div className="space-y-1">
                    {results.foods.map(({ food, restaurant }) => (
                      <button
                        key={food.id}
                        type="button"
                        onClick={() => handleOpenFood(food, restaurant)}
                        className="flex w-full items-center gap-3 rounded-xl p-2 text-right transition hover:bg-white/[0.07]"
                      >
                        <img
                          src={food.image}
                          alt={food.name}
                          className="size-12 shrink-0 rounded-lg object-cover sm:size-14"
                        />

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11px] font-bold text-white sm:text-xs">
                            {food.name}
                          </p>
                          <p className="mt-1 truncate text-[9px] text-gray-500 sm:text-[10px]">
                            {restaurant.name}
                          </p>
                          <p className="mt-1 text-[10px] font-bold text-orange-400">
                            {formatPrice(food.price)}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1 text-[10px] text-yellow-400">
                          <Star size={11} fill="currentColor" />
                          {food.rating}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.restaurants.length > 0 && (
                <div className="mt-3 border-t border-white/[0.08] pt-3">
                  <div className="mb-2 flex items-center gap-2 px-1">
                    <Store size={14} className="text-orange-400" />
                    <span className="text-[11px] font-black text-gray-300">
                      رستوران‌ها
                    </span>
                  </div>

                  <div className="space-y-1">
                    {results.restaurants.map(({ restaurant }) => (
                      <button
                        key={restaurant.id}
                        type="button"
                        onClick={() => handleOpenRestaurant(restaurant)}
                        className="flex w-full items-center gap-3 rounded-xl p-2 text-right transition hover:bg-white/[0.07]"
                      >
                        <img
                          src={restaurant.image}
                          alt={restaurant.name}
                          className="size-12 shrink-0 rounded-lg object-cover sm:size-14"
                        />

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11px] font-bold text-white sm:text-xs">
                            {restaurant.name}
                          </p>
                          <p className="mt-1 truncate text-[9px] text-gray-500 sm:text-[10px]">
                            {restaurant.category}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1 text-[10px] text-yellow-400">
                          <Star size={11} fill="currentColor" />
                          {restaurant.rating}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          <button
            type="button"
            onClick={closeSearch}
            className="mt-3 w-full border-t border-white/[0.08] pt-3 text-center text-[10px] text-gray-500 transition hover:text-orange-400"
          >
            بستن پیشنهادها
          </button>
        </div>
      </div>
    );

    return createPortal(suggestionsContent, document.body);
  };

  return (
    <>
      {children({ mobileSearch, desktopSearch })}
      {renderSuggestions()}

      <FoodDetailModal
        food={selectedFood}
        onClose={() => setSelectedFood(null)}
        onAddToCart={addItem}
      />
    </>
  );
}

export default HeroSectionSearch;
