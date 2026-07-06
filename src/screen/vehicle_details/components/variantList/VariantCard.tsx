import React from "react";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";
import { VariantCardProps } from "./type";
import { FaAngleDoubleRight } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const VariantCard: React.FC<VariantCardProps> = ({
  variant,
  modelId,
  type,
}) => (
  <div className="rounded-xl border border-gray-200 shadow-sm transition-all duration-300 bg-white overflow-hidden group hover:-translate-y-1 hover:border-primary/60">
    <div className="p-2 sm:p-5 flex flex-col gap-2 sm:gap-4">
      {/* Header Section */}
      <div className="flex items-center justify-between flex-nowrap gap-2">
        <div className=" min-w-0">
          <h3 className="text-sm  sm:text-base md:text-lg font-semibold sm:font-bold text-gray-900 line-clamp-1 group-hover:text-primary transition-colors">
            {variant.name}
          </h3>
          {(variant.fuelType && variant.fuelType !== "0") ||
          (variant.transmission && variant.transmission !== "0") ? (
            <p className="text-xs sm:text-sm mt-0.5 sm:mt-1">
              {variant.fuelType && variant.fuelType !== "0"
                ? variant.fuelType
                : ""}
              {variant.fuelType &&
              variant.transmission &&
              variant.transmission !== "0"
                ? " • "
                : ""}
              {variant.transmission && variant.transmission !== "0"
                ? variant.transmission
                : ""}
            </p>
          ) : null}
        </div>
        <div className="text-center pl-2 sm:pl-3">
          <span className="sm:text-base text-sm md:text-xl font-bold text-gray-900 flex flex-col">
            <span className="text-xs text-gray-600 font-medium max-sm:hidden">
              Ex Show Room Price
            </span>{" "}
            ₹{Number(variant.price).toLocaleString()}
          </span>
          <Link
            href={`${APP_ROUTES.GET_ON_ROAD_PRICE(modelId)}?type=${type}`}
            className="text-xs sm:text-sm truncate text-primary flex items-center gap-1 hover:text-gray-900 underline font-medium transition-colors"
          >
            Get On Road Price <FiExternalLink />
          </Link>
        </div>
         <Link
          href={APP_ROUTES.COMPARE([variant.id])}
          className="px-3 sm:px-4 py-1.5 sm:py-2 bg-primary text-white max-[450px]:hidden text-[12px] sm:text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md"
        >
          Compare
        </Link>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 pt-2 sm:pt-3 border-t border-gray-100">
        <Link
          href={`${APP_ROUTES.NEW_VEHICLE_VARIANT_DETAILS(
            variant.id
          )}?type=${type}`}
          className="flex items-center gap-1 text-[13px] sm:text-sm text-primary font-semibold hover:text-blue-700 transition-colors group/link"
        >
          View Details
          <FaAngleDoubleRight className="text-base sm:text-lg group-hover/link:translate-x-0.5 transition-transform" />
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link
            href={`${APP_ROUTES.COMPARISON}?modelId=${modelId}`}
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-primary text-white min-[450px]:hidden text-[12px] sm:text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md"
          >
            Compare
          </Link>
        </div>
      </div>
    </div>
  </div>
);

export default VariantCard;
