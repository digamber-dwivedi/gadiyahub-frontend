"use client";
import React, { useState } from "react";
import DealerSectionHeader from "./common/DealerSectionHeader";

import { brandsData } from "./data/Dealersdata";
import type { Brandlists } from "./types/Dealerstype";
import BrandList from "./common/BrandList";
import { HiArrowSmallUp } from "react-icons/hi2";

type ByBrandsProps = {
  gridClassName?: string; // 👈 new prop
};

const ByBrands = ({
  gridClassName = "grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 sm:mt-6", //  default same as before
}: ByBrandsProps) => {
  const [selectedBrand, setSelectedBrand] = useState<Brandlists | null>(null);
  const [showAll, setShowAll] = useState(false);

  const handleSelect = (brand: Brandlists) => {
    setSelectedBrand(brand);
  };

  const handleToggle = () => {
    setShowAll((prev) => !prev);
  };

  const visibleBrands = showAll ? brandsData : brandsData.slice(0, 10);

  return (
    <section className="bg-white p-[16px_12px] md:p-4 xl:p-5 rounded-lg md:rounded-xl drop-shadow-lg">
      <DealerSectionHeader
        title="Browse by Brand"
        description="Explore trusted dealers for the right vehicle with better options and availability."
      />

      {/* Brand List */}
      <div className={gridClassName}>
        {visibleBrands.map((item) => (
          <BrandList
            key={item.id}
            item={item}
            isActive={selectedBrand?.id === item.id}
            onSelect={handleSelect}
          />
        ))}
      </div>

      {/* Toggle Button */}
      {brandsData.length > 10 && (
        <div className="flex justify-end mt-8 sm:mt-10">
          <button
            onClick={handleToggle}
            className="text-primary text-sm font-medium hover:underline flex items-center gap-2"
          >
            {showAll ? "View Less Brands" : "View All Brands"}
            <HiArrowSmallUp
              className={`text-xl transition-transform ${
                showAll ? "rotate-[-135deg]" : "rotate-45"
              }`}
            />
          </button>
        </div>
      )}
    </section>
  );
};

export default ByBrands;
