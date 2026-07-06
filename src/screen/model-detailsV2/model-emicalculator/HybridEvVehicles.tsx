"use client";

import React, { useMemo, useState } from "react";

import UnderLineTabs from "@/components/ui/tabs/UnderLineTabs";
import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";

import VehicleFeaturesCard from "@/screen/branddetailspage/components/VehicleFeaturesCard";
import { vehiclesData } from "./data/VarientsEmiData";

const priceTabs = [
  {
    label: "Hybrid",
    value: "hybrid",
  },
  {
    label: "Electric",
    value: "electric",
  },
];

const HybridEvVehicles = () => {
  const [activeBrandTab, setActiveBrandTab] = useState(priceTabs[0].value);

  const filteredVehicles = useMemo(() => {
    return vehiclesData.filter(
      (vehicle) =>
        vehicle.fuelType?.toLowerCase() === activeBrandTab.toLowerCase(),
    );
  }, [activeBrandTab]);

  return (
    <section className="space-y-5 md:space-y-6 ">
      <h2 className="text-xl xl:text-2xl font-semibold leading-[140%] mb-4">
        Explore <span className="text-primary">Hybrid & Electric Vehicles</span>
      </h2>

      <div className="space-y-3">
        <UnderLineTabs
          tabs={priceTabs}
          activeTab={activeBrandTab}
          onChange={setActiveBrandTab}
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

export default HybridEvVehicles;
