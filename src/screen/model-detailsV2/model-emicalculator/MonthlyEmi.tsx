"use client";

import React, { useEffect, useMemo, useState } from "react";

import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";
import BrandFeatureTabs from "@/screen/branddetailspage/components/common/BrandFeatureTabs";

import EmiCardVehicle from "./EmiCardVehicle";
import { EMI_FILTER_DATA, emiVehicles } from "./data/VarientsEmiData";

const VehicleByPrice = () => {
  const currentFeatureTabs = EMI_FILTER_DATA.emi || [];

  const [activeFeatureTab, setActiveFeatureTab] = useState("");

  useEffect(() => {
    if (currentFeatureTabs.length) {
      setActiveFeatureTab(currentFeatureTabs[0].id);
    }
  }, [currentFeatureTabs]);

  const filteredVehicles = useMemo(() => {
    if (!activeFeatureTab) return emiVehicles;

    const selectedTab = currentFeatureTabs.find(
      (tab) => tab.id === activeFeatureTab,
    );

    if (!selectedTab) return emiVehicles;

    return emiVehicles.filter((vehicle) => {
      return vehicle.emi >= selectedTab.min && vehicle.emi < selectedTab.max;
    });
  }, [activeFeatureTab, currentFeatureTabs]);

  return (
    <section className="space-y-5 md:space-y-6 ">
      <h2 className="text-xl xl:text-2xl font-semibold leading-[140%] mb-4">
        <span className="text-primary">Monthly EMI-Based</span> Vehicle
        Selection
      </h2>

      <BrandFeatureTabs
        tabs={currentFeatureTabs}
        activeTab={activeFeatureTab}
        onTabChange={setActiveFeatureTab}
      />

      <div className="mt-2">
        <CustomEmblaSwiper
          data={filteredVehicles}
          navigation
          renderSlide={(vehicle) => (
            <EmiCardVehicle key={vehicle.id} vehicle={vehicle} />
          )}
        />
      </div>
    </section>
  );
};

export default VehicleByPrice;
