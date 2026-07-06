"use client";

import React from "react";
import {
  FaGasPump,
  FaCalendarAlt,
  FaCogs,
  FaRoad,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { APP_ROUTES } from "@/shared/constants";
import { UsedVehicleCardBase } from "@/components/comman";
import { formatPrice } from "@/shared/utils/FormatPrice";

export interface VehicleCardProps {
  imageUrl: string;
  makerModel: string;
  odometerReading: number;
  fuelType: string;
  bodyType: string;
  amount: number;
  location: string;
  manufacturingDateFormatted?: number;
  cityName?: string;
  districtName?: string;
  stateName?: string;
  id: string;
  slug: string;
}

const UsedVehicleCard: React.FC<VehicleCardProps> = ({
  id,
  imageUrl,
  makerModel,
  odometerReading,
  fuelType,
  bodyType,
  amount,
  manufacturingDateFormatted = 2022,
  cityName,
  districtName,
  stateName,
  slug,
}) => {
  return (
    <UsedVehicleCardBase
      image={imageUrl}
      title={makerModel}
      link={`${APP_ROUTES.USED_VEHICLE_DETAIL(slug)}`}
    >
      {/* Vehicle Info */}
      <div className="grid grid-cols-2 md:gap-2 justify-between items-center text-sm text-gray-600 mt-1 mb-2">
        <div className="flex items-center gap-2">
          <FaGasPump className="text-[#20569C]" />
          <span>{fuelType}</span>
        </div>
        <div className="flex items-center gap-2">
          <FaCalendarAlt className="text-[#20569C]" />
          <span>{manufacturingDateFormatted || "2000"}</span>
        </div>
        <div className="flex items-center gap-2">
          <FaCogs className="text-[#20569C]" />
          <span className="truncate max-w-[100px] block">{bodyType}</span>
        </div>
        <div className="flex items-center gap-2">
          <FaRoad className="text-[#20569C]" />
          <span>{odometerReading.toLocaleString("en-IN")} Kms</span>
        </div>
      </div>

      {/* Price + Location Footer */}
      <div className="flex items-center  border-t border-gray-200 pt-2 mt-2 px-1">
        <div className="sm:text-xl text-lg font-extrabold text-[#20569C] w-50">
          ₹{formatPrice(amount)}
        </div>

        {cityName && stateName && (
          <div className="flex items-center text-gray-600 text-sm max-w-[100px] sm:max-w-[150px] overflow-hidden">
            <FaMapMarkerAlt className="mr-1 flex-shrink-0" />
            <span className="truncate whitespace-nowrap overflow-hidden text-ellipsis">
              {`${stateName},${cityName}`}
            </span>
          </div>
        )}
      </div>
    </UsedVehicleCardBase>
  );
};

export default UsedVehicleCard;
