"use client";

import React, { useState } from "react";
import { useWebModelFilter } from "@/redux/services/new_vehicle";
import { texts } from "@/shared/ui-texts/texts";
import { WebModelFilterParams } from "@/types";

import NewVehicleCard from "@/components/ui/cards/NewVehicleCard";
import { VehicleSection } from "@/components/ui/VehicleSection";
import { useSelector } from "react-redux";

interface FeaturedVehicleProps {
  initialVehicles?: any[];
}

const FeaturedVehicle: React.FC<FeaturedVehicleProps> = ({
  initialVehicles = [],
}) => {
  const tabLabels = ["Latest", "Popular"];
  const [activeTab, setActiveTab] = useState(0);

  const state = useSelector((state: any) => state.location.state);
  const actualStateId = state.id > 0 ? state.id : 10;

  const { exploreNew, featuredVehicle } = texts.home.sections.exploration;

  const tabKeyMap: (keyof Pick<
    WebModelFilterParams,
    "IsLatest" | "IsPopular"
  >)[] = ["IsLatest", "IsPopular"];

  const activeFilterKey = tabKeyMap[activeTab];

  const filterParams: WebModelFilterParams = {
    PageNo: 1,
    PageSize: 5,
    StateId: actualStateId,
    [activeFilterKey]: true,
  };

  const { data, isLoading } = useWebModelFilter(filterParams, {
    skip: activeTab === 0, // 🔥 first tab API skip
  });

  const vehicles = activeTab === 0 ? initialVehicles : data?.data || [];

  return (
    <VehicleSection
      title={featuredVehicle}
      subtitle={exploreNew}
      tabs={tabLabels}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      data={vehicles}
      isLoading={activeTab === 0 ? false : isLoading}
      renderCard={(item: any) => (
        <NewVehicleCard
          slug={item.slug}
          title={item.name}
          image={item.imagePath || ""}
          category={item.categoryName}
          minPrice={item.minPrice ?? 0}
          emi_StartFrom={item.emi_StartFrom}
          priceLabel="Starting Price"
        />
      )}
    />
  );
};

export default FeaturedVehicle;
