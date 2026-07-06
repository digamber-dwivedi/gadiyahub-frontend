"use client";

import React from "react";
import { VehicleCardBase } from "@/components/comman";
import { APP_ROUTES } from "@/shared/constants";
import { VehiclePriceCardProps } from "@/types/vehicle";
import { formatPrice } from "@/shared/utils/FormatPrice";

const VehiclePriceCard: React.FC<VehiclePriceCardProps> = ({ vehicle }) => {
  return (
    <VehicleCardBase
      image={vehicle.imagePath || ""}
      title={vehicle.name}
      link={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(vehicle.categoryName || "", vehicle.slug)}?type=${"new"}`}
      tag={
        vehicle?.emi_StartFrom && vehicle?.emi_StartFrom > 0 ? (
          <span className="badge badge-soft !bg-white !text-black badge-sm rounded-full shadow font-medium">
            Emi Start Rs<span className="underline"> {vehicle.emi_StartFrom}</span>
          </span>
        ) : null
      }
    >
      <div className="text-gray-500 text-sm font-medium">Ex-showroom Price</div>
      <div className="text-primary font-extrabold sm:text-xl text-lg">
        {vehicle.minPrice || vehicle.maxPrice
          ? `₹${formatPrice(vehicle.minPrice)}${` - ₹${formatPrice(vehicle.maxPrice)}`}`
          : "N/A"}
      </div>
    </VehicleCardBase>
  );
};

export default VehiclePriceCard;
