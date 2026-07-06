"use client";
import React, { useMemo, useState } from "react";
import { BrandCard } from "@/components/ui";
import { BrandListProps } from "../type";
import { SectionWrapper } from "@/components/comman";

const BrandList: React.FC<BrandListProps> = ({
  brands,
  activeCategory,
  isLoading,
  scrollRef,
}) => {
  const [showAllSmall, setShowAllSmall] = useState(false);

  const smallScreenVisible = useMemo(() => {
    if (!brands) return [];
    return showAllSmall ? brands : brands.slice(0, 8);
  }, [brands, showAllSmall]);

  return (
    <SectionWrapper className="bg-white">
      <div
        ref={scrollRef}
        className="hidden sm:grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-4 p-"
      >
        {isLoading ? (
          Array.from({ length: 10 }).map((_, index) => (
            <div
              key={index}
              className="w-full h-40 bg-gray-200 animate-pulse rounded-md"
            ></div>
          ))
        ) : brands && brands.length > 0 ? (
          <>
            {brands.map((brand, i) => (
              <BrandCard
                key={brand.id ?? i}
                name={brand.name}
                logoPath={brand.logoPath || ""}
                categoryName={activeCategory}
              />
            ))}
          </>
        ) : (
          <p className="text-gray-500 text-sm">No brands found.</p>
        )}
      </div>

      <section className="block sm:hidden mt-4">
        <div className="grid grid-cols-3 gap-2 px-1">
          {isLoading ? (
            Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="w-full h-24 bg-gray-200 animate-pulse rounded-md"
              ></div>
            ))
          ) : smallScreenVisible && smallScreenVisible.length > 0 ? (
            smallScreenVisible.map((brand, i) => (
              <BrandCard
                key={brand.id ?? i}
                name={brand.name}
                logoPath={brand.logoPath || ""}
                categoryName={activeCategory}
              />
            ))
          ) : (
            <p className="text-gray-500 text-sm col-span-4">No brands found.</p>
          )}
          {brands && brands.length > 8 && !showAllSmall && (
            <button
              onClick={() => setShowAllSmall((s) => !s)}
              className="font-semibold text-xs  sm:text-[15px] text-center text-gray-900 px-3 py-2 border-2 border-primary/50 rounded-md shadow-sm hover:bg-gray-50"
              aria-expanded={showAllSmall}
            >
              View more
              <span className="block">({brands.length - 8})</span>
            </button>
          )}
        </div>
      </section>
    </SectionWrapper>
  );
};

export default BrandList;
