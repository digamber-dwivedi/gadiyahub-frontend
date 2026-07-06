import React, { useState, useMemo } from "react";
import { FaGasPump, FaCogs, FaCheckCircle } from "react-icons/fa";
import { GiGearStickPattern } from "react-icons/gi";
import { RippleButton } from "@/components/ui/button";
import { SectionWrapper } from "@/components/comman";

export type Variants = {
  id: number;
  variantName: string;
  fuelType: "Petrol" | "Diesel";
  transmission: "Manual" | "Automatic";
  viewCount: string;
  categoryId?: number;
  price: number;
};

type Props = {
  variants: Variants[];
  activeVariantId: number;
  onSelect: (variant: Variants) => void;
};

const VariantListWithCards: React.FC<Props> = ({
  variants,
  activeVariantId,
  onSelect,
}) => {
  const fuelTypes = useMemo(() => {
    const types = Array.from(new Set(variants.map((v) => v.fuelType)));
    return types as Variants["fuelType"][];
  }, [variants]);

  const [activeTab, setActiveTab] = useState<Variants["fuelType"]>(
    fuelTypes.length > 0 ? fuelTypes[0] : "Petrol",
  );

  const filteredVariants = variants.filter(
    (variant) => variant.fuelType === activeTab,
  );

  const handleSelect = (variant: Variants) => {
    if (typeof window !== "undefined" && window.innerWidth <= 1023) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
    onSelect(variant);
  };

  return (
    <div className="bg-white sm:shadow-sm rounded-xl w-full p-1 max-sm:py-2 sm:p-2 border border-gray-200">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-semibold text-xl mb-0">
          <span className="text-primary">Model</span> Variant
        </h2>
      </div>

      {/* Fuel Type Tabs */}
      <div className="flex gap-2 sm:gap-3 border-b border-gray-200 pb-1 mb-3 sm:mb-4">
        {fuelTypes.map((category) => {
          const isActive = activeTab === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveTab(category)}
              className={`inline-flex items-center gap-2 rounded-lg px-2 sm:px-2 py-2 text-xs sm:text-sm font-semibold transition-all duration-200
                ${
                  isActive
                    ? "bg-primary text-white shadow-sm"
                    : "bg-gray-50 text-gray-700 hover:bg-primary/5 hover:text-primary"
                }`}
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-white/10 border border-white/40">
                <FaGasPump className="text-[13px]" />
              </span>
              {category}
            </button>
          );
        })}
      </div>

      <div className="space-y-4 sm:space-y-5">
        {filteredVariants.map((variant) => {
          const isActive = activeVariantId === variant.id;
          return (
            <div
              key={variant.id}
              onClick={() => handleSelect(variant)}
              className={`relative group border-2  rounded-xl p-2 sm:p-3 transition-all duration-200 cursor-pointer 
                ${
                  isActive
                    ? "border-primary/80 bg-primary/5 shadow-md  scale-[1.01]"
                    : "border-gray-200 hover:border-primary/60 hover:shadow-sm"
                }`}
            >
              {isActive && (
                <span className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-primary" />
              )}

              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-col gap-1">
                    <h2 className="lg:text-lg text-sm font-bold text-gray-900">
                      {variant.variantName}
                    </h2>
                  </div>
                  <p className="lg:text-xl text-sm font-semibold text-primary text-right">
                    ₹ {Math.floor(variant.price).toLocaleString("en-IN")}
                  </p>
                </div>

                {/* 🔹 Specs row: only icon + value, bigger font */}
                <div className="flex flex-wrap justify-between items-center gap-2 sm:gap-3 text-sm sm:text-base">
                  {variant.fuelType && (
                    <div className="flex items-center gap-2 sm:gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/5">
                        <FaGasPump className="text-primary text-base" />
                      </span>
                      <span className="font-semibold text-gray-900">
                        {variant.fuelType}
                      </span>
                    </div>
                  )}
                  {variant.transmission && (
                    <div className="flex items-center gap-2 sm:gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/5">
                        <GiGearStickPattern className="text-primary text-base" />
                      </span>
                      <span className="font-semibold text-gray-900">
                        {variant.transmission}
                      </span>
                    </div>
                  )}

                  {variant.viewCount && Number(variant.viewCount) > 0 && (
                    <div className="hidden sm:flex items-center gap-2 sm:gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/5">
                        <FaCogs className="text-primary text-base" />
                      </span>
                      <span className="font-semibold text-gray-900">
                        {variant.viewCount}
                      </span>
                    </div>
                  )}
                </div>

                {/* Action row */}
                <div className="mt-1 flex justify-end">
                  <RippleButton
                    onClick={() => {
                      handleSelect(variant);
                    }}
                  >
                    {isActive ? "EMI showing " : "Check EMI"}
                  </RippleButton>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VariantListWithCards;
