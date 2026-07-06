"use client";

import React, { useState, useEffect } from "react";
import { IoFilterSharp } from "react-icons/io5";
import FilterPanel from "./components/FilterPanel";
import ElectricCarGrid from "../new-vehicle-filters/components/ElectricCarGrid";
import { RecommendedCardSkeleton } from "@/components/ui";
import { useElectricFilters } from "./hooks/useElectricFilters";

const ElectricVehicleFilter = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [firstVisit, setFirstVisit] = useState(true);

  const {
    filters,
    setFilters,
    categoriesData,
    subcategoriesData,
    brandsData,
    cards,
    topSelling,
    initialLoading,
    loadingMore,
    clearAll,
    handleSliderRelease,
    priceDraft,
    setPriceDraft,
  } = useElectricFilters();

  useEffect(() => {
    if (!initialLoading) {
      setFirstVisit(false);
    }
  }, [initialLoading]);

  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      <div className="flex flex-col xl:flex-row">
        <FilterPanel
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          filters={filters}
          setFilters={setFilters}
          priceDraft={priceDraft}
          setPriceDraft={setPriceDraft}
          categories={categoriesData}
          subcategories={subcategoriesData}
          brands={brandsData}
          clearAll={clearAll}
          handleSliderRelease={handleSliderRelease}
        />
        <div className="w-full xl:w-3/4 px-4 xl:py-6 md:py-4 py-2">
          <div className="flex justify-between items-center z-20">
            <h1 className="text-lg sm:text-xl lg:text-2xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent leading-tight">
              Go Electric Go Green
            </h1>
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="btn btn-sm btn-primary xl:hidden"
            >
              Filter <IoFilterSharp size={18} />
            </button>
          </div>

          <p className="text-sm text-gray-500 mt-3 max-w-3xl leading-relaxed transition-all duration-300 max-sm:hidden mb-4">
            Explore the latest models, from city hatchbacks to rugged SUVs — all
            in one place. Filter by brand, price, features, and more to match
            your style and budget. Drive into the future with confidence and
            clarity.
          </p>

          {/* Main content display */}
          {firstVisit || initialLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <RecommendedCardSkeleton key={i} />
              ))}
            </div>
          ) : topSelling.length > 0 ? (
            <ElectricCarGrid cars={topSelling} fullRowsOnly />
          ) : cards.length > 0 ? (
            <ElectricCarGrid cars={cards} />
          ) : (
            <p className="text-center py-4">No results found</p>
          )}
          {loadingMore && (
            <div className="flex justify-center my-4">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-blue-500"></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ElectricVehicleFilter;
