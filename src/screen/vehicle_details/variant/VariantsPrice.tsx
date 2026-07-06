"use client";
import React from "react";
import { PiCalculatorLight } from "react-icons/pi";

interface PriceBreakdownProps {
  variantName?: string;
  fuelType?: string;
  emi?: string;
  exShowroomFormatted?: string;
  rtoFormatted?: string;
  insuranceFormatted?: string;
  tcsFormatted?: string;
  fastTagFormatted?: string;
  totalFormatted?: string;
}

const priceRows = [
  { label: "Ex-Showroom", key: "exShowroomFormatted" as const },
  { label: "RTO", key: "rtoFormatted" as const },
  { label: "Insurance", key: "insuranceFormatted" as const },
  { label: "TCS", key: "tcsFormatted" as const },
  { label: "FASTag", key: "fastTagFormatted" as const },
];

const VariantsPrice: React.FC<PriceBreakdownProps> = ({
  variantName = "",
  fuelType = "",
  emi = "",
  exShowroomFormatted = "",
  rtoFormatted = "",
  insuranceFormatted = "",
  tcsFormatted = "",
  fastTagFormatted = "",
  totalFormatted = "",
}) => {
  const values: Record<string, string> = {
    exShowroomFormatted,
    rtoFormatted,
    insuranceFormatted,
    tcsFormatted,
    fastTagFormatted,
  };

  return (
    <div className="w-full mt-4">
      <div className="rounded-lg sm:rounded-xl py-2 px-[10px] sm:p-3 md:px-4 md:py-3 bg-white drop-shadow-lg">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h4 className="text-base sm:font-medium leading-[150%]">
            {variantName} {fuelType ? `(${fuelType})` : ""}
          </h4>

          <div className="text-right">
            <h3 className="text-primary text-base md:text-lg font-semibold">
              {totalFormatted}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600">On-road price</p>
          </div>
        </div>

        {/* Price rows */}
        <div className="mt-4 space-y-3 sm:font-semibold text-black text-sm sm:text-base">
          {priceRows.map((row) => {
            const val = values[row.key];
            if (!val || val === "N/A" || val === "") return null;
            return (
              <div
                key={row.key}
                className="flex justify-between items-center gap-4"
              >
                <p className="text-[#6C6354] text-sm sm:text-base whitespace-nowrap">
                  {row.label}
                </p>
                <h5 className="whitespace-nowrap">{val}</h5>
              </div>
            );
          })}

          {/* EMI row */}
          {emi && (
            <div className="border-t border-[#E1E8ED] pt-3 flex justify-between items-center">
              <p className="font-normal text-[#6C6354]">
                Get EMI{" "}
                <span className="text-black font-semibold">: {emi}/Mo</span>
              </p>

              <button className="bg-[#E8EEF5] px-1 sm:px-3 py-1.5 rounded sm:rounded-md text-xs font-normal cursor-pointer inline-flex items-center gap-1">
                Calculate EMI
                <PiCalculatorLight className="text-base sm:text-lg md:text-xl" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VariantsPrice;
