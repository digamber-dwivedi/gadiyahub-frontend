"use client";

import React, { useState } from "react";
import { webModelApi } from "@/api-client/new-vehicle";
import { texts } from "@/shared/ui-texts/texts";
import { APP_ROUTES } from "@/shared/constants";
import NewVehicleCard from "@/components/ui/cards/NewVehicleCard";
import { VehicleSection } from "@/components/ui/VehicleSection";
import { skipToken } from "@reduxjs/toolkit/query";
import { useSelector } from "react-redux";

const ExploreFourVehicle = ({
  categoryName = "Cars",
  initialVehicles = [],
  initialSubcategories = [],
}) => {
  const [activeTab, setActiveTab] = useState(0);

  const { chooseVehicles } = texts.home.sections.exploration;

  const  state = useSelector((state: any) => state.location.state);
  const actualStateId = state.id > 0 ? state.id : 10;

  /* ---------- SUBCATEGORIES ---------- */

  const subcategories =
    initialSubcategories?.map((item: any) => ({
      id: item.id,
      name: item.name.trim(),
    })) || [];

  const activeSubcategoryId = subcategories?.[activeTab]?.id;
  const activeSubcategoryName = subcategories?.[activeTab]?.name || "";

  /* ---------- VEHICLES API ---------- */

  const { data, isLoading } = webModelApi.filter(
    activeTab !== 0
      ? {
          PageNo: 1,
          PageSize: 5,
          SubCategoryId: activeSubcategoryId,
          StateId: actualStateId,
        }
      : skipToken,
  );

  /* ---------- DATA SOURCE ---------- */

  const vehicles = activeTab === 0 ? initialVehicles : data?.data || [];

  return (
    <VehicleSection
      bgClassName="bg-gray-100"
      containerClassName="relative"
      title="Explore Popular Cars"
      subtitle={chooseVehicles}
      tabs={subcategories.map((item) => item.name)}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      // tabsLoading={subcategoryLoading}
      data={vehicles}
      isLoading={activeTab === 0 ? false : isLoading}
      emptyText="No vehicles found."
      viewMoreHref={`${
        APP_ROUTES.NEW_VEHICLES_FILTER
      }?category=${encodeURIComponent(
        categoryName,
      )}&subcategory=${encodeURIComponent(activeSubcategoryName)}&type=new`}
      renderCard={(vehicle: any) => (
        <NewVehicleCard
          slug={vehicle.slug}
          title={vehicle.name}
          category={vehicle.categoryName}
          image={vehicle.imagePath || "/new-car.png"}
          minPrice={vehicle.minPrice ?? 0}
          maxPrice={vehicle.maxPrice ?? 0}
          emi_StartFrom={vehicle.emi_StartFrom}
          priceLabel="Price Range"
          priceVariant="range"
        />
      )}
    />
  );
};

export default ExploreFourVehicle;
