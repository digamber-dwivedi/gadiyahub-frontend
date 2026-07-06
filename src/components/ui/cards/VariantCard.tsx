import React from "react";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";
import { VariantCardProps } from "@/types/vehicle";
import { FaAngleDoubleRight } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import AskPriceModal from "@/components/comman/AskPriceModel";


const VariantCard: React.FC<VariantCardProps> = ({
  variant,
  modelSlug,
  categoryName,
}) => {
  return (
    <div className="rounded-xl border border-gray-200 shadow-sm transition-all duration-300 bg-white overflow-hidden group hover:-translate-y-1 hover:border-primary/60">
      <div className="p-2 sm:p-4 flex flex-col gap-2 sm:gap-4">
        <div className="flex items-center justify-between flex-nowrap gap-2">
          <div className="min-w-0 md:w-[50%]">
            <h3 className="text-sm sm:text-base md:text-lg font-semibold sm:font-bold text-gray-900 line-clamp-2 group-hover:text-primary transition-colors">
              {variant.variantName}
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
          <div className="text-start pl-2 sm:pl-3 md:w-[40%]">
            <span className="sm:text-base text-sm md:text-xl font-bold text-gray-900 flex flex-col">
              <span className="text-xs text-gray-600 font-medium hidden md:block">
                Ex-Showroom Price
              </span>
              {Number(variant.price || 0) > 0 ? (
                <>₹{Number(variant.price).toLocaleString("en-IN")}</>
              ) : (
                <>₹ X.Xx.Xxx</>
              )}
            </span>
            {Number(variant.price || 0) > 0 ? (
              <Link
                href={`${APP_ROUTES.ON_ROAD_PRICE(
                  categoryName || "",
                  modelSlug
                )}`}
                className="text-xs sm:text-sm truncate text-primary flex items-center gap-1 hover:text-gray-900 underline font-medium transition-colors"
              >
                Get On Road Price <FiExternalLink />
              </Link>
            ) : (
              <AskPriceModal
                vehicleName={variant?.name || ""}
                trigger={(openModal) => (
                  <button
                    type="button"
                    onClick={openModal}
                    className="text-xs sm:text-sm truncate text-primary flex items-center gap-1 hover:text-gray-900 underline font-medium transition-colors"
                  >
                    Get On Road Price <FiExternalLink />
                  </button>
                )}
              />
            )}
          </div>

          <Link
            href={APP_ROUTES.COMPARE(categoryName || "", [variant.slug])}
            className="btn btn-primary max-[650px]:hidden"
          >
            Compare
          </Link>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 pt-2  border-t border-gray-100">
          <Link
            href={APP_ROUTES.NEW_VEHICLE_VARIANT_DETAILS(
              categoryName || "",
              modelSlug,
              variant.slug
            )}
            className="flex items-center gap-1 text-[13px] sm:text-sm text-primary font-semibold hover:text-blue-700 transition-colors group/link"
          >
            View Details
            <FaAngleDoubleRight className="text-base sm:text-lg group-hover/link:translate-x-0.5 transition-transform" />
          </Link>

          {/* Compare (Mobile) */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href={APP_ROUTES.COMPARE(categoryName || "", [variant.slug])}
              className="btn btn-primary btn-sm min-[650px]:hidden"
            >
              Compare
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VariantCard;
