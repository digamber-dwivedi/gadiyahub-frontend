"use client";

import React, { useEffect, useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";
import "swiper/css/free-mode";
import { CategoryTabsProps } from "../type";
import { APP_ROUTES } from "@/shared/constants";
import { useRouter } from "next/navigation";

const CategoryTabs: React.FC<CategoryTabsProps> = ({
  categories = [],
  activeCategory,
  tabRefs,
}) => {
  const router = useRouter();
  const mobileSwiperRef = useRef<SwiperClass | null>(null);

  const handleClick = (category: any, idx: number) => {
    // mark navigation as coming from a tab click so page mount effect can skip auto-scroll
    try {
      sessionStorage.setItem("brandTabClicked", "1");
    } catch (e) {
      // ignore storage errors (e.g., private mode)
    }

    router.replace(APP_ROUTES.BRAND(category.name));
  };

  const renderButton = (brand: any, idx: number, isMobile = false) => {
    const isActive = brand.name === activeCategory;
    return (
      <button
        key={idx}
        ref={(el) => {
          if (tabRefs && Array.isArray(tabRefs.current))
            tabRefs.current[idx] = el;
        }}
        onClick={() => handleClick(brand, idx)}
        className={`
          relative font-semibold transition-all duration-300 ease-in-out
          rounded-full shadow-sm border border-primary/20 flex items-center justify-center
          ${isMobile ? "px-4 py-1.5 text-xs" : "px-5 py-2 text-sm"}
          whitespace-nowrap
          ${
            isActive
              ? "bg-gradient-to-r from-primary to-primary/80 text-white shadow-md scale-105"
              : "bg-white text-primary hover:text-white hover:bg-primary hover:scale-105"
          }
        `}
        style={{
          maxWidth: isMobile ? "max-content" : "unset",
        }}
        aria-current={isActive ? "true" : undefined}
      >
        <span className="relative z-10">{brand.name}</span>
      </button>
    );
  };

  // when activeCategory changes, slide mobile swiper so active tab is visible/centered
  useEffect(() => {
    if (!mobileSwiperRef.current || !categories?.length || !activeCategory)
      return;

    const idx = categories.findIndex((b: any) => b.name === activeCategory);
    if (idx < 0) return;

    // slideTo the index and try to center it
    try {
      // if centeredSlides=true, slideTo(idx) will center that slide
      mobileSwiperRef.current.slideTo(idx, 300);
    } catch (e) {
      // ignore errors if swiper not initialized yet
    }
  }, [activeCategory, categories]);

  return (
    <>
      {/* Mobile: use Swiper so buttons live inside slider and active tab can be centered */}
      <div className="sm:hidden">
        <Swiper
          spaceBetween={8}
          slidesPerView="auto"
          centeredSlides={true}
          freeMode={false}
          onSwiper={(swiper) => {
            mobileSwiperRef.current = swiper;
            // optional: keep wrapper styling
            swiper.wrapperEl.classList.add("px-2", "py-3");
          }}
          // enable observers so it reacts properly when layout changes
          observer={true}
          observeParents={true}
        >
          {categories?.map((brand: any, idx: number) => (
            <SwiperSlide key={idx} className="!w-auto">
              {renderButton(brand, idx, true)}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Desktop / >=sm: original Swiper layout */}
      <div className="hidden sm:block">
        <Swiper
          spaceBetween={12}
          slidesPerView="auto"
          freeMode
          className="p-2 rounded-full"
          onSwiper={(swiper) => {
            // add tailwind-compatible class to wrapper (optional)
            swiper.wrapperEl.classList.add("xl:place-content-center");
          }}
        >
          <SwiperSlide className="!w-[1px]" />
          {categories?.map((brand: any, idx: number) => (
            <SwiperSlide key={idx} className="!w-auto">
              {renderButton(brand, idx)}
            </SwiperSlide>
          ))}
          <SwiperSlide className="!w-[1px]" />
        </Swiper>
      </div>
    </>
  );
};

export default CategoryTabs;
