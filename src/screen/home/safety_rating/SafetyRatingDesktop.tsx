"use client";

import React, { useState } from "react";
import { CardLazyImage } from "@/components/comman";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";

export default function SafetyRatingDesktop({
  initialVehicles = [],
}: {
  initialVehicles?: any[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="lg:flex hidden gap-4 overflow-hidden">
      {initialVehicles.slice(0, 5).map((item, index) => {
        const isActive = index === activeIndex;

        return (
          <div
            key={index}
            className={`relative rounded-xl overflow-hidden transition-all h-[500px] duration-500 cursor-pointer flex-shrink-0 ${
              isActive
                ? "w-[50%]"
                : activeIndex === null
                  ? "w-[19%]"
                  : "w-[11%] opacity-90"
            }`}
            onMouseEnter={() => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <Link
              href={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
                item.categoryName || "",
                item.slug || "",
              )}`}
            >
              <CardLazyImage
                src={item.imagePath}
                alt={item.name}
                className="object-cover w-full h-full"
                responsiveSizes="(max-width: 640px) 230px, (max-width: 1024px) 390px, (max-width: 1144px) 450px, 470px"
              />

              <div className="absolute bg-gradient-to-t from-transparent to-black/80 top-0 left-0 right-0 text-white text-lg font-semibold z-10 truncate px-3 py-2">
                {item.name}
              </div>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
