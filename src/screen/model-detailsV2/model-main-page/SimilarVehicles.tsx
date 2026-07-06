"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useMemo } from "react";
import { HiArrowSmallUp } from "react-icons/hi2";
import { APP_ROUTES } from "@/shared/constants";
import type { ModelDetailUIModel } from "../data/types";

type Props = {
  data?: ModelDetailUIModel | null;
};

/**
 * Card width strategy (screen-based, ensures 2.1+ cards on smallest screens):
 * ─────────────────────────────────────────────────────────────────
 * 340px screen → card = 150px, gap=8  → 150 + 8 + 150 + 8 + 15(peek) = 331 ✅ 2.1 cards
 * 375px screen → card = 165px, gap=8  → 165 + 8 + 165 + 8 + 17(peek) = 363 ✅ 2.1 cards
 * 640px+ (sm)  → card = 220px
 * 768px+ (md)  → card = 240px
 * 1024px+ (lg) → card = 270px
 * 1280px+ (xl) → card = 290px
 */
const COLUMN_WIDTH =
  "w-[150px] min-[375px]:w-[165px] sm:w-[220px] md:w-[240px] lg:w-[270px] xl:w-[29 0px]";

// 🔥 normalize + remove duplicates
const normalizeFeatures = (features: any[] = []) => {
  const map = new Map<string, string>();

  features.forEach((f) => {
    const key = f.key?.trim();
    const value = f.value?.trim();

    if (!key || !value) return;

    if (!map.has(key)) {
      map.set(key, value);
    }
  });

  return Array.from(map.entries()).map(([label, value]) => ({
    label,
    value,
  }));
};

// 🔥 get value
const getFeatureValue = (car: any, key: string) => {
  const lowerKey = key.toLowerCase();

  if (lowerKey === "transmission") return car.transmission || "N/A";
  if (lowerKey === "fuel type") return car.fuel || "N/A";

  const match = car.features.find(
    (f: any) => f.label.toLowerCase() === lowerKey,
  );

  return match?.value || "N/A";
};

