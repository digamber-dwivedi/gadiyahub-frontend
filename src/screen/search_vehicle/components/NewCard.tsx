"use client";

import { FaGasPump } from "react-icons/fa6";
import { TbManualGearboxFilled } from "react-icons/tb";
import { CardLazyImage } from "@/components/comman";
import Link from "next/link";
import React from "react";
import { APP_ROUTES } from "@/shared/constants";
import { NewCardProps } from "../type";

const NewCard: React.FC<NewCardProps> = ({ vehicle }) => {
  const { categoryName, slug } = vehicle;
  const type = "new";

  return (
    <div className="relative max-w-sm bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden transition duration-300">
      {/* Only image + heading wrapped in Link */}
      <Link href={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(categoryName, slug)}?type=${type}`}>
        <div className="group">
          <div className="w-full overflow-hidden bg-gray-50">
            <CardLazyImage
              src={vehicle.imagePath || "/new-car.png"}
              alt={vehicle.name || "New Vehicle"}
            />
          </div>
          <h3 className="px-3 md:px-4 pt-2 text-md sm:text-lg font-bold text-gray-900 truncate group-hover:text-gray-700 transition">
            {vehicle.name || "New Vehicle Model"}
          </h3>
        </div>
      </Link>

      <div className="py-2 px-3 md:px-4 pt-1">
        {/* Price and Road Price */}
        <div className="flex justify-between items-center">
          <div className="text-primary font-bold text-sm sm:text-lg truncate">
            ₹{" "}
            {`${((vehicle.minPrice ?? 0) / 100000).toFixed(2)} L - ${((vehicle.maxPrice ?? 0) / 100000).toFixed(2)} L`}
          </div>
          <a
            href={`${APP_ROUTES.ON_ROAD_PRICE(categoryName, slug)}?type=${type}`}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 relative group truncate"
          >
            Get on Road price
            <span className="absolute -bottom-0 left-1/2 w-0 h-[2px] bg-blue-700 transition-all group-hover:w-3/6"></span>
            <span className="absolute -bottom-0 right-1/2 w-0 h-[2px] bg-blue-700 transition-all group-hover:w-3/6"></span>
          </a>
        </div>
        {/* Mileage and CC */}
        <div className="flex justify-between text-sm text-gray-600 pt-2">
          <div className="flex items-center gap-2">
            <FaGasPump size={17} />
            <span>
              {vehicle.milage ? `${vehicle.milage} km/l` : "0 km/l"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <TbManualGearboxFilled size={17} />
            <span>{vehicle.cc ? `${vehicle.cc} CC` : "0 CC"}</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-between gap-2 pt-2">
          <Link
            href={`${APP_ROUTES.COMPARISON}?modelId=${slug}`}
            className="w-1/2 btn btn-outline btn-sm rounded-xl border-primary text-primary hover:bg-primary hover:text-white"
          >
            Add to compare
          </Link>
          <Link
            href={`${APP_ROUTES.NEW_VEHICLE_MODEL_VARIANTS(categoryName, slug)}?type=${type}`}
            className="w-1/2 btn btn-primary btn-sm rounded-xl"
          >
            {vehicle.totalVariants} Variant
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewCard;
