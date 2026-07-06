"use client";
import React from "react";
import Link from "next/link";
import { FaAngleDown } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";
import { SkeletonPriceBreakdown } from "@/components/ui";
import { APP_ROUTES } from "@/shared/constants";
import { VariantPriceCardProps } from "../type";
import { variantApi } from "@/api-client/new-vehicle";
import { skipToken } from "@reduxjs/toolkit/query";

const Row = ({ label, value }: { label: string; value: React.ReactNode }) => {
  return (
    <p className="flex items-center justify-between text-sm font-medium text-black">
      <span className="text-gray-600">{label}:</span>

      <span className="inline-flex items-center min-w-[120px] justify-end">
        {typeof value === "string" && (
          <span className="flex-shrink-0 font-normal text-[12px]">₹ </span>
        )}
        <span className="whitespace-nowrap font-medium">{value}</span>
      </span>
    </p>
  );
};

const toNumberOrNull = (v: unknown) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : null;
};

const formatNumber = (n: number) =>
  Math.round(n).toLocaleString("en-IN", { maximumFractionDigits: 0 });

const VariantPriceCard: React.FC<VariantPriceCardProps> = ({
  vehicle,
  categoryName,
  openId,
  onToggle,
  stateId,
  modelSlug,
  onOpenModal,
}) => {
  const isOpen = openId === vehicle.id;

  const { data, isLoading, error } = variantApi.onRoadPrice(
    isOpen && vehicle.slug && stateId
      ? {
          slug: vehicle.slug,
          stateId,
        }
      : skipToken
  );

  const breakdown = data?.data;

  const headerNum = toNumberOrNull(vehicle.price ?? vehicle.exShowroom ?? 0);

  return (
    <div className="border border-gray-200 hover:border-primary hover:shadow-lg transition-all rounded-xl sm:p-4 p-2 shadow-sm sm:mb-4 mb-2">
      {/* Header */}
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => onToggle(vehicle.id)}
      >
        <div className="sm:w-[40%] w-[50%] min-w-0">
          <h2 className="sm:text-lg text-sm line-clamp-2 font-semibold">
            {vehicle.variantName}
          </h2>
          <p className="text-xs sm:text-sm text-gray-800 truncate">
            {vehicle.fuelType}, {vehicle.transmission}
          </p>
        </div>

        {/* Price column */}
        {headerNum ? (
          <div className="sm:w-[30%] ms-3 flex flex-col items-center justify-end">
            <div className="text-primary font-semibold text-[15px] whitespace-nowrap block">
              ₹{formatNumber(headerNum)}
            </div>
            <div className="hidden sm:block text-xs text-gray-700">
              Get On Road Price
            </div>
          </div>
        ) : (
          <div className="sm:w-[30%] ms-3" aria-hidden />
        )}

        <Link
          href={APP_ROUTES.EMI_CALCULATOR(categoryName || "", modelSlug)}
          className="btn btn-outline btn-primary rounded-full place-content-center hidden sm:inline-block"
        >
          EMI Calculate
        </Link>

        <FaAngleDown
          className={`text-primary text-sm transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </div>

      {/* Expanded Content */}
      {isOpen && (
        <div className="mt-4">
          {/* ✅ FIX: error is unknown → boolean check */}
          {error ? (
            <div className="bg-red-100 text-red-700 px-4 py-2 rounded-md my-3 border border-red-300">
              Something went wrong!
            </div>
          ) : null}

          {isLoading && <SkeletonPriceBreakdown />}

          {breakdown && (
            <div className="space-y-3 text-gray-700 bg-gray-100 p-2 sm:p-4 rounded-xl">
              {toNumberOrNull(breakdown.exShowroomPrice) && (
                <Row
                  label="Ex-Showroom Price"
                  value={formatNumber(breakdown.exShowroomPrice)}
                />
              )}

              {toNumberOrNull(breakdown.rtoPrice) && (
                <Row label="RTO" value={formatNumber(breakdown.rtoPrice)} />
              )}

              {toNumberOrNull(breakdown.insurancePrice) && (
                <Row
                  label="Insurance"
                  value={formatNumber(breakdown.insurancePrice)}
                />
              )}

              {toNumberOrNull(breakdown.fastTag) && (
                <Row label="Fast Tag" value={formatNumber(breakdown.fastTag)} />
              )}

              {toNumberOrNull(breakdown.tcsPrice) && (
                <Row
                  label="TCS Price"
                  value={formatNumber(breakdown.tcsPrice)}
                />
              )}

              {toNumberOrNull(breakdown.hypothecation) && (
                <Row
                  label="Hypothecation"
                  value={formatNumber(breakdown.hypothecation)}
                />
              )}

              {toNumberOrNull(breakdown.onRoadPrice) && (
                <>
                  <hr className="border-dashed" />
                  <Row
                    label="Total On-Road Price"
                    value={formatNumber(breakdown.onRoadPrice)}
                  />
                </>
              )}

              {breakdown.stateName && (
                <Row
                  label="Location"
                  value={
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <IoLocationSharp /> {breakdown.stateName}
                    </span>
                  }
                />
              )}

              <div className="w-full flex items-center justify-center gap-2">
                <button
                  onClick={onOpenModal}
                  className="btn rounded-full truncate bg-gradient-to-r from-primary to-secondary btn-primary sm:text-lg text-xs w-[49%]"
                >
                  Get Offer from Dealer
                </button>

                <Link
                  href={APP_ROUTES.EMI_CALCULATOR(
                    categoryName || "",
                    modelSlug
                  )}
                  className="btn rounded-full btn-outline sm:hidden sm:text-sm text-xs w-[49%]"
                >
                  EMI Calculate
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default VariantPriceCard;
