"use client";

import React from "react";
import { CustomSwiper, SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import TopSellingVehicleSkeleton from "./skeletons";
import { topSellingProps } from "./type";
import { webModelApi } from "@/api-client/new-vehicle";

import NewVehicleCard from "@/components/ui/cards/NewVehicleCard";

const TopSellingVehicle = ({
  categoryId,
  subCategoryId,
  excludeId,
}: topSellingProps) => {
  const { data: topSelling, isLoading } = webModelApi.filter({
    PageNo: 1,
    PageSize: 10,
    IsTopSelling: true,
    CategoryId: categoryId,
    SubCategoryId: subCategoryId,
  });

  let vehicles = topSelling?.data || [];
  if (excludeId) {
    vehicles = vehicles.filter((car: any) => car.id !== excludeId);
  }

  if (!isLoading && vehicles.length === 0) return null;

  return (
    <SectionWrapper className="relative bg-primary/10">
      <SectionHeading
        subtitle="Choose Top Selling Vehicles"
        title="Top Selling Vehicles"
        align="left"
        titleAs="h2"
        subtitleAs="p"
      />

      <CustomSwiper
        loading={isLoading}
        data={vehicles}
        navigation
        renderSlide={(car: any) => (
          <NewVehicleCard
            slug={car.slug}
            title={car.name}
            image={car.imagePath || "/new-car.png"}
            category={car.categoryName}
            minPrice={car.minPrice ?? 0}
            maxPrice={car.maxPrice ?? 0}
            emi_StartFrom={car.emi_StartFrom}
            milage={car.milage}
            cc={car.cc}
            priceVariant="range"
          />
        )}
      />
      {isLoading && (
        <div className="flex gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <TopSellingVehicleSkeleton key={i} />
          ))}
        </div>
      )}
    </SectionWrapper>
  );
};

export default TopSellingVehicle;
