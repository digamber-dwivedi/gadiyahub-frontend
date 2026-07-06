"use client";

import React, { useEffect, useMemo, useState } from "react";

import UnderLineTabs from "@/components/ui/tabs/UnderLineTabs";
import BrandFeatureTabs from "./common/BrandFeatureTabs";
import VehicleFeaturesCard from "./VehicleFeaturesCard";
import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";

import { PRICE_FILTER_DATA, priceTabs, vehiclesData2 } from "../data/brandData";

import { PRICE_TAB_MAPPING } from "../types/brandType";

const BrandPrices = () => {
  const [activeBrandTab, setActiveBrandTab] = useState(
    priceTabs?.[0]?.value ?? "",
  );

  const [activeFeatureTab, setActiveFeatureTab] = useState("");

  const currentFeatureTabs =
    PRICE_FILTER_DATA[activeBrandTab as keyof typeof PRICE_FILTER_DATA] ?? [];

  useEffect(() => {
    setActiveFeatureTab(currentFeatureTabs?.[0]?.id ?? "");
  }, [activeBrandTab, currentFeatureTabs]);

  const filteredVehicles = useMemo(() => {
    if (!activeFeatureTab) {
      return vehiclesData2;
    }

    const selectedTab = currentFeatureTabs.find(
      (tab) => tab.id === activeFeatureTab,
    );

    if (!selectedTab) {
      return vehiclesData2;
    }

    const config =
      PRICE_TAB_MAPPING[activeBrandTab as keyof typeof PRICE_TAB_MAPPING];

    if (!config) {
      return vehiclesData2;
    }

    return vehiclesData2.filter((vehicle) => {
      const value = vehicle[config.field as keyof typeof vehicle] as number;

      return value >= selectedTab.min && value < selectedTab.max;
    });
  }, [activeBrandTab, activeFeatureTab, currentFeatureTabs]);

  return (
    <section className="space-y-5 md:space-y-6 px-3 2xl:px-0">
      <h2 className="text-xl xl:text-2xl font-semibold leading-[140%] mb-4">
        Hyundai <span className="text-primary">Price</span>
      </h2>

      <div className="space-y-3">
        <UnderLineTabs
          tabs={priceTabs}
          activeTab={activeBrandTab}
          onChange={setActiveBrandTab}
        />

        <BrandFeatureTabs
          tabs={currentFeatureTabs}
          activeTab={activeFeatureTab}
          onTabChange={setActiveFeatureTab}
        />
      </div>

      <div className="mt-2">
        <CustomEmblaSwiper
          data={filteredVehicles}
          navigation
          renderSlide={(vehicle) => (
            <VehicleFeaturesCard key={vehicle.id} vehicle={vehicle} />
          )}
        />
      </div>
    </section>
  );
};

export default BrandPrices;
