"use client";

import React, { useEffect, useState } from "react";

import { SectionWrapper } from "@/components/comman";

import VariantCard from "../../components/ui/cards/VariantCard";
import type { VariantsListItem } from "@/v2/domains/newVehicle/types/variants.types";

type Props = {
  variants: VariantsListItem[];
  fuelTypes: string[];
  modelSlug: string;
  categoryName: string;
};

const VariantList = ({
  variants,
  fuelTypes,
  modelSlug,
  categoryName,
}: Props) => {
  const [activeFuelType, setActiveFuelType] = useState("");

  useEffect(() => {
    if (fuelTypes.length > 0 && !activeFuelType) {
      setActiveFuelType(fuelTypes[0]);
    }
  }, [fuelTypes, activeFuelType]);

  const filteredVariants = variants.filter(
    (v) => v.fuelType === activeFuelType,
  );

  return (
    <SectionWrapper className="border border-gray-200 bg-white rounded-xl shadow-sm p-3 sm:p-5">
      {/* Fuel Tabs */}
      <div className="flex gap-3 border-b border-gray-200 mb-5 overflow-x-auto no-scrollbar">
        {fuelTypes.map((fuel) => (
          <button
            key={fuel}
            onClick={() => setActiveFuelType(fuel)}
            className={`px-4 py-2 text-sm font-semibold border-b-2 whitespace-nowrap ${
              activeFuelType === fuel
                ? "border-primary text-primary"
                : "border-transparent text-gray-600 hover:text-primary"
            }`}
          >
            {fuel}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredVariants.length === 0 ? (
          <p className="text-center text-gray-500">
            No variants found for {activeFuelType}
          </p>
        ) : (
          filteredVariants.map((variant) => (
            <VariantCard
              key={variant.id}
              variant={variant}
              modelSlug={modelSlug}
              categoryName={categoryName}
            />
          ))
        )}
      </div>
    </SectionWrapper>
  );
};

export default VariantList;
