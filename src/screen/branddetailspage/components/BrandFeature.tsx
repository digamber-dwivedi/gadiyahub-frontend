"use client";

import React, { useEffect, useMemo, useState } from "react";

import UnderLineTabs from "@/components/ui/tabs/UnderLineTabs";
import BrandFeatureTabs from "./common/BrandFeatureTabs";
import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";
import NewVehicleCard from "@/components/ui/cards/NewVehicleCard";
import type { SpecsFeatureTab } from "@/v2/domains/newVehicle/types/specs.types";

// Legacy hardcoded data (used as fallback when featureTabs is not provided)
import {
  brandFeatureTabs,
  BRAND_FEATURE_DATA,
  vehiclesData,
} from "../data/brandData";
import VehicleFeaturesCard from "./VehicleFeaturesCard";

interface Props {
  /**
   * SSR feature-tab data from the specifications API.
   * When provided:
   *   - First main tab + first sub-tab are pre-rendered on the server.
   *   - Other tabs switch client-side (show empty state when vehicles=[]).
   * When absent: falls back to the existing hardcoded brandData.
   */
  featureTabs?: SpecsFeatureTab[];
  /** Category slug for building vehicle links in NewVehicleCard (defaults to "cars") */
  categorySlug?: string;
}

const BrandFeature: React.FC<Props> = ({
  featureTabs,
  categorySlug = "cars",
}) => {
  const useApiData = Array.isArray(featureTabs) && featureTabs.length > 0;

  /* ── API-data mode ──────────────────────────────────────────────── */

  const [activeMainTabId, setActiveMainTabId] = useState<string>(
    useApiData ? (featureTabs![0]?.id ?? "0") : (brandFeatureTabs?.[0]?.value ?? ""),
  );

  const [activeSubTabId, setActiveSubTabId] = useState<string>(
    useApiData ? (featureTabs![0]?.subTabs[0]?.id ?? "0") : "",
  );

  // Derive current main tab from API data
  const currentMainTab = useMemo(() => {
    if (!useApiData) return null;
    return featureTabs!.find((t) => t.id === activeMainTabId) ?? featureTabs![0];
  }, [useApiData, featureTabs, activeMainTabId]);

  // Reset sub-tab when main tab changes (API mode)
  useEffect(() => {
    if (useApiData && currentMainTab) {
      setActiveSubTabId(currentMainTab.subTabs[0]?.id ?? "0");
    }
  }, [useApiData, currentMainTab]);

  // Derive current sub-tab vehicles (API mode)
  const apiVehicles = useMemo(() => {
    if (!useApiData || !currentMainTab) return [];
    const sub = currentMainTab.subTabs.find((s) => s.id === activeSubTabId)
      ?? currentMainTab.subTabs[0];
    return sub?.vehicles ?? [];
  }, [useApiData, currentMainTab, activeSubTabId]);

  /* ── Legacy/hardcoded mode ──────────────────────────────────────── */

  const currentFeatureTabs = useApiData
    ? []
    : (BRAND_FEATURE_DATA[activeMainTabId as keyof typeof BRAND_FEATURE_DATA] ?? []);

  useEffect(() => {
    if (!useApiData) {
      setActiveSubTabId(currentFeatureTabs?.[0]?.id ?? "");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeMainTabId, useApiData]);

  const legacyVehicles = useMemo(() => {
    if (useApiData) return [];
    if (!activeSubTabId || activeSubTabId === "all") return vehiclesData;
    const selectedTab = currentFeatureTabs.find((t) => t.id === activeSubTabId);
    if (!selectedTab) return vehiclesData;
    return vehiclesData.filter((vehicle: any) => {
      switch (activeMainTabId) {
        case "transmission":
          return vehicle.transmission?.toLowerCase() === activeSubTabId.toLowerCase();
        case "fuelType":
          return vehicle.fuelType?.toLowerCase() === activeSubTabId.toLowerCase();
        case "engineCapacity":
          return vehicle.engineCapacity === activeSubTabId;
        case "roof":
          return vehicle.roof?.toLowerCase() === activeSubTabId.toLowerCase();
        case "safety":
          return vehicle.safety?.includes(activeSubTabId);
        case "seatingCapacity":
          return vehicle.seatingCapacity === activeSubTabId;
        default:
          return true;
      }
    });
  }, [useApiData, activeMainTabId, activeSubTabId, currentFeatureTabs]);

  /* ── Render ─────────────────────────────────────────────────────── */

  return (
    <section className="space-y-5 md:space-y-6 px-3 2xl:px-0">
      <h2 className="text-xl xl:text-2xl font-semibold leading-[140%] mb-4">
        Performance, Safety & Comfort{" "}
        <span className="text-primary">Features</span>
      </h2>

      <div className="space-y-3">
        {/* Main tabs */}
        {useApiData ? (
          <UnderLineTabs
            tabs={featureTabs!.map((t) => ({ label: t.label, value: t.id }))}
            activeTab={activeMainTabId}
            onChange={(val) => setActiveMainTabId(val)}
          />
        ) : (
          <UnderLineTabs
            tabs={brandFeatureTabs}
            activeTab={activeMainTabId}
            onChange={(val) => setActiveMainTabId(val)}
          />
        )}

        {/* Sub-tabs */}
        {useApiData ? (
          currentMainTab && currentMainTab.subTabs.length > 0 ? (
            <BrandFeatureTabs
              tabs={currentMainTab.subTabs.map((st) => ({ id: st.id, label: st.label }))}
              activeTab={activeSubTabId}
              onTabChange={(id) => setActiveSubTabId(id)}
            />
          ) : null
        ) : (
          currentFeatureTabs.length > 0 && (
            <BrandFeatureTabs
              tabs={currentFeatureTabs}
              activeTab={activeSubTabId}
              onTabChange={(id) => setActiveSubTabId(id)}
            />
          )
        )}
      </div>

      {/* Vehicle cards */}
      {useApiData ? (
        apiVehicles.length > 0 ? (
          <CustomEmblaSwiper
            data={apiVehicles}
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
            Vehicle data for this filter coming soon
          </div>
        )
      ) : (
        <CustomEmblaSwiper
          data={legacyVehicles}
          navigation
          renderSlide={(vehicle: any) => (
            <VehicleFeaturesCard key={vehicle.id} vehicle={vehicle} />
          )}
        />
      )}
    </section>
  );
};

export default BrandFeature;
