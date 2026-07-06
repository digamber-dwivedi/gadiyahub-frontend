"use client";

import React from "react";
import { FaArrowRight } from "react-icons/fa6";
import { VehicleCardBase } from "@/components/comman";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";
import { RecommendedVehicleCardProps } from "@/types/vehicle";
import { formatPrice } from "@/shared/utils/FormatPrice";

const RecommendedVehicleCard: React.FC<RecommendedVehicleCardProps> = ({
  vehicle,
}) => {
  const {
    imagePath = "/fallback.png",
    name = "Unknown",
    minPrice = 0,
    maxPrice = 0,
    slug,
    categoryName,
    emi_StartFrom = 0,
  } = vehicle;

  return (
    <VehicleCardBase
      image={imagePath}
      title={name}
      tag={
        emi_StartFrom && Number(emi_StartFrom) > 0 ? (
          <span className="badge badge-soft badge-sm !bg-white !text-black rounded-full shadow font-medium">
              Emi Start Rs<span className="underline"> {Number(emi_StartFrom)}</span>
          </span>
        ) : null
      }
      // link={APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(categoryName || "", slug)}
      imgLink={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(categoryName || "", slug)}?type=${"new"}`}
    >
      <div className="inline-block text-primary font-bold sm:text-xl text-sm">
        {minPrice || maxPrice
          ? `₹${formatPrice(minPrice)}${` - ₹${formatPrice(maxPrice)}`}`
          : "N/A"}
      </div>

      <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
        Ex-Showroom Price
      </div>

      <Link
        className="w-full btn btn-outline btn-primary btn-sm md:btn-md mb-2 flex items-center justify-center gap-1"
        href={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(categoryName || "", slug)}?type=${"new"}`}
      >
        View Details <FaArrowRight />
      </Link>
    </VehicleCardBase>
  );
};

export default RecommendedVehicleCard;
