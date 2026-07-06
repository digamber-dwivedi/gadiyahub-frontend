"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { IoLocationSharp } from "react-icons/io5";
import UsedHeading from "@/components/ui/heading/UsedHeading";
import type { PriceCityGroup } from "@/v2/domains/newVehicle/types/price.types";

/* ===================== TYPES ===================== */

interface Variant {
  name: string;
  model: string;
  onRoadPrice: string;
  exShowroomPrice: string;
  emi: string;
}

interface CityPrice {
  id: number;
  city: string;
  image: string;
  variants: Variant[];
}

/** Adapter: the SSR mapper produces `PriceCityGroup`s with `cityName`. */
const fromApiGroup = (g: PriceCityGroup): CityPrice => ({
  id: g.id,
  city: g.cityName,
  image: g.image || "/assets/images/delhi_location_img.png",
  variants: g.variants.map((v) => ({
    name: v.name,
    model: v.model,
    onRoadPrice: v.onRoadPrice,
    exShowroomPrice: v.exShowroomPrice,
    emi: v.emi,
  })),
});

/* ===================== MOCK DATA ===================== */

const COMMON_VARIANTS: Variant[] = [
  {
    name: "Tata Nexon Smart",
    model: "Base Model",
    onRoadPrice: "₹8,21,140",
    exShowroomPrice: "₹7,31,890",
    emi: "₹23,846",
  },
  {
    name: "Tata Nexon Pure",
    model: "Mid Model",
    onRoadPrice: "₹9,10,000",
    exShowroomPrice: "₹8,10,000",
    emi: "₹25,500",
  },
  {
    name: "Tata Nexon Creative",
    model: "Mid+ Model",
    onRoadPrice: "₹9,80,000",
    exShowroomPrice: "₹8,80,000",
    emi: "₹27,000",
  },
  {
    name: "Tata Nexon Fearless",
    model: "Top Model",
    onRoadPrice: "₹10,50,000",
    exShowroomPrice: "₹9,50,000",
    emi: "₹29,500",
  },
  {
    name: "Tata Nexon Fearless+",
    model: "Top+ Model",
    onRoadPrice: "₹11,20,000",
    exShowroomPrice: "₹10,10,000",
    emi: "₹31,000",
  },
];

const CITY_DATA: CityPrice[] = [
  {
    id: 1,
    city: "Delhi, NCR",
    image: "/assets/images/delhi_location_img.png",
    variants: COMMON_VARIANTS,
  },
  {
    id: 2,
    city: "Mumbai",
    image: "/assets/images/delhi_location_img.png",
    variants: COMMON_VARIANTS,
  },
  {
    id: 3,
    city: "Bangalore",
    image: "/assets/images/delhi_location_img.png",
    variants: COMMON_VARIANTS,
  },
  {
    id: 4,
    city: "Chennai",
    image: "/assets/images/delhi_location_img.png",
    variants: COMMON_VARIANTS,
  },
  {
    id: 5,
    city: "Hyderabad",
    image: "/assets/images/delhi_location_img.png",
    variants: COMMON_VARIANTS,
  },
  {
    id: 6,
    city: "Pune",
    image: "/assets/images/delhi_location_img.png",
    variants: COMMON_VARIANTS,
  },
  {
    id: 7,
    city: "Kolkata",
    image: "/assets/images/delhi_location_img.png",
    variants: COMMON_VARIANTS,
  },
];

/* ===================== CARD ===================== */

