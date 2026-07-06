"use client";
import React, { useMemo, useState } from "react";
import type { SearchFilters } from "../types/Dealerstype";
import { brands, categories, cities } from "../data/Dealersdata";
import { AiOutlineSearch } from "react-icons/ai";

interface SearchSectionProps {
  bgColor?: string;
  width?: string;
  backdropBlur?: string;
}

const SearchSection: React.FC<SearchSectionProps> = ({
  bgColor,
  width,
  backdropBlur,
}) => {
  const [filters, setFilters] = useState<SearchFilters>({
    categoryId: "",
    brandId: "",
    cityId: "",
    query: "",
  });

  const filteredBrands = useMemo(() => {
    if (!filters.categoryId) return brands;
    return brands.filter((b) => b.categoryId === filters.categoryId);
  }, [filters.categoryId]);

  const handleChange = (key: keyof SearchFilters, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      ...(key === "categoryId" && { brandId: "" }),
    }));
  };

  const handleSearch = () => {
    console.log("Vehicle Search:", filters);
  };

  return (
    <section
      style={{
        background: bgColor || "rgba(255,255,255,0.7)",
        width: "100%",
        maxWidth: width || "100%",
        backdropFilter: `blur(${backdropBlur || "16px"})`,
        WebkitBackdropFilter: `blur(${backdropBlur || "16px"})`,
      }}
      className=" mx-auto p-4 sm:p-5 lg:p-6 xl:p-8 rounded-xl lg:rounded-2xl drop-shadow-sm"
    >
      <div className="flex flex-wrap lg:flex-nowrap items-end gap-3 sm:gap-4">
        {/* Category */}
        <div className="w-full sm:flex-1 min-w-[200px]">
          <label className="block text-xs uppercase font-semibold tracking-[1.2px] mb-1 sm:mb-2">
            category
          </label>
          <select
            value={filters.categoryId}
            onChange={(e) => handleChange("categoryId", e.target.value)}
            className="rounded-lg px-3 py-2 md:py-3 w-full md:max-w-[232px] xl:min-w-[250px] 2xl:min-w-[304px] focus:outline-none focus:ring-primary bg-[#F3F4F5] text-sm text-black"
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Brand */}
        <div className="w-full sm:flex-1 min-w-[200px]">
          <label className="block text-xs uppercase font-semibold tracking-[1.2px] mb-1 sm:mb-2">
            Brand
          </label>
          <select
            value={filters.brandId}
            onChange={(e) => handleChange("brandId", e.target.value)}
            className="rounded-lg px-3 py-2 md:py-3 w-full md:max-w-[232px] xl:min-w-[250px] 2xl:min-w-[304px] focus:outline-none focus:ring-primary bg-[#F3F4F5] text-sm text-black"
          >
            <option value="">Select Brand</option>
            {filteredBrands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>
        </div>

        {/* City */}
        <div className="w-full sm:flex-1 min-w-[200px]">
          <label className="block text-xs uppercase font-semibold tracking-[1.2px] mb-1 sm:mb-2">
            City
          </label>
          <select
            value={filters.cityId}
            onChange={(e) => handleChange("cityId", e.target.value)}
            className="rounded-lg px-3 py-2 md:py-3 w-full md:max-w-[232px] xl:min-w-[250px] 2xl:min-w-[304px] focus:outline-none focus:ring-primary bg-[#F3F4F5] text-sm text-black"
          >
            <option value="">Select City</option>
            {cities.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name}
              </option>
            ))}
          </select>
        </div>

        {/* Button */}
        <div className="w-full sm:flex-1 min-w-[200px] flex items-end pt-5">
          <button
            onClick={handleSearch}
            className="bg-primary text-white rounded-lg px-4 py-2 md:py-3 w-full md:max-w-[232px] xl:min-w-[250px] 2xl:min-w-[304px] hover:bg-primary/90 transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            Search
            <AiOutlineSearch className="text-white text-lg" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default SearchSection;
