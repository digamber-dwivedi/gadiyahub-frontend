"use client";

import UnderLineTabs from "@/components/ui/tabs/UnderLineTabs";
import Link from "next/link";
import React, { useMemo, useState } from "react";
import type { PricePopularCity } from "@/v2/domains/newVehicle/types/price.types";
import { cityCars } from "./data/OnRoadData";

type TabType = "nearby" | "popular";

interface MockCityCar {
  id: string;
  city: string;
  carName: string;
  price: string;
  tab: TabType;
  link: string;
}

interface Props {
  /** Section heading override (e.g. "Hyundai Venue N Line On-road Price"). */
  modelName?: string;
  /** Cities near the user — drives the "Nearby City" tab when present. */
  nearbyCities?: PricePopularCity[];
  /** Popular cities for the model — drives the "Popular City" tab. */
  popularCities?: PricePopularCity[];
  /** Category slug for building city links (defaults to "cars"). */
  categorySlug?: string;
  /** Model slug — appended to city links. */
  modelSlug?: string;
}

const slugify = (value: string): string =>
  value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

const buildCityLink = (
  category: string,
  modelSlug: string | undefined,
  cityName: string,
): string => {
  const citySlug = slugify(cityName);
  if (!modelSlug) return `/${category}/${citySlug}`;
  return `/${category}/${modelSlug}/on-road-price/${citySlug}`;
};

const OnRoadPriceByCity: React.FC<Props> = ({
  modelName,
  nearbyCities = [],
  popularCities = [],
  categorySlug = "cars",
  modelSlug,
}) => {
  const hasNearby = nearbyCities.length > 0;
  const hasPopular = popularCities.length > 0;
  const hasApiData = hasNearby || hasPopular;

  // Derived tabs — only show those backed by data; "Popular" first when both exist.
  const tabs = useMemo(() => {
    if (!hasApiData)
      return [{ label: "Nearby City", value: "nearby" as TabType }];
    const out: { label: string; value: TabType }[] = [];
    if (hasPopular) out.push({ label: "Popular City", value: "popular" });
    if (hasNearby) out.push({ label: "Nearby City", value: "nearby" });
    return out;
  }, [hasApiData, hasPopular, hasNearby]);

  const [activeTab, setActiveTab] = useState<TabType>(
    tabs[0]?.value ?? "nearby",
  );

  const heading = modelName
    ? `Popular Cities Price for ${modelName}`
    : "Trending Tata Cars";

  // Render-data: prefer API; fall back to mock when no API rows are passed.
  const apiList: PricePopularCity[] = hasApiData
    ? activeTab === "popular"
      ? popularCities
      : nearbyCities
    : [];

  const mockList: MockCityCar[] = !hasApiData
    ? (cityCars as MockCityCar[]).filter((item) => item.tab === activeTab)
    : [];

  return (
    <section className="lg:bg-white w-full  lg:p-[18px_28px] drop-shadow-lg max-lg:border-none border border-[#E1E8ED] rounded-xl 2xl:min-w-[440px] h-fit">
      {/* Heading */}
      <h3 className="text-2xl sm:text-3xl lg:text-xl font-semibold leading-[150%] pb-3 sm:pb-5">
        {heading}
      </h3>

      {/* Tabs */}
      <UnderLineTabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={(value) => setActiveTab(value as TabType)}
      />

      <div className="flex items-center justify-between pt-3">
        <p className="sm:font-medium">City</p>
        <p className="sm:font-medium">On-road Price</p>
      </div>

      {/* List */}
      <div className="mt-4  lg:h-[260px] overflow-y-scroll no-scrollbar">
        <div className="space-y-3">
          {hasApiData
            ? apiList.map((item) => (
                <Link
                  href={buildCityLink(categorySlug, modelSlug, item.cityName)}
                  key={`${activeTab}-${item.cityId}`}
                  className="flex flex-col gap-4"
                >
                  <div className="w-full bg-[#EEF2F8] flex flex-row items-center justify-between gap-4 p-2 sm:p-4 xl:p-3 rounded sm:rounded-lg cursor-pointer hover:bg-[#e4ebf3] transition">
                    <div className="flex flex-col">
                      <span className="text-base font-semibold">
                        {item.cityName}
                      </span>
                      {modelName ? (
                        <span className=" text-sm text-[#828C97] font-medium">
                          {modelName}
                        </span>
                      ) : null}
                    </div>
                    <div className="text-sm md:text-base font-semibold text-black">
                      {item.priceRange || "—"}
                    </div>
                  </div>
                </Link>
              ))
            : mockList.map((item) => (
                <Link
                  href={item.link}
                  key={item.id}
                  className="flex flex-col gap-4"
                >
                  <div className="w-full bg-[#EEF2F8] flex flex-row items-center justify-between gap-4 p-2 sm:p-4 xl:p-3 rounded sm:rounded-lg cursor-pointer hover:bg-[#e4ebf3] transition">
                    <div className="flex flex-col">
                      <span className="text-base font-semibold">
                        {item.city}
                      </span>
                      <span className=" text-sm text-[#828C97] font-medium">
                        {item.carName}
                      </span>
                    </div>
                    <div className="text-sm md:text-base font-semibold text-black">
                      {item.price}
                    </div>
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </section>
  );
};

export default OnRoadPriceByCity;
