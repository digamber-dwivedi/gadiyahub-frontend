"use client";

import React from "react";

import { useWebModelFilter } from "@/redux/services/new_vehicle";
import { APP_ROUTES } from "@/shared/constants";


import NewVehicleCard from "@/components/ui/cards/NewVehicleCard";
import { VehicleSection } from "@/components/ui/VehicleSection";
import { isElectricCategory } from "@/shared/utils/checkElectricCategory";

export interface ChooseAllVehiclesProps {
  categoryId?: number;
  categoryName: string;
}

const ChooseAllVehicles: React.FC<ChooseAllVehiclesProps> = ({
  categoryId,
  categoryName,
}) => {
  const { data, isLoading } = useWebModelFilter({
    PageNo: 1,
    PageSize: 11,
    CategoryId: categoryId,
  });

  const vehicles = data?.data || [];

  const viewMoreHref = isElectricCategory(categoryName)
    ? `${APP_ROUTES.NEW_VEHICLES_FILTER}?category=${encodeURIComponent(
        categoryName
      )}`
    : `${APP_ROUTES.ELECTRIC_VEHICLES_FILTER}?category=${encodeURIComponent(
        categoryName
      )}`;

  return (
    <VehicleSection
      /* ---------- BG ---------- */
      bgClassName="bg-primary/10"
      containerClassName="max-sm:mb-0"
      /* ---------- HEADER ---------- */
      title={`${categoryName} Vehicles`}
      subtitle={`Choose All ${categoryName} Vehicles`}
      /* ---------- DATA ---------- */
      data={vehicles}
      isLoading={isLoading}
      /* ---------- VIEW MORE ---------- */
      viewMoreHref={viewMoreHref}
      /* ---------- CARD ---------- */
      renderCard={(car: any) => (
        <NewVehicleCard
          slug={car.slug}
          title={car.name}
          image={car.imagePath}
          category={categoryName}
          minPrice={car.minPrice ?? 0}
          maxPrice={car.maxPrice ?? 0}
          emi_StartFrom={car.emi_StartFrom}
          milage={car.milage}
          cc={car.cc}
          isElectric={isElectricCategory(categoryName)}
          priceVariant="range"
        />
      )}
    />
  );
};

export default ChooseAllVehicles;
