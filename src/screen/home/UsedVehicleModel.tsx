"use client";

import React, { useState, useMemo } from "react";
import { UsedVehicleCard } from "@/components/ui";
import { texts } from "@/shared/ui-texts/texts";
import { APP_ROUTES } from "@/shared/constants";
import { lookupsApi, webVehicleApi } from "@/api-client/used-vehicle";
import { VehicleSection } from "@/components/ui/VehicleSection";

export default function UsedVehicleModel() {
  const [activeTab, setActiveTab] = useState(0);
  const { chooseCategory, models } = texts.home.sections.usedVehicles;

  /* ------------------ Categories API ------------------ */
  const { data: categoriesRes, isLoading: categoriesLoading } =
    lookupsApi.categories({});

  const categories = categoriesRes?.data || [];
  const selectedCategory = categories[activeTab];

  /* ------------------ Vehicles API ------------------ */
  const {
    data: vehicleListRes,
    isLoading: vehicleListLoading,
    isFetching: vehicleListIsFetching,
  } = webVehicleApi.getVehicleFilter({
    "Request.Page": 1,
    "Request.PageSize": 10,
    "Request.CategoryId": selectedCategory?.id,
  });

  const vehicles = vehicleListRes?.data || [];

  /* ------------------ Map API data to card props ------------------ */
  const vehiclesToShow = useMemo(() => {
    return vehicles.map((vehicle: any) => ({
      id: vehicle.id,
      slug: vehicle.slug,
      imageUrl: vehicle.imageUrl,
      makerModel: `${vehicle.brand} ${vehicle.model}`,
      odometerReading: vehicle.distanceKm,
      fuelType: vehicle.fuelType,
      bodyType: vehicle.bodyType || "N/A",
      amount: vehicle.price,
      manufacturingDateFormatted: vehicle.year,
      cityName: "",
      stateName: "",
      location: "",
    }));
  }, [vehicles, selectedCategory]);

  return (
    <VehicleSection
      title={models}
      subtitle={chooseCategory}
      align="left"
      tabs={categories.map((cat: any) => cat.name)}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      tabsLoading={categoriesLoading}
      data={vehiclesToShow}
      isLoading={vehicleListLoading || vehicleListIsFetching}
      renderCard={(vehicle) => <UsedVehicleCard {...vehicle} />}
      emptyText={`No vehicles found in ${selectedCategory?.name || ""}`}
      navigation
      viewMoreHref={
        selectedCategory
          ? `${APP_ROUTES.USED_VEHICLES}?vehicleCategories=${encodeURIComponent(
              selectedCategory.name,
            )}`
          : undefined
      }
    />
  );
}
