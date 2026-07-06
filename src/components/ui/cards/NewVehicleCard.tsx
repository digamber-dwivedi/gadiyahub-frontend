"use client";

import React from "react";
import Link from "next/link";
import { CardLazyImage } from "@/components/comman";
import { BsSpeedometer2 } from "react-icons/bs";
import { PiEngine } from "react-icons/pi";
import { FaArrowRight } from "react-icons/fa6";

import { APP_ROUTES } from "@/shared/constants";
import { formatPrice } from "@/shared/utils/FormatPrice";

type PriceVariant = "single" | "range";

interface NewVehicleCardProps {
  slug: string;
  title: string;
  image: string;
  category: string;

  minPrice?: number;
  maxPrice?: number;

  emi_StartFrom?: number;

  milage?: string;
  cc?: string;

  isElectric?: boolean;

  priceVariant?: PriceVariant;
  priceLabel?: string;

  showAction?: boolean;
  ctaText?: string;
}

const NewVehicleCard: React.FC<NewVehicleCardProps> = ({
  slug,
  title,
  image,
  category,

  minPrice,
  maxPrice,
  emi_StartFrom,

  milage,
  cc,
  isElectric = false,

  priceVariant = "single",
  priceLabel,

  showAction = false,
  ctaText = "View Details",
}) => {
  const href = APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(category, slug);

  const priceText =
    minPrice && priceVariant === "range" && maxPrice
      ? `₹${formatPrice(minPrice)} - ₹${formatPrice(maxPrice)}`
      : minPrice
        ? `₹${formatPrice(minPrice)} /-`
        : "₹X.xx Lac /-";

  return (
    <Link
      href={href}
      className="block bg-white rounded-2xl border-2 border-gray-200
                 hover:shadow-md transition duration-300 overflow-hidden group
                 md:my-3 my-2 w-[320px] max-lg:w-[300px] max-sm:w-[280px] h-auto"
    >
      {/* IMAGE */}
      <div className="relative w-full overflow-hidden bg-gray-50">
        <CardLazyImage
          src={image}
          alt={title}
          isCardImage
          className="object-cover"
        />

        {emi_StartFrom != null && emi_StartFrom != 0 && (
          <span
            className="absolute top-2 left-2 z-10 badge badge-soft badge-sm
                   !bg-white !text-black rounded-full shadow font-medium"
          >
            EMI Start Rs <span className="underline">{emi_StartFrom}</span>
          </span>
        )}
      </div>

      {/* CONTENT */}
      <div className="px-3 md:px-4 py-2">
        {/* TITLE */}
        <h3
          className="lg:text-lg text-md font-semibold text-gray-900 truncate
                       transition-colors duration-300 group-hover:text-primary"
        >
          {title || "N/A"}
        </h3>

        {/* PRICE LABEL */}
        {priceLabel && (
          <div className="text-xs font-medium text-gray-600 uppercase tracking-wide">
            {priceLabel}
          </div>
        )}

        {/* PRICE */}
        <div className="text-primary font-extrabold sm:text-xl text-lg min-h-[28px]">
          {priceText}
        </div>

        {/* SPECS */}
        {!isElectric && (milage || cc) && (
          <div className="flex justify-between text-[14px] text-gray-600 mt-1">
            {milage && (
              <div className="flex items-center gap-1">
                <BsSpeedometer2 size={16} />
                <span>{milage}</span>
              </div>
            )}
            {cc && (
              <div className="flex items-center gap-1">
                <PiEngine size={16} />
                <span>{cc}</span>
              </div>
            )}
          </div>
        )}

        {/* CTA (optional, but still whole card clickable) */}
        {showAction && (
          <button className="w-full btn btn-outline btn-primary btn-sm md:btn-md flex items-center justify-center gap-1 mt-2">
            {ctaText} <FaArrowRight />
          </button>
        )}
      </div>
    </Link>
  );
};

export default NewVehicleCard;
