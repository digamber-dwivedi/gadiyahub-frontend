// StickySidebar.tsx
"use client";

import React from "react";
import LoanInfoCard from "./components/LoanInfoCard";
import EMICalculator from "./components/emi_calculator";
import TrendingVehicles from "../model-detailsV2/model-price-page/TrendingVehicles";
import OnRoadPriceByCity from "../model-detailsV2/model-price-page/OnRoadPriceByCity";

interface StickySidebarProps {
  name?: string;
  modelSlug?: string;
  variantSlug?: string;
  hasPrice?: boolean;
  categoryId?: number;
  /** Pass true on pages where On Road Price by City is not needed (e.g. variant detail) */
  hideOnRoadPrice?: boolean;
}

const StickySidebar: React.FC<StickySidebarProps> = ({
  name,
  modelSlug,
  variantSlug,
  hasPrice,
  categoryId,
  hideOnRoadPrice = false,
}) => {
  return (
    <div
      className={`
    sticky top-5 mt-4 h-fit 
    grid sm:gap-4  gap-10 
    ${hasPrice && "   lg:grid-cols-2"}    
    grid-cols-1  xl:grid-cols-1 
  `}
    >
      {hasPrice && (variantSlug || modelSlug) && (
        <EMICalculator
          categoryId={categoryId}
          modelSlug={modelSlug}
          vehicleName={name}
          variantSlug={variantSlug}
        />
      )}
      <LoanInfoCard />
      {!hideOnRoadPrice && <OnRoadPriceByCity />}
    </div>
  );
};

export default StickySidebar;
