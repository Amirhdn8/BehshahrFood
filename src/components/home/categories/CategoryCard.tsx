"use client";

import type { FoodCategory } from "../../../data/foodCategories";

type Props = {
  category: FoodCategory;
  onSelect: (slug: string) => void;
  compact?: boolean;
};

export default function CategoryCard({ category, onSelect, compact = false }: Props) {
  const Icon = category.icon;

  return (
    <button
      type="button"
      onClick={() => onSelect(category.slug)}
      aria-label={`مشاهده دسته‌بندی ${category.title}`}
      className={`
        group flex shrink-0 flex-col items-center justify-center gap-1.5
        rounded-xl border border-white/[0.06] bg-[#191919] px-1 py-2
        shadow-[0_8px_25px_rgba(0,0,0,0.25)] transition-all duration-300
        hover:-translate-y-1 hover:border-orange-500/40 hover:bg-[#211C18]
        ${compact ? "w-[calc((100vw-84px)/5.7)]" : "w-[clamp(64px,9vw,112px)] sm:rounded-2xl sm:px-1.5 sm:py-3 lg:gap-3 lg:py-4"}
      `}
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-orange-500/25 bg-[#29231E] text-orange-500 transition-all duration-300 group-hover:border-orange-500 group-hover:bg-orange-500 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(249,115,22,0.25)] sm:size-11 md:size-[clamp(40px,5.2vw,64px)]">
        <Icon className="size-4 sm:size-5 md:size-[clamp(18px,2.2vw,28px)]" strokeWidth={1.8} />
      </span>
      <span className="whitespace-nowrap text-[10px] font-medium text-gray-300 transition-colors group-hover:text-white sm:text-xs">
        {category.title}
      </span>
    </button>
  );
}
