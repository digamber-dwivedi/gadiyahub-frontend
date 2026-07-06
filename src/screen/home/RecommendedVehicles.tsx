"use client";

import React, { useState } from "react";
import { texts } from "@/shared/ui-texts/texts";
import { CategoryCompProps } from "@/types";
import { useWebModels } from "@/redux/services/new_vehicle";
import NewVehicleCard from "@/components/ui/cards/NewVehicleCard";
import { VehicleSection } from "@/components/ui/VehicleSection";
import { skipToken } from "@reduxjs/toolkit/query";

interface RecommendedVehiclesProps extends CategoryCompProps {
  initialVehicles?: any[];
}

export default function RecommendedVehicles({
  categories,
  categoryId,
  tabLoading,
  subCategoryId,
  excludeId,
  initialVehicles = [],
}: RecommendedVehiclesProps) {
  const [activeTab, setActiveTab] = useState(0);

  const { chooseCategory, recommended } = texts.home.sections.exploration;

  const categoryLabels = Array.isArray(categories)
    ? categories.map((cat) => cat.name)
    : [];

  const categoryIds = Array.isArray(categories)
    ? categories.map((cat) => cat.id)
    : [];

  const selectedCategoryId = categoryIds[activeTab] || categoryIds[0];

  const { data, isLoading } = useWebModels(
    activeTab !== 0
      ? {
          PageNo: 1,
          PageSize: 5,
          CategoryId: selectedCategoryId ?? categoryId,
          IsRecomanded: true,
          subCategoryId,
        }
      : skipToken,
  );

  let vehicles = activeTab === 0 ? initialVehicles : data?.data || [];

  if (excludeId) {
    vehicles = vehicles.filter((car: any) => car.id !== excludeId);
  }

  if (vehicles.length === 0 && !categories) return null;

  return (
    <VehicleSection
      bgClassName="bg-gray-100"
      title={recommended}
      subtitle={chooseCategory}
      tabs={categoryLabels}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      tabsLoading={tabLoading}
      data={vehicles}
      isLoading={activeTab === 0 ? false : isLoading}
      navigation
      emptyText="No recommended vehicles found."
      renderCard={(vehicle: any) => (
        <NewVehicleCard
          slug={vehicle.slug}
          title={vehicle.name}
          image={vehicle.imagePath || ""}
          category={vehicle.categoryName}
          priceVariant="range"
          priceLabel="Ex-showroom Price"
          minPrice={vehicle.minPrice || 0}
          maxPrice={vehicle.maxPrice || 0}
          emi_StartFrom={vehicle.emi_StartFrom}
          showAction
          ctaText="View Details"
        />
      )}
    />
  );
}
