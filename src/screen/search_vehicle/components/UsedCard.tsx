"use client";

import { CardLazyImage } from "@/components/comman";
import { APP_ROUTES } from "@/shared/constants";
import Link from "next/link";
import React from "react";
import {
  FaGasPump,
  FaRoad,
  FaCalendarAlt,
  FaCogs,
  FaMapMarkerAlt,
  FaComments,
  FaChevronRight,
} from "react-icons/fa";
import { UsedCardProps } from "../type";

const UsedCard: React.FC<UsedCardProps> = ({ vehicle }) => {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow hover:shadow-lg border border-gray-200 transition-all duration-300 w-full">
      <Link href={APP_ROUTES.USED_VEHICLE_DETAIL(vehicle.id)}>
        <div className="group">
          <div className="w-full overflow-hidden bg-gray-50">
            <CardLazyImage
              src={vehicle.imageUrl || "/new-car.png"}
              alt={vehicle.makerModel || "Vehicle Image"}
            />
          </div>
        </div>
      </Link>
      <div className="px-4 py-2 space-y-2">
        <h3 className="sm:text-lg text-md md:font-semibold font-bold mb-1 md:mb-2 text-gray-900 truncate">
          {vehicle.makerModel || "Vehicle Model"}
        </h3>
        <div className="flex sm:justify-between items-center gap-3">
          <div className="flex items-center gap-2 bg-blue-50 text-blue-700 text-sm font-medium px-3 py-1 rounded-full shadow-xs">
            <FaCalendarAlt />
            {vehicle.manufacturingDateFormatted || "Year"}
          </div>
          <div className="flex items-center gap-2 bg-green-50 text-green-700 text-sm font-medium px-3 py-1 rounded-full shadow-xs">
            <FaRoad />
            {`${vehicle.odometerReading} kms` || "0 Kms"}
          </div>
        </div>
        <div className="flex sm:justify-between text-sm text-gray-700 mt-1 gap-3">
          <div className="flex items-center gap-2 w-[32%]">
            <FaGasPump className="text-gray-500" />
            <span className="truncate">{vehicle.fuelType || "Fuel"}</span>
          </div>
          <div className="flex items-center gap-2 w-[32%]">
            <FaCogs className="text-gray-500" />
            <span className="truncate">{vehicle.bodyType || ""}</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-lg truncate font-extrabold w-[50%] text-[#20569C]">
            ₹ {`${((vehicle.amount ?? 0) / 100000).toFixed(2)} L` || "0-0 L"}
          </div>

          {vehicle.cityName && vehicle.districtName && vehicle.stateName && (
            <div className="flex items-center text-gray-500 text-sm w-[50%]">
              <FaMapMarkerAlt className="mr-1" />
              <span className="truncate">
                {`${vehicle.cityName}, ${vehicle.districtName}, ${vehicle.stateName}`}
              </span>
            </div>
          )}
        </div>
        <div className="border-t border-gray-200">
          <button className="w-full mt-2 btn btn-primary flex justify-center items-center gap-2">
            <FaComments />
            Contact Seller
            <FaChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
export default UsedCard;
