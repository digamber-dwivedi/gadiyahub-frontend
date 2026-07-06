"use client";

import React, { useState, useEffect } from "react";
import type { CategoryCompProps } from "@/types";
import Card from "./Card";

import { PiCaretDoubleRightDuotone } from "react-icons/pi";
import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";

type Props = {
  categories: NonNullable<CategoryCompProps["categories"]>;
};

export default function ResponsiveCategories({ categories }: Props) {
  const [smallExpanded, setSmallExpanded] = useState(false);
  const SMALL_PREVIEW_COUNT = 6;

  useEffect(() => {
    setSmallExpanded(false);
  }, [categories]);

  const smallCards = smallExpanded
    ? categories
    : categories.slice(0, SMALL_PREVIEW_COUNT);

  return (
    <div className="w-full">
      {/* Desktop slider */}
      <div className="hidden lg:block">
        <CustomEmblaSwiper
          data={categories}
          navigation={false}
          renderSlide={(category: any) => (
            <Card name={category.name} imagePath={category.imagePath} />
          )}
        />
      </div>

      {/* Mobile grid */}
      <div className="lg:hidden">
        <div className="grid grid-cols-3 gap-2 justify-items-center">
          {smallCards.map((category) => (
            <Card
              key={category.id}
              name={category.name}
              imagePath={category.imagePath}
            />
          ))}
        </div>

        {categories.length > SMALL_PREVIEW_COUNT && (
          <button
            onClick={() => setSmallExpanded((s) => !s)}
            className="mt-4 inline-flex items-center font-bold text-sm text-primary"
          >
            {smallExpanded ? "Show less" : "View more"}
            <PiCaretDoubleRightDuotone className="ml-1 mt-0.5" size={17} />
          </button>
        )}
      </div>
    </div>
  );
}
