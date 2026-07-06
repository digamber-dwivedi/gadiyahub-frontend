"use client";

import { VehicleCardBase } from "@/components/comman";
import { APP_ROUTES } from "@/shared/constants";
import { formatPrice } from "@/shared/utils/FormatPrice";
import React from "react";

interface Props {
  id: number;
  name: string;
  imagePath: string;
  minPrice?: number;
  emi_StartFrom?: number;
}

const ElectricVehicleCard: React.FC<Props> = ({
  id,
  name,
  imagePath,
  minPrice,
  emi_StartFrom,
}) => {
  return (
    <VehicleCardBase
      image={imagePath}
      title={name}
      link={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(id)}?type=${"electric"}`}
      tag={
        emi_StartFrom && emi_StartFrom > 0 ? (
          <span className="badge badge-soft badge-sm !bg-white !text-black rounded-full shadow font-medium">
              Emi Start Rs<span className="underline"> {emi_StartFrom}</span>
          </span>
        ) : null
      }
    >
      <div className="text-primary text-lg font-bold mt-1 min-h-[28px]">
        {minPrice ? `₹ ${formatPrice(minPrice)} /-` : "N/A"}
      </div>
    </VehicleCardBase>
  );
};

export default ElectricVehicleCard;
