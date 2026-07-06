"use client";

import React from "react";
import { VehicleCardBase } from "@/components/comman";
import { APP_ROUTES } from "@/shared/constants";

import { ExploreVehicleCardProps } from "@/types/vehicle";
import { formatPrice } from "@/shared/utils/FormatPrice";

const FeaturedVehicleCard: React.FC<ExploreVehicleCardProps> = ({
  vehicle,
}) => {
  return (
    <VehicleCardBase
      image={vehicle.imagePath || ""}
      title={vehicle.name}
      link={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(vehicle.categoryName, vehicle.slug)}?type=${"new"}`}
      tag={
        vehicle?.emi_StartFrom && vehicle?.emi_StartFrom > 0 ? (
          <span className="badge badge-soft badge-sm !bg-white !text-black rounded-full shadow font-medium">
          
              Emi Start Rs<span className="underline"> {vehicle.emi_StartFrom}</span>
          </span>
        ) : null
      }
    >
      <p className="text-primary font-extrabold sm:text-xl text-lg">
        {vehicle.minPrice ? `₹ ${formatPrice(vehicle.minPrice)} /-` : "N/A"}
        {/* <span className="text-xs text-gray-500 ml-1">(Starting Price)</span> */}
      </p>
    </VehicleCardBase>
  );
};

export default FeaturedVehicleCard;
