"use client";

import React from "react";
import { APP_ROUTES } from "@/shared/constants";
import { useSubcategoryByCategory } from "@/redux/services/new_vehicle";
import { webModelApi } from "@/api-client/new-vehicle";
import NewVehicleCard from "@/components/ui/cards/NewVehicleCard";
import { VehicleSection } from "@/components/ui/VehicleSection";
import { isElectricCategory } from "@/shared/utils/checkElectricCategory";
import { texts } from "@/shared/ui-texts/texts";
import { useSelector } from "react-redux";

interface ExploreSubcategoryProps {
  categoryId: number | null;
  categoryName: string;
  subcategoryName: string;
}

const ExploreSubcategory = ({
  categoryId,
  categoryName,
  subcategoryName,
}: ExploreSubcategoryProps) => {
  const { chooseVehicles } = texts.home.sections.exploration;

  const  state = useSelector((state: any) => state.location.state);
  const actualStateId = state.id > 0 ? state.id : 10;

  /* ---------- SUBCATEGORY ---------- */
  const { data: subcategoryData } = useSubcategoryByCategory({
    id: categoryId ?? 0,
  });

  const subcategories = subcategoryData?.data || [];
  const activeSubcategory = subcategories.find(
    (item) => item.name.trim().toLowerCase() === subcategoryName.toLowerCase()
  );

  const activeSubcategoryId = activeSubcategory?.id;

  /* ---------- VEHICLES ---------- */
  const { data, isLoading } = webModelApi.filter({
    PageNo: 1,
    PageSize: 10,
    CategoryId: categoryId ?? undefined,
    SubCategoryId: activeSubcategoryId ?? undefined,
    StateId: actualStateId,
  });

  const vehicles = data?.data || [];

  if (!isLoading && vehicles.length === 0) return null;

  const viewMoreHref = !isElectricCategory(categoryName)
    ? `${APP_ROUTES.NEW_VEHICLES_FILTER}?category=${encodeURIComponent(
        categoryName
      )}&subcategory=${encodeURIComponent(subcategoryName)}`
    : `${APP_ROUTES.ELECTRIC_VEHICLE}?category=${encodeURIComponent(
        categoryName
      )}&subcategory=${encodeURIComponent(subcategoryName)}`;

  return (
    <VehicleSection
      /* ---------- BG ---------- */
      bgClassName="bg-white"
      /* ---------- HEADER ---------- */
      title={`Explore ${subcategoryName}`}
      subtitle={chooseVehicles}
      /* ---------- DATA ---------- */
      data={vehicles}
      isLoading={isLoading}
      /* ---------- VIEW MORE ---------- */
      viewMoreHref={viewMoreHref}
      /* ---------- CARD ---------- */
      renderCard={(item: any) => (
        <NewVehicleCard
          slug={item.slug}
          title={item.name}
          image={item.imagePath || "/new-car.png"}
          category={categoryName}
          minPrice={item.minPrice ?? 0}
          maxPrice={item.maxPrice ?? 0}
          emi_StartFrom={item.emi_StartFrom}
          priceVariant="range"
          priceLabel="Ex-showroom Price"
        />
      )}
    />
  );
};

export default ExploreSubcategory;
