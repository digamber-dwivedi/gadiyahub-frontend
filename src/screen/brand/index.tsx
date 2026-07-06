// src/app/brand/page.tsx
"use client";

import CategoryTabs from "./components/CategoryTabs";
import BrandList from "./components/BrandList";
import PopularVehicle from "./components/PopularVehicles";
import ExploreSubcategory from "./components/ExploreSubcategory";
import { Key } from "react";

import {
  categorySubcategoryMap,
  electricSubcategoryMap,
} from "./utils/subcategoryConfig";
import { useBrandsPage } from "./utils/utils";
import ChooseAllVehicle from "./components/ChooseAllVehicle";
import { isElectricCategory } from "@/shared/utils/checkElectricCategory";
import VehiclePrices from "../home/VehiclePrices";

export default function BrandsPage() {
  const {
    activeCategory,
    activeTab,
    tabRefs,
    categoryData,
    brandData,
    isLoading,
  } = useBrandsPage();

  // ref to the BrandList container

  return (
    <>
      <div className="text-center relative ">
        <div className="relative z-10 my-4">
          <h1 className="text-xl sm:text-2xl  font-black tracking-tight ">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Compare & Explore {activeCategory} Models{" "}
            </span>
          </h1>

          <div className="flex justify-center gap-1 mt-1">
            <div className="h-1 w-8 bg-blue-600 rounded-full"></div>
            <div className="h-1 w-8 bg-purple-600 rounded-full"></div>
            <div className="h-1 w-8 bg-pink-600 rounded-full"></div>
          </div>

          <p className="text-gray-600 text-sm   font-medium">
            Find your ideal ride from our premium collection
          </p>
        </div>
      </div>

      <CategoryTabs
        categories={categoryData?.data || []}
        activeCategory={activeCategory || ""}
        tabRefs={tabRefs}
      />

      <ChooseAllVehicle
        categoryId={activeTab ?? 0}
        categoryName={activeCategory ?? ""}
      />

      {(activeTab === 1 || activeTab === 3) && (
        <VehiclePrices
          categoryId={activeTab ?? 0}
          categoryName={activeCategory || ""}
        />
      )}

      <BrandList
        brands={brandData?.data || []}
        activeCategory={activeCategory ?? ""}
        isLoading={isLoading}
      />

      {(isElectricCategory(activeCategory || "")
        ? electricSubcategoryMap[activeCategory || ""]
        : categorySubcategoryMap[activeCategory || ""]
      )?.map((subName: string, idx: Key | null | undefined) => (
        <ExploreSubcategory
          key={String(idx)}
          categoryId={activeTab ?? 0}
          categoryName={activeCategory || ""}
          subcategoryName={subName}
        />
      ))}

      <PopularVehicle categoryId={activeTab ?? 0} />
    </>
  );
}
