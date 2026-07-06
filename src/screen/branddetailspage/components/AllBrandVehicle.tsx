"use client";

import React, { useState } from "react";

import TabsHeader from "@/components/ui/tabs/TabHeader";
import { brandVehicleData, vehicleSubCategories } from "../data/brandData";
import type { BrandVehicleItem } from "../types/brandType";
import VehicleCard from "./common/VehicleCard";

const AllBrandVehicle = () => {
  const [activeSubCategory, setActiveSubCategory] = useState<number>(0);

  const selectedSubCategory = vehicleSubCategories[
    activeSubCategory
  ] as keyof typeof brandVehicleData;

  const filteredVehicleData: BrandVehicleItem[] =
    brandVehicleData[selectedSubCategory];

  return (
    <section className="bg-white rounded-xl drop-shadow-sm p-[16px_12px] md:p-[20px_16px]">
      <div>
        <div className="flex max-md:flex-col flex-row md:justify-between md:items-center">
          <h2 className="text-xl xl:text-2xl font-semibold leading-[140%] mb-4 w-full">
            All <span className="text-primary">Hyundai Cars</span>
          </h2>

          {/* Tabs */}
          <TabsHeader
            labels={vehicleSubCategories}
            activeIndex={activeSubCategory}
            onTabClick={(index) => setActiveSubCategory(index)}
          />
        </div>

        {/* Vehicle Mapping */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-5 xl:gap-6 mt-5">
          {filteredVehicleData.map((vehicleItem) => (
            <VehicleCard key={vehicleItem.id} vehicleItem={vehicleItem} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AllBrandVehicle;
