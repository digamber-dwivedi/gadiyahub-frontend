"use client";

import React, { useState } from "react";
import Link from "next/link";
import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";
import NewVehicleCard from "@/components/ui/cards/NewVehicleCard";
import type { PricingTab } from "@/v2/domains/newVehicle/types/price.types";

interface Props {
  /**
   * Pricing tabs from the SSR response.
   * When provided, the first tab's vehicles are rendered server-side.
   * Remaining tabs are visible but show an empty/coming-soon state.
   * When absent (legacy usage), the component renders nothing gracefully.
   */
  pricingTabs?: PricingTab[];
  /** Category slug — used to build vehicle links (defaults to "cars") */
  categorySlug?: string;
}

const VehicleByPrice: React.FC<Props> = ({
  pricingTabs = [],
  categorySlug = "cars",
}) => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  if (!pricingTabs.length) return null;

  const activeTab = pricingTabs[activeTabIndex];
  // Only the first tab has SSR-loaded vehicles; others have empty arrays
  const vehicles = activeTab?.vehicles ?? [];

  return (
    <section className="space-y-5 md:space-y-6 px-3 2xl:px-0">
      <h2 className="text-xl xl:text-2xl font-semibold leading-[140%]">
        Cars by <span className="text-primary">Price Range</span>
      </h2>

      {/* Tab buttons */}
      <div className="flex flex-wrap gap-2">
        {pricingTabs.map((tab, idx) => (
          <button
            key={idx}
            onClick={() => setActiveTabIndex(idx)}
            className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
              activeTabIndex === idx
                ? "bg-primary text-white border-primary"
                : "bg-white text-gray-700 border-gray-300 hover:border-primary hover:text-primary"
            }`}
          >
            {tab.label}
            {tab.vehicleCount > 0 && (
              <span className="ml-1.5 text-xs opacity-75">
                ({tab.vehicleCount})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Vehicle slider — first tab: SSR data; others: placeholder */}
      {vehicles.length > 0 ? (
        <CustomEmblaSwiper
          data={vehicles}
          navigation
          renderSlide={(vehicle) => (
            <NewVehicleCard
              key={vehicle.id}
              slug={vehicle.slug}
              title={vehicle.name}
              image={vehicle.imagePath}
              category={categorySlug}
              priceVariant="range"
              priceLabel="Starting Price"
              minPrice={vehicle.minPrice}
              maxPrice={vehicle.maxPrice}
              emi_StartFrom={vehicle.emiStart}
              showAction
              ctaText="View Details"
            />
          )}
        />
      ) : (
        <div className="flex items-center justify-center py-10 text-gray-400 text-sm border border-dashed border-gray-300 rounded-lg">
          Vehicle data for this price range coming soon
        </div>
      )}

      {/* View all link */}
      {activeTab && (
        <div className="flex justify-end">
          <Link
            href={`/${categorySlug}?maxPrice=${activeTab.maxPrice}`}
            className="text-sm font-semibold text-primary hover:underline"
          >
            View all {activeTab.vehicleCount} cars under {activeTab.label.replace("Under ", "")} →
          </Link>
        </div>
      )}
    </section>
  );
};

export default VehicleByPrice;
