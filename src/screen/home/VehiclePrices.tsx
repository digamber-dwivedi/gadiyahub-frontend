"use client";

import React, { useState } from "react";
import { texts } from "@/shared/ui-texts/texts";
import { isElectricCategory } from "@/shared/utils/checkElectricCategory";
import { APP_ROUTES } from "@/shared/constants";
import { useWebModelFilter } from "@/redux/services/new_vehicle";
import NewVehicleCard from "@/components/ui/cards/NewVehicleCard";
import { VehicleSection } from "@/components/ui/VehicleSection";
import { skipToken } from "@reduxjs/toolkit/query";
import { useSelector } from "react-redux";

/* ---------- PRICE RANGES ---------- */
const PRICE_RANGES_BY_CATEGORY = {
  Cars: [
    { label: "Under ₹5 Lakh", min: 0, max: 5 },
    { label: "₹5–10 Lakh", min: 5, max: 10 },
    { label: "₹10–20 Lakh", min: 10, max: 20 },
    { label: "₹20–30 Lakh", min: 20, max: 30 },
    { label: "₹30–50 Lakh", min: 30, max: 50 },
    { label: "₹50–80 Lakh", min: 50, max: 80 },
    { label: "₹80 Lakh–1 crore", min: 80, max: 100 },
    { label: "Above ₹1 crore", min: 100, max: 100000 },
  ],
  "Two wheeler": [
    { label: "Under ₹1 Lakh", min: 0, max: 1 },
    { label: "₹1–2 Lakh", min: 1, max: 2 },
    { label: "₹2–5 Lakh", min: 2, max: 5 },
    { label: "₹5–10 Lakh", min: 5, max: 10 },
    { label: "₹10–15 Lakh", min: 10, max: 15 },
    { label: "₹15–20 Lakh", min: 15, max: 20 },
    { label: "₹20–30 Lakh", min: 20, max: 30 },
    { label: "Above ₹30 Lakh", min: 30, max: 100000 },
  ],
} as const;

const getCanonicalCategoryKey = (rawName: string) =>
  rawName.toLowerCase().includes("two") ? "Two wheeler" : "Cars";

interface VehiclePricesProps {
  categoryId?: number;
  categoryName?: string;
  initialVehicles?: any[];
}

const VehiclePrices: React.FC<VehiclePricesProps> = ({
  categoryId = 3,
  categoryName = "Cars",
  initialVehicles = [],
}) => {
  const [activeTab, setActiveTab] = useState(0);

  const  state = useSelector((state: any) => state.location.state);
    const actualStateId = state.id > 0 ? state.id : 10;

  const canonicalCategoryKey = getCanonicalCategoryKey(categoryName);
  const priceRanges = PRICE_RANGES_BY_CATEGORY[canonicalCategoryKey];
  const selectedRange = priceRanges[activeTab];

  const { carByPrice, bikeByPrice, choosePrice } =
    texts.home.sections.utilities;

  /* ---------- API ---------- */

  const { data, isLoading } = useWebModelFilter(
    activeTab !== 0
      ? {
          PageNo: 1,
          PageSize: 5,
          CategoryId: categoryId,
          StateId: actualStateId,
          MinPrice: selectedRange.min * 100000,
          MaxPrice: selectedRange.max * 100000,
        }
      : skipToken,
  );

  /* ---------- DATA SOURCE ---------- */

  const vehicles = activeTab === 0 ? initialVehicles : data?.data || [];

  /* ---------- VIEW MORE ---------- */

  const minPrice = selectedRange.min * 100000;
  const maxPrice = selectedRange.max * 100000;

  const viewMoreHref = !isElectricCategory(categoryName)
    ? `${APP_ROUTES.NEW_VEHICLES_FILTER}?category=${encodeURIComponent(
        canonicalCategoryKey,
      )}&minPrice=${minPrice}&maxPrice=${maxPrice}&type=new`
    : `${APP_ROUTES.ELECTRIC_VEHICLES_FILTER}?category=${encodeURIComponent(
        canonicalCategoryKey,
      )}&minPrice=${minPrice}&maxPrice=${maxPrice}&type=electric`;

  return (
    <VehicleSection
      bgClassName="bg-gray-50"
      title={canonicalCategoryKey === "Two wheeler" ? bikeByPrice : carByPrice}
      subtitle={choosePrice}
      tabs={priceRanges.map((r) => r.label)}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      data={vehicles}
      isLoading={activeTab === 0 ? false : isLoading}
      emptyText="No vehicles found in this price range."
      viewMoreHref={viewMoreHref}
      renderCard={(item: any) => (
        <NewVehicleCard
          slug={item.slug}
          title={item.name}
          image={item.imagePath || ""}
          category={item.categoryName}
          minPrice={item.minPrice ?? 0}
          maxPrice={item.maxPrice ?? 0}
          emi_StartFrom={item.emi_StartFrom}
          priceVariant="range"
          priceLabel="Price Range"
        />
      )}
    />
  );
};

export default VehiclePrices;
