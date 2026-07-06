"use client";
import React from "react";
import { CardLazyImage } from "@/components/comman";
import { APP_ROUTES } from "@/shared/constants";
import Link from "next/link";
import { formatPrice } from "@/shared/utils/FormatPrice";

export interface VehicleInfo {
  id: number;
  image: string;
  name: string;
  minPrice: number;
  maxPrice: number;
  variantId: number;
  variantSlug: string;
  categoryName: string;
  emi_StartFrom?: number;
}

export interface VehicleCompareCardProps {
  left: VehicleInfo;
  right: VehicleInfo;
}

const VehicleCompareCard: React.FC<VehicleCompareCardProps> = ({
  left,
  right,
}) => {
  const compareHref = `${APP_ROUTES.COMPARE(left.categoryName, [
    left.variantSlug,
    right.variantSlug,
  ])}`;
  const compareLabel = `Compare ${left.name} and ${right.name}`;
  const hasRightPrice =
    typeof right?.minPrice === "number" &&
    typeof right?.maxPrice === "number" &&
    right.minPrice > 0 &&
    right.maxPrice > 0;
  const hasLeftPrice =
    typeof left?.minPrice === "number" &&
    typeof left?.maxPrice === "number" &&
    left.minPrice > 0 &&
    left.maxPrice > 0;

  return (
    <div className="bg-white rounded-xl border-2 border-gray-200 sm:my-3 my-2 hover:shadow-md transition duration-300 overflow-hidden group">
      <div className="flex relative">
        {/* VS label */}
        <div className="absolute left-1/2 top-[26%] transform -translate-x-1/2 text-center z-10">
          <div className="bg-[#20569C] text-white rounded-full px-2 py-2 text-xs font-bold shadow-md">
            VS
          </div>
        </div>

        {/* Left vehicle */}
        <div className="w-1/2 border-r border-gray-100">
          <div className="relative h-27 sm:h-36  w-full bg-gray-50">
            <CardLazyImage
              src={left.image}
              alt={left.name}
              responsiveSizes={
                "(max-width: 640px) 100px, (max-width: 1024px) 150px, 150px"
              }
            />
            {left.emi_StartFrom && left.emi_StartFrom > 0 ? (
              <span className="badge badge-soft badge-sm !bg-white !text-black rounded-full shadow font-medium absolute top-1 left-1">
                Emi<span className="underline">₹ {left.emi_StartFrom}</span>
              </span>
            ) : null}
          </div>
          <div className="p-2">
            <h3 className="text-base font-semibold text-gray-800 truncate mb-1">
              {left.name}
            </h3>
            <div className="flex flex-col text-md">
              <span className="text-sm sm:text-md font-bold text-primary block truncate">
                {hasLeftPrice
                  ? `₹${formatPrice(left.minPrice)} - ₹${formatPrice(
                      left.maxPrice
                    )}`
                  : "₹X.xx Lac"}
              </span>
            </div>
          </div>
        </div>

        {/* Right vehicle */}
        <div className="w-1/2">
          <div className="relative h-27 sm:h-36  w-full bg-gray-50">
            <CardLazyImage
              src={right.image}
              alt={right.name}
              responsiveSizes={
                "(max-width: 640px) 100px, (max-width: 1024px) 180px, 200px"
              }
            />
            {right.emi_StartFrom && right.emi_StartFrom > 0 ? (
              <span className="badge badge-soft !bg-white !text-black badge-sm rounded-full shadow font-medium absolute top-1 left-1">
                Emi<span className="underline">₹ {right.emi_StartFrom}</span>
              </span>
            ) : null}
          </div>
          <div className="p-2">
            <h3 className="text-base font-semibold text-gray-800 truncate mb-1">
              {right.name}
            </h3>
            <span className="text-sm sm:text-md font-bold text-primary block truncate">
              {hasRightPrice
                ? `₹${formatPrice(right.minPrice)} - ₹${formatPrice(
                    right.maxPrice
                  )}`
                : "₹X.xx Lac"}
            </span>
          </div>
        </div>
      </div>

      {/* View Details — use Link styled as a button to avoid nested interactive elements */}
      <div className="px-2 pb-4">
        <Link
          href={compareHref}
          aria-label={compareLabel}
          className="
      group relative flex items-center justify-between 
      w-full min-h-[40px] px-3 py-1 
      rounded-full border border-primary 
      text-primary font-semibold text-sm sm:text-base
      transition-all duration-300 ease-in-out 
      hover:bg-primary hover:text-white 
      focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary
    "
        >
          {/* Left vehicle name */}
          <span
            className="
        flex-1 truncate text-left 
        hover:text-white transition-colors duration-300
        text-sm 
      "
          >
            {left.name}
          </span>

          {/* VS badge */}
          <span
            className="
        mx-3 sm:mx-4 px-2 sm:px-3 py-0.5 sm:py-1 
        bg-primary/10 text-primary font-bold 
        rounded-full text-xs  
        group-hover:bg-white group-hover:text-primary transition-all duration-300
      "
          >
            VS
          </span>
          <span
            className="
        flex-1 truncate text-right 
        hover:text-white transition-colors duration-300
        text-sm 
      "
          >
            {right.name}
          </span>
        </Link>
      </div>
    </div>
  );
};

export default VehicleCompareCard;
