"use client";

import Image from "next/image";
import React, { useMemo, useState } from "react";
import { FaRegEdit } from "react-icons/fa";

import { variantsData } from "./data/VarientsEmiData";
import type { Varianttype } from "./types/VarientsEmi";

interface Props {
  commonTab: "all" | "automatic" | "manual";
  fuelTab: "all" | "petrol" | "diesel";
}

const VariantsPriceByCity = ({ commonTab, fuelTab }: Props) => {
  const INITIAL_COUNT = 8;

  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_COUNT);
  const [city, setCity] = useState<string>("Delhi");

  // ✅ Compare state
  const [selectedVariants, setSelectedVariants] = useState<number[]>([]);

  // ✅ FILTER FIRST
  const filteredVariants = useMemo(() => {
    return variantsData.filter((variant) => {
      const fuelMatch = fuelTab === "all" || variant.fuel === fuelTab;

      const transmissionMatch =
        commonTab === "all" || variant.transmission === commonTab;

      return fuelMatch && transmissionMatch;
    });
  }, [commonTab, fuelTab]);

  const visibleVariants: Varianttype[] = filteredVariants.slice(
    0,
    visibleCount,
  );

  const isExpanded = visibleCount >= filteredVariants.length;

  const handleToggle = () => {
    setVisibleCount((prev) =>
      prev >= filteredVariants.length ? INITIAL_COUNT : filteredVariants.length,
    );
  };

  const handleChangeCity = () => {
    const newCity = prompt("Enter city name");

    if (newCity?.trim()) {
      setCity(newCity.trim());
    }
  };

  // ✅ Compare checkbox handler
  const handleCompareSelect = (id: number) => {
    setSelectedVariants((prev) => {
      // remove
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }

      // max 4
      if (prev.length >= 4) {
        alert("You can compare maximum 4 variants only");
        return prev;
      }

      return [...prev, id];
    });
  };

  // ✅ Compare button show only when min 2 selected
  const showCompareButton = selectedVariants.length >= 2;

  const handleCompare = () => {
    // example compare page route
    const query = selectedVariants.join(",");

    // redirect
    window.location.href = `/compare?variants=${query}`;
  };

  return (
    <section className="relative">
      {/* Header */}
      <div className="flex sm:items-center justify-between max-sm:flex-col gap-2">
        <h3 className="text-lg sm:text-xl md:text-2xl xl:text-3xl font-semibold">
          All Variants Prices in {city}
        </h3>

        <button
          onClick={handleChangeCity}
          className="text-xs text-[#6C6354] inline-flex items-center gap-2 cursor-pointer"
        >
          Change City
          <FaRegEdit className="text-lg text-primary" />
        </button>
      </div>

      {/* Cards */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-4 xl:gap-6">
        {visibleVariants.map((variant) => {
          const isChecked = selectedVariants.includes(variant.id);

          return (
            <div
              key={variant.id}
              className="w-full max-w-[320px] rounded-lg p-[14px_8px] bg-white drop-shadow-lg"
            >
              {/* Image Section */}
              <div className="relative rounded-lg overflow-hidden">
                {/* ✅ Compare Checkbox */}
                <div className="absolute top-2 right-2 z-20">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleCompareSelect(variant.id)}
                    className="cursor-pointer w-3 h-3 sm:w-4 sm:h-4"
                  />
                </div>

                <Image
                  src={variant.image}
                  alt={variant.name}
                  width={304}
                  height={203}
                  className="max-sm:w-full max-sm:h-[100px] aspect-3/2 object-cover object-center"
                />

                <div className="absolute bg-black/50 w-full h-full flex items-center justify-center top-0 left-0">
                  <h3 className="text-sm sm:text-lg xl:text-xl font-semibold text-white text-center px-2">
                    {variant.name}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col gap-2 sm:gap-3 xl:gap-4 pt-3 sm:pt-4">
                <h3 className="text-primary text-sm sm:text-base md:text-lg font-semibold">
                  ₹{Number(variant.price).toLocaleString()}{" "}
                  <span className="text-[#6C6354] text-[10px] sm:text-xs font-normal">
                    On-road price
                  </span>
                </h3>

                <div className="w-full bg-[#E8EEF5] h-[2px]" />

                <button
                  onClick={() => alert(`EMI for ${variant.name}`)}
                  className="bg-primary rounded-[6px] py-1 sm:p-[6px_10px] md:p-[8px_12px] text-white max-sm:text-xs md:text-sm w-full"
                >
                  Get EMI :
                  <span className="font-bold text-sm sm:text-base md:text-lg">
                    ₹{Number(variant.emi).toLocaleString()}/Mo
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Load More */}
      {filteredVariants.length > INITIAL_COUNT && (
        <button
          onClick={handleToggle}
          className="mx-auto mt-4 bg-primary border border-primary text-white hover:text-primary px-4 py-2 rounded-md hover:bg-transparent transition duration-300 cursor-pointer font-medium max-sm:text-sm block"
        >
          {isExpanded ? "Load less..." : "Load more..."}
        </button>
      )}

      {/* ✅ Compare Bottom Popup */}
      {showCompareButton && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-white shadow-2xl border border-gray-200 rounded-lg px-3 md:px-4 sm:px-6 py-3 flex max-sm:flex-col items-center gap-4 md:gap-8 max-sm:w-[315px] w-full max-w-[467px]">
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-black">
              {selectedVariants.length} Variant
              {selectedVariants.length > 1 ? "s" : ""} Selected
            </span>

            <span className="text-xs text-gray-500">
              Minimum 2 and maximum 4 variants allowed
            </span>
          </div>

          <button
            onClick={handleCompare}
            className="bg-primary text-white px-5 py-2 rounded-lg font-medium hover:opacity-90 transition cursor-pointer max-sm:w-full hover:scale-105 duration-300"
          >
            Compare Now
          </button>
        </div>
      )}
    </section>
  );
};

export default VariantsPriceByCity;
