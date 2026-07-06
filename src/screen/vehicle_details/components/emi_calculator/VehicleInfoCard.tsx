import React from "react";
import { VariantOption } from "./types";
import { buildVariantLabel } from "./utils";

interface VehicleInfoCardProps {
  vehicleName?: string;
  rawVehiclePrice: number;
  isAnyPriceLoading: boolean;
  priceError?: any;
  variantSlug?: string | null;
  variants: VariantOption[];
  selectedVariantSlug: string | null;
  onVariantChange: (slug: string) => void;
}

const VehicleInfoCard: React.FC<VehicleInfoCardProps> = ({
  vehicleName,
  rawVehiclePrice,
  isAnyPriceLoading,
  priceError,
  variantSlug,
  variants,
  selectedVariantSlug,
  onVariantChange,
}) => {
  return (
    <div className="mb-3 p-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
      <div className="flex-1 min-w-[180px]">
        <div className="flex justify-between items-center mb-2">
          {/* Vehicle Name */}
          <div className="text-base sm:text-lg font-bold text-gray-800 line-clamp-2">
            {vehicleName || "Choose your model"}
          </div>

          {/* On-Road Price Display */}
          <div className="flex flex-col items-end">
            <div className="flex items-baseline">
              <span className="text-sm sm:text-base font-bold text-primary">
                {rawVehiclePrice > 0
                  ? "₹" + Math.round(rawVehiclePrice).toLocaleString("en-IN")
                  : isAnyPriceLoading
                  ? "..."
                  : "—"}
                <sub className="text-[10px] text-end text-gray-500 block">
                  On-Road Price
                </sub>
              </span>
            </div>
          </div>
        </div>

        {/* Variant area - only when varaintId prop nahi diya */}
        {!variantSlug && (
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              Change Variant
            </label>

            {isAnyPriceLoading ? (
              <div className="text-sm text-gray-500">Loading variants...</div>
            ) : variants.length > 0 ? (
              <select
                value={selectedVariantSlug ?? ""}
                onChange={(e) => onVariantChange(e.target.value)}
                className="w-full rounded-md border border-gray-300 p-2 text-xs sm:text-sm font-medium text-gray-700 hover:border-primary focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              >
                {variants.map((v) => (
                  <option key={v.slug} value={v.slug}>
                    {buildVariantLabel(v)}
                  </option>
                ))}
              </select>
            ) : (
              <div className="text-sm text-gray-500">No variants available</div>
            )}
          </div>
        )}
      </div>

      {priceError && (
        <div className="mt-2 text-xs text-red-500">Failed to load price.</div>
      )}
    </div>
  );
};

export default VehicleInfoCard;
