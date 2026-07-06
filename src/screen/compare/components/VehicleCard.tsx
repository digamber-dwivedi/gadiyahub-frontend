// components/VehicleCard.tsx
"use client";

import { FaTimes, FaPen } from "react-icons/fa";
import React from "react";
import { CardLazyImage } from "@/components/comman";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";
import { VehicleCardProps } from "../type";
import { formatPrice } from "@/shared/utils/FormatPrice";

import { buildVariantLabel } from "@/screen/vehicle_details/components/emi_calculator/utils";

type Props = VehicleCardProps & {
  onGetOnRoad: () => void;
  isAnyPriceMissing: boolean; // 👈 NEW FLAG FROM PARENT
};

const VehicleCard: React.FC<Props> = ({
  vehicle,
  index,
  showRemoveButton,
  modelVariantsMap,
  onVariantChange,
  onRemove,
  onEdit,
  isVariantLoading = false,
  onGetOnRoad,
  isAnyPriceMissing,
}) => {
  const numericPrice = Number(vehicle.price);
  const hasPrice = !Number.isNaN(numericPrice) && numericPrice > 0;

  const priceText = hasPrice ? `₹${formatPrice(numericPrice)}` : "₹ X.xx Lac";

  return (
    <div className="relative max-w-sm bg-white md:rounded-xl rounded-lg border border-gray-200 shadow-md overflow-hidden transition duration-300">
      {/* IMAGE + TOP ACTIONS */}
      <div className="group relative">
        <div className="w-full overflow-hidden bg-gray-50">
          <CardLazyImage src={vehicle.modelImageUrl} alt={vehicle.name} />
        </div>

        {/* TOP-RIGHT ACTIONS */}
        <div className="absolute top-0.5 right-0.5 flex items-center gap-2">
          <div className="flex items-center gap-2">
            {showRemoveButton && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  onRemove(vehicle.variantId);
                }}
                aria-label="Remove vehicle"
                className="hidden sm:inline-flex items-center justify-center bg-white border border-gray-200 p-1 rounded-full text-gray-600 hover:text-red-500 hover:border-red-300 transition"
              >
                <FaTimes size={12} />
              </button>
            )}

            <button
              onClick={(e) => {
                e.preventDefault();
                onEdit(index);
              }}
              aria-label="Edit vehicle"
              className="sm:hidden inline-flex items-center gap-1 bg-white border border-gray-200 px-1 py-0.5 rounded-xl text-[10px] font-medium text-gray-700 hover:bg-gray-50 transition"
            >
              <FaPen size={8} />
              Change
            </button>
          </div>
        </div>

        <Link
          href={APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
            vehicle.categoryName || "",
            vehicle.slug
          )}
        >
          <h3 className="px-2 md:px-4 pt-2 sm:text-md lg:text-lg font-bold text-gray-900 truncate group-hover:text-gray-700 transition">
            {vehicle.modelName || "New Vehicle Model"}
          </h3>
        </Link>
      </div>

      {/* BODY */}
      <div className="pb-3 px-2 md:px-4 pt-0">
        {/* PRICE + ACTION */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-1">
          <div className="text-primary font-bold text-base sm:text-md lg:text-lg truncate break-words">
            {priceText}
          </div>

          <div className="w-full lg:w-auto">
            {hasPrice && !isAnyPriceMissing && (
              <button
                onClick={onGetOnRoad}
                className="block lg:text-right text-left py-1 rounded-md text-xs font-semibold text-blue-600 hover:text-blue-700 bg-transparent md:bg-transparent md:w-auto w-full cursor-pointer"
              >
                Get on Road price
              </button>
            )}
          </div>
        </div>

        {/* Variant select + Change Compare button */}
        <div className="xl:flex flex-row mt-1 gap-3">
          <div className="w-full xl:w-1/2">
            <select
              className="select select-primary font-bold select-sm xl:select-md text-primary w-full rounded-xl"
              value={vehicle.slug}
              onChange={(e) => onVariantChange(index, e.target.value)}
              disabled={isVariantLoading}
            >
              <option disabled value="">
                Select Variant
              </option>
              {(modelVariantsMap[vehicle.modelId] || []).map((variant: any) => (
                <option key={variant.slug} value={variant.slug}>
                  {buildVariantLabel(variant)}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => onEdit(index)}
            className="w-full xl:w-1/2 btn btn-primary btn-sm xl:btn-md rounded-xl hidden sm:inline-flex xl:mt-0 mt-2"
          >
            Change Compare
          </button>
        </div>

        {/* Loading overlay */}
        {isVariantLoading && (
          <div className="absolute inset-0 bg-white bg-opacity-50 flex items-center justify-center text-xs text-gray-500 pointer-events-none">
            Loading...
          </div>
        )}
      </div>
    </div>
  );
};

export default VehicleCard;
