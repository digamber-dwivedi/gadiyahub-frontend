"use client";

import { useState } from "react";
import { SectionWrapper } from "@/components/comman";
import { RippleButton } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/heading";
import CategoryFilter from "./components/CategoryFilter";
import LocationFilter from "./components/LocationFilter";
import { DealerCardSkeleton } from "@/components/ui";
import DealerCard from "./components/DealerCard";
import { useSearchParams } from "next/navigation";
import { useDealerSearch } from "./hooks/useDealerSearch";

const tabs = ["Location", "Category"] as const;

const DealerPoint = () => {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("Location");

  const [filters, setFilters] = useState({
    category: "",
    categoryId: searchParams.get("categoryId")
      ? Number(searchParams.get("categoryId"))
      : null,
    brand: "",
    brandId: searchParams.get("brandId")
      ? Number(searchParams.get("brandId"))
      : null,
    model: "",
    modelId: searchParams.get("modelId")
      ? Number(searchParams.get("modelId"))
      : null,
    state: "",
    stateId: null,
    district: "",
    districtId: null,
    city: "",
    cityId: null,
  });

  const { dealers, isLoading, isButtonLoading, handleSearch } =
    useDealerSearch(filters);

  return (
    <SectionWrapper className="border sm:!p-5 border-gray-200 bg-white rounded-xl shadow-sm flex flex-col lg:flex-row gap-6 my-8">
      {/* Left Panel */}
      <div className="w-full lg:w-1/3 bg-base-100 lg:sticky top-10 sm:p-6 p-3 rounded-lg shadow-md border border-gray-200 h-fit">
        <h3 className="text-[20px] font-extrabold mb-4 text-primary relative inline-block">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Search Dealers
          </span>
          <span className="block h-1 w-20 bg-primary mt-2 rounded-full"></span>
        </h3>

        <div className="tabs mb-4 border-b border-gray-300">
          {tabs.map((tab) => (
            <a
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`tab tab-bordered font-semibold ${
                activeTab === tab
                  ? "tab-active border-b-2 border-primary text-primary"
                  : ""
              }`}
            >
              By {tab}
            </a>
          ))}
        </div>

        {activeTab === "Category" ? (
          <CategoryFilter filters={filters} setFilters={setFilters} />
        ) : (
          <LocationFilter filters={filters} setFilters={setFilters} />
        )}

        <RippleButton
          onClick={handleSearch}
          disabled={isButtonLoading}
          className="w-full mt-3 flex items-center justify-center gap-2"
        >
          {isButtonLoading ? (
            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          ) : (
            "Search"
          )}
        </RippleButton>
      </div>

      {/* Right Panel */}
      <div className="w-full lg:w-2/3">
        <SectionHeading title="Dealers List" subtitle="Explore" align="left" />

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4">
            {[...Array(6)].map((_, i) => (
              <DealerCardSkeleton key={i} />
            ))}
          </div>
        ) : dealers.length === 0 ? (
          <p className="text-gray-500">No dealers found for selected filters.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4">
            {dealers.map((dealer) => (
              <DealerCard key={dealer.id} dealer={dealer} />
            ))}
          </div>
        )}
      </div>
    </SectionWrapper>
  );
};

export default DealerPoint;
