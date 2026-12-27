"use client";

import { MapPin } from "lucide-react";

import heroFood from "../../../assets/HeroSection2.jpg";
import HeroSectionSearch from "./HeroSectionSearch";

function HeroSection() {
  return (
    <HeroSectionSearch>
      {({ mobileSearch, desktopSearch }) => (
        <section className="relative z-0 bg-[#101010] px-4 pt-5 sm:px-6 sm:pt-7 lg:px-8 lg:pt-8">
          <div className="relative mx-auto max-w-7xl rounded-[24px] border border-white/10 bg-[#151515] shadow-[0_20px_60px_rgba(0,0,0,0.45)] sm:rounded-[30px]">
            {/* نسخه موبایل */}
            <div className="relative min-h-[230px] rounded-[24px] md:hidden">
              <div className="absolute inset-0 overflow-hidden rounded-[24px]">
                <img
                  src={heroFood.src}
                  alt="غذاهای خوشمزه"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#101010]/10 via-[#101010]/65 to-[#101010]" />
              </div>

              <div className="relative z-10 ml-auto w-[58%] py-7 pl-3 pr-4 text-right sm:pr-6">
                <h1 className="text-[21px] font-black leading-[1.8] text-white sm:text-2xl">
                  لذت غذای
                  <br />
                  خوشمزه در
                  <span className="text-orange-500"> بهشهر</span>
                  <span className="text-orange-500">!</span>
                </h1>

                <p className="mt-2 text-[10px] leading-6 text-gray-300 sm:text-xs">
                  سفارش آنلاین از بهترین رستوران‌های بهشهر
                </p>
              </div>

              {mobileSearch}
            </div>

            {/* نسخه تبلت و دسکتاپ */}
            <div className="relative hidden min-h-[clamp(400px,48vw,470px)] items-center rounded-[30px] md:flex">
              <div className="absolute inset-0 overflow-hidden rounded-[30px]">
                <img
                  src={heroFood.src}
                  alt="غذاهای خوشمزه"
                  className="absolute inset-0 h-full w-full object-cover object-[25%_center]"
                />

                <div className="absolute inset-0 bg-gradient-to-l from-[#101010] via-[#101010]/85 to-transparent" />
              </div>

              <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-12 md:px-8 xl:px-10">
                <div className="ml-auto max-w-[560px] text-right">
                  <h1 className="text-4xl font-black leading-[1.7] text-white lg:text-5xl xl:text-6xl">
                    لذت غذای خوشمزه
                    <br />
                    در <span className="text-orange-500">بهشهر</span>، با یک
                    کلیک!
                  </h1>

                  <span className="mt-2 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-400">
                    <MapPin size={16} />
                    سفارش آنلاین غذا در بهشهر
                  </span>

                  {desktopSearch}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </HeroSectionSearch>
  );
}

export default HeroSection;
