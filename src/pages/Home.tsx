"use client";

import HeroSection from "../components/home/HeroSection";
import CategoryList from "../components/home/CategoryList";
import RestaurantSection from "../components/home/RestaurantSection";
import FoodSection from "../components/home/FoodSection";

function Home() {
  return (
    <>
      <HeroSection />

      <div className="relative z-20 mx-auto mt-3 w-full px-4 md:-mt-12 lg:-mt-14 lg:px-8">
        <CategoryList />
        <RestaurantSection />
        <FoodSection />
      </div>
    </>
  );
}

export default Home;