const CityCard: React.FC<{
  data: CityPrice;
  selectedVariantIndex: number;
}> = React.memo(({ data, selectedVariantIndex }) => {
  // Falls back to the first variant when the chosen index isn't available
  // for this city (variant counts can differ between cities in API data).
  const selectedVariant =
    data.variants[selectedVariantIndex] ?? data.variants[0];
  if (!selectedVariant) return null;

  return (
    <div className="bg-white border border-[#E1E8ED] rounded-lg shadow-md p-3 group">
      {/* Image */}
      <div className="relative overflow-hidden rounded-md">
        <Image
          src={data.image}
          alt={data.city}
          width={240}
          height={180}
          className="w-full h-[180px] object-cover rounded-md transition-transform duration-500 group-hover:scale-125"
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex justify-center items-center gap-2 bg-black/20 px-3 py-1 rounded w-full h-full">
            <IoLocationSharp className="text-white" />
            <h3 className="text-white text-lg font-semibold md:text-xl leading-[150%]">
              {data.city}
            </h3>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mt-3 space-y-3">
        <h4 className="text-base md:text-lg font-semibold">
          {selectedVariant.name}{" "}
          <span className="text-xs text-gray-500 font-normal">
            ({selectedVariant.model})
          </span>
        </h4>

        <div className="flex justify-between">
          <div>
            <h4 className="font-bold text-primary">
              {selectedVariant.onRoadPrice}
            </h4>
            <span className="text-xs text-gray-500">On-road price</span>
          </div>

          <div>
            <h4 className="font-bold text-amber-500">
              {selectedVariant.exShowroomPrice}
            </h4>
            <span className="text-xs text-gray-500">Ex-Showroom</span>
          </div>
        </div>

        <p className="text-sm sm:text-base text-gray-600">
          Get EMI:
          <span className="font-semibold text-black">
            {" "}
            {selectedVariant.emi}
          </span>
        </p>
      </div>
    </div>
  );
});

CityCard.displayName = "CityCard";

/* ===================== MAIN ===================== */

interface PriceByCityProps {
  /** Mapped city groups from the SSR loader. Falls back to mock when empty. */
  cityPriceGroups?: PriceCityGroup[];
}

const PriceByCity: React.FC<PriceByCityProps> = ({ cityPriceGroups }) => {
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(5);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);

  // Prefer API data; fall back to mock when no rows are passed.
  const cities: CityPrice[] = useMemo(() => {
    if (cityPriceGroups && cityPriceGroups.length > 0) {
      return cityPriceGroups.map(fromApiGroup);
    }
    return CITY_DATA;
  }, [cityPriceGroups]);

  // The "select variant" dropdown is sourced from the first city — variants
  // are uniform across cities for a given model.
  const variantOptions = cities[0]?.variants ?? [];

  const filteredCities = useMemo(() => {
    return cities.filter((item) =>
      item.city.toLowerCase().includes(search.toLowerCase()),
    );
  }, [cities, search]);

  const handleToggle = () => {
    if (visibleCount >= filteredCities.length) {
      setVisibleCount(5);
    } else {
      setVisibleCount((prev) => prev + 5);
    }
  };

  return (
    <section className="flex flex-col gap-6">
      <div className="flex max-sm:flex-col sm:items-center gap-2 justify-between px-3 2xl:px-0">
        <UsedHeading heading="Price by City" />

        <select
          value={selectedVariantIndex}
          onChange={(e) => setSelectedVariantIndex(Number(e.target.value))}
          className="border border-[#E1E8ED] px-3 py-2 rounded-md outline-none max-md:max-w-[367px] sm:w-fit text-sm sm:text-base max-sm:h-[38px]"
        >
          {variantOptions.map((variant, index) => (
            <option key={index} value={index}>
              {variant.name} ({variant.model})
            </option>
          ))}
        </select>
      </div>

      {/* <input
          type="text"
          placeholder="Search city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-[#E1E8ED] px-3 py-2 rounded-md w-full sm:w-[300px] outline-none h-fit text-sm sm:text-base max-sm:h-[38px]"
        /> */}

      <div
        className="grid gap-3 sm:gap-5 
        grid-cols-1
        sm:grid-cols-2 
        md:grid-cols-3 
        lg:grid-cols-4 
        xl:grid-cols-5"
      >
        {filteredCities.slice(0, visibleCount).map((item) => (
          <CityCard
            key={item.id}
            data={item}
            selectedVariantIndex={selectedVariantIndex}
          />
        ))}
      </div>

      {filteredCities.length > 5 && (
        <button
          onClick={handleToggle}
          className="mx-auto bg-primary border border-primary text-white hover:text-primary px-4 py-2 rounded-md hover:bg-transparent transition duration-300 cursor-pointer font-medium max-sm:text-sm"
        >
          {visibleCount >= filteredCities.length ? "Load less" : "Load more"}
        </button>
      )}
    </section>
  );
};

export default PriceByCity;
