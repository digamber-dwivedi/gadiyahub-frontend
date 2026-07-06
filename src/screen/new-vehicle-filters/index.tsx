"use client";
import React, { useEffect, useRef, useState } from "react";
import FilterPanel from "./components/FilterPanel";

import { useVehicleFilters } from "./hooks/useNewVehicleFilters";
import type { Filters } from "./type";
import HeaderBar from "./components/HeaderBar";
import FilterTags from "./components/FilterTags";
import VehicleGrid from "./components/VehicleGrid";

const NewVehicleFilter: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const {
    isElectric,
    filters,
    setFilters,
    categoriesData,
    subcategoriesData,
    brandsData,
    mergedCars,
    initialLoading,
    loadingMore,
    totalRecords,
    clearAll,
    handleSliderRelease,
    priceDraft,
    setPriceDraft,
    fuelTypesData,
    transmissions,
    fetchNextPage,
    hasMore,
  } = useVehicleFilters();

  const observerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = observerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !loadingMore && hasMore) fetchNextPage();
        });
      },
      { rootMargin: "200px", threshold: 0.1 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [loadingMore, hasMore, fetchNextPage]);

  const isFilterActive = (f?: Filters) => {
    if (!f) return false;
    const isDefaultPrice = f.price?.[0] === 0 && f.price?.[1] === 100000000;
    return Boolean(
      f.category ||
      f.subcategory ||
      f.brand ||
      f.fuel ||
      f.transmission ||
      !isDefaultPrice,
    );
  };

  const anyFilterActive = isFilterActive(filters);

  const removeFilter = (key: keyof Filters) => {
    if (key === "price") {
      setFilters((prev) => ({ ...prev, price: [0, 100000000] }));
      setPriceDraft([0, 100000000]);
      return;
    }
    if (key === "category") {
      setFilters((prev) => ({
        ...prev,
        category: undefined,
        subcategory: undefined,
        brand: undefined,
      }));
      return;
    }
    if (key === "subcategory") {
      setFilters((prev) => ({
        ...prev,
        subcategory: undefined,
        brand: undefined,
      }));
      return;
    }
    setFilters((prev) => ({ ...prev, [key]: undefined }));
  };

  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      <div className="flex flex-col xl:flex-row">
        {/* Sidebar Filter Panel */}
        <FilterPanel
          initialLoading={initialLoading}
          isElectric={isElectric}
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
          fuels={fuelTypesData}
          transmissions={transmissions}
        />

        {/* Main content */}
        <div className="w-full">
          <div className="z-10 sticky top-0 bg-white sm:px-4 px-2 py-2">
            <HeaderBar
              isElectric={isElectric}
              totalRecords={totalRecords}
              onOpenFilters={() => setIsSidebarOpen(true)}
            />

            <FilterTags
              filters={filters}
              removeFilter={removeFilter}
              anyFilterActive={anyFilterActive}
              clearAll={clearAll}
            />
          </div>

          <VehicleGrid
            initialLoading={initialLoading}
            mergedCars={mergedCars}
            loadingMore={loadingMore}
            observerRef={observerRef}
          />
        </div>
      </div>
    </div>
  );
};

export default NewVehicleFilter;
