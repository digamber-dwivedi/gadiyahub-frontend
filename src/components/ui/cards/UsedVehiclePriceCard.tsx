"use client";

import React from "react";
import { UsedVehicleCardBase } from "@/components/comman";
import { APP_ROUTES } from "@/shared/constants";
import { usedVehiclePriceCardProps } from "@/types/vehicle";
import { formatPrice } from "@/shared/utils/FormatPrice";

const UsedVehiclePriceCard: React.FC<usedVehiclePriceCardProps> = ({
  vehicle,
}) => {
  return (
    <UsedVehicleCardBase
      image={vehicle.imageUrl || ""}
      title={vehicle.makerModel}
      link={`${APP_ROUTES.USED_VEHICLE_DETAIL(vehicle.id || "")}`}
    >
      <div className="text-gray-500 text-sm font-medium">Ex-showroom Price</div>
      <div className="text-primary font-extrabold sm:text-xl text-lg">
        {vehicle.amount ? `₹${formatPrice(vehicle.amount)}` : "N/A"}
      </div>
    </UsedVehicleCardBase>
  );
};

export default UsedVehiclePriceCard;
