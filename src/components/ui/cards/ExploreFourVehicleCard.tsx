"use client";

import { VehicleCardBase } from "@/components/comman";
import { APP_ROUTES } from "@/shared/constants";
import React from "react";
import { ExploreVehicleCardProps } from "@/types/vehicle";
import { formatPrice } from "@/shared/utils/FormatPrice";
const ExploreFourVehicleCard: React.FC<ExploreVehicleCardProps> = ({
  vehicle,
}) => {
  return (
    <VehicleCardBase
      image={vehicle.imagePath || ""}
      title={vehicle.name}
      link={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(vehicle.categoryName, vehicle.slug)}?type=${"new"}`}
      tag={
        vehicle?.emi_StartFrom && vehicle?.emi_StartFrom > 0 ? (
          <span className="badge badge-soft !bg-white !text-black badge-sm rounded-full shadow font-bold z-20 cursor-grab flex items-center gap-1">
            EMI Start Rs
            <span className="underline">{vehicle.emi_StartFrom}</span>

          </span>
        ) : null
      }
    >
      <div className="text-xs font-medium text-gray-600 uppercase tracking-wide">
        Price Range
      </div>
      <div className="text-primary font-extrabold sm:text-xl text-lg min-h-[28px]" >
        {vehicle.minPrice || vehicle.maxPrice
          ? `₹${formatPrice(vehicle.minPrice)}${` - ₹${formatPrice(vehicle.maxPrice)}`}`
          : "N/A"}
      </div>
    </VehicleCardBase>
  );
};

export default ExploreFourVehicleCard;
