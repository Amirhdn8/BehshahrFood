"use client";

import { ArrowLeft } from "lucide-react";
import { useNavigate } from "../../../lib/navigation";
import { foodCategories } from "../../../data/foodCategories";
import CategoryCard from "./CategoryCard";

export default function CategoryList() {
  const navigate = useNavigate();
  const selectCategory = (slug: string) => navigate(`/category/${slug}`);

  return (
    <section className="mx-auto w-full max-w-7xl">
      <div className="sm:hidden">
        <div dir="rtl" className="relative overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex w-max items-center gap-2 pl-3">
            {foodCategories.map((category) => (
              <CategoryCard key={category.id} category={category} compact onSelect={selectCategory} />
            ))}
          </div>
          <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-5 bg-gradient-to-r from-[#111111] to-transparent" />
        </div>
        <div className="mt-2 flex items-center justify-center gap-2">
          <span className="h-1 w-1 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
          <ArrowLeft size={14} className="animate-pulse text-orange-500" />
        </div>
      </div>
      <div className="hidden w-full overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:block">
        <div className="mx-auto flex w-max min-w-full items-center justify-center gap-2 sm:gap-3 md:gap-2 lg:gap-3 xl:gap-4">
          {foodCategories.map((category) => (
            <CategoryCard key={category.id} category={category} onSelect={selectCategory} />
          ))}
        </div>
      </div>
    </section>
  );
}