export default function SimilarVehicles({ data }: Props) {
  if (!data?.similarModels?.length) return null;

  const category = data.basicInfo.categorySlug;

  // 🔥 MAIN DATA (ONLY similarModels)
  const cars = useMemo(() => {
    return data.similarModels.slice(0, 5).map((model) => ({
      name: model.name,

      price: model.pricing?.formattedRange || "N/A",

      img: model.image?.src || "/no-image1.jpg",

      transmission: model.transmissions?.join(" / ") || "N/A",
      fuel: model.fuelTypes?.join(" / ") || "N/A",

      features: (model.keyFeatures || []).map((f) => ({
        label: f.label,
        value: f.value,
      })),

      onRoadLink: APP_ROUTES.ON_ROAD_PRICE(category, model.slug),
      variantLink: APP_ROUTES.NEW_VEHICLE_MODEL_VARIANTS(category, model.slug),
      variantNum: "Variants",
    }));
  }, [data]);

  // 🔥 dynamic keys
  const featureKeys = useMemo(() => {
    const keys = cars.flatMap((car) =>
      (car.features || []).map((f: any) => f.label),
    );

    return ["Transmission", "Fuel Type", ...new Set(keys)].slice(0, 8);
  }, [cars]);

  // 🔥 buttons
  const compareButtons = [
    { label: `${cars[0].name} VS`, link: "#", disabled: true },
    ...cars.slice(1).map((car) => ({
      label: `${car.name}`,
      link: APP_ROUTES.COMPARE(category, [null, car.name]),
      disabled: false,
    })),
  ];

  return (
    <section
      id="similar"
      className="flex flex-col max-xl:px-4 gap-5 py-5 overflow-hidden"
    >
      <h2 className="text-lg md:text-2xl font-semibold">
        <span className="text-primary">Compare {cars[0]?.name}</span> with
        similar cars
      </h2>

      <div className="flex flex-col gap-[22px]">
        <div className="no-scrollbar overflow-x-auto w-full relative">
          <div className="min-w-max">
            {/* Cards */}
            <div className="flex gap-2 sm:gap-4 xl:gap-5 w-full">
              {cars.map((car, index) => (
                <div
                  key={car.name + index}
                  className={`${COLUMN_WIDTH} shrink-0 bg-white rounded-xl ${
                    index === 0 ? "sticky left-0 z-30" : ""
                  }`}
                >
                  <div className="relative">
                    <Image
                      src={car.img}
                      alt={car.name}
                      width={200}
                      height={150}
                      className="w-full object-contain aspect-3/2 rounded-[6px]"
                    />
                  </div>
                  {index === 0 && (
                    <div className="absolute top-1/2 -right-[14px] sm:-right-[18px] -translate-y-[140%] z-40">
                      <div
                        className="
                          w-6 h-6 sm:w-8 sm:h-8
                          bg-white rounded-full
                          flex items-center justify-center
                          text-[10px] sm:text-xs font-extrabold text-gray-700
                          shadow-[0_2px_8px_rgba(0,0,0,0.15)]
                          ring-1 ring-gray-200
                        "
                      >
                        VS
                      </div>
                    </div>
                  )}
                  <div className="pt-2 sm:pt-3">
                    <h2 className="font-semibold text-sm sm:text-base truncate">
                      {car.name}
                    </h2>
                    <p className="text-primary text-xs sm:text-sm font-semibold sm:font-bold">
                      {car.price}
                    </p>

                    <div className="flex gap-1.5 sm:gap-2 mt-2 sm:mt-3">
                      <Link href={car.onRoadLink} className="w-full">
                        <span className="bg-primary text-white rounded-full text-[10px] sm:text-xs py-1 flex justify-center">
                          On road price
                        </span>
                      </Link>

                      <Link href={car.variantLink} className="w-full">
                        <span className="bg-primary text-white rounded-full text-[10px] sm:text-xs py-1 flex justify-center">
                          {car.variantNum}
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* TABLE — proper td per car, first td sticky with label */}
            <table className="mt-6 border-separate border-spacing-0 w-full">
              <tbody>
                {featureKeys.map((featureKey) => (
                  <tr key={featureKey}>
                    {cars.map((car, i) => (
                      <td
                        key={i}
                        className={`${COLUMN_WIDTH} align-top ${
                          i === 0 ? "sticky left-0 z-20 bg-white" : ""
                        } `}
                      >
                        {/* Feature label bar — all columns get bg, text only in first */}
                        <div className="bg-[#E8EEF5] text-[#6C6354] px-2 sm:px-4 py-2 text-[11px] sm:text-xs">
                          {i === 0 ? featureKey : "\u00A0"}
                        </div>

                        {/* Value */}
                        <div className="px-2 sm:px-4 py-2 text-xs sm:text-sm font-medium">
                          {getFeatureValue(car, featureKey)}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>

            {/* COMPARE BUTTONS — improved design */}
            <div className="flex gap-2 sm:gap-4 xl:gap-5 mt-6 w-full">
              {compareButtons.map((btn, index) => (
                <div
                  key={btn.label + index}
                  className={`${COLUMN_WIDTH} shrink-0 ${
                    index === 0 ? "sticky left-0 z-30 bg-white" : ""
                  }`}
                >
                  {btn.disabled ? (
                    <span
                      className="
                        block w-full truncate rounded-lg py-2.5 text-center text-xs sm:text-sm font-semibold
                        bg-primary/10 text-primary border border-primary/20
                        px-2 md:px-4 cursor-default
                      "
                    >
                      {btn.label}
                    </span>
                  ) : (
                    <Link href={btn.link} className="block w-full">
                      <span
                        className="
                          block w-full truncate rounded-lg py-2.5 text-center text-xs sm:text-sm font-semibold
                          border border-primary text-primary
                          hover:bg-primary hover:text-white
                          active:scale-[0.97]
                          transition-all duration-200 ease-out
                          px-2 md:px-4
                        "
                      >
                        {btn.label}
                      </span>
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <Link href={APP_ROUTES.COMPARISON} className="flex justify-end">
          <button className="text-primary text-sm font-medium hover:underline flex items-center gap-2">
            See All Comparison
            <HiArrowSmallUp className="rotate-45 text-xl" />
          </button>
        </Link>
      </div>
    </section>
  );
}
