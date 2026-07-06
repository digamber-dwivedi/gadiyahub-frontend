"use client";

import React from "react";
import { webModelApi } from "@/api-client/new-vehicle";
import NewVehicleCard from "@/components/ui/cards/NewVehicleCard";
import { VehicleSection } from "@/components/ui/VehicleSection";

import { PopularVehicleProps } from "../type";
import { useSelector } from "react-redux";

const PopularVehicle: React.FC<PopularVehicleProps> = ({ categoryId }) => {
  const  state = useSelector((state: any) => state.location.state);
  const actualStateId = state.id > 0 ? state.id : 10;

  const { data, isLoading } = webModelApi.filter({
    PageNo: 1,
    PageSize: 10,
    IsPopular: true,
    CategoryId: categoryId,
    StateId: actualStateId,
  });

  const vehicles = data?.data || [];

  if (!isLoading && vehicles.length === 0) return null;

  return (
    <VehicleSection
      /* ---------- BG ---------- */
      bgClassName="bg-gray-100"
      /* ---------- HEADER ---------- */
      title="Explore Popular Vehicles"
      subtitle="Top Picks Just for You"
      /* ---------- DATA ---------- */
      data={vehicles}
      isLoading={isLoading}
      /* ---------- CARD ---------- */
      renderCard={(item: any) => (
        <NewVehicleCard
          slug={item.slug}
          title={item.name}
          image={item.imagePath || "/new-car.png"}
          category={item.categoryName}
          minPrice={item.minPrice ?? 0}
          maxPrice={item.maxPrice ?? 0}
          emi_StartFrom={item.emi_StartFrom}
          priceLabel="Starting Price"
        />
      )}
    />
  );
};

export default PopularVehicle;
