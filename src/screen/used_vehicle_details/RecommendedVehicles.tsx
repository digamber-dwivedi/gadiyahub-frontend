"use client";
import React from "react";
import { CustomSwiper, SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import {
  RecommendedCardSkeleton,
} from "@/components/ui";
import { useRecommendedUsedVehicle } from "@/redux/services/used_vehicle/query";
import RecommendedUsedVehicleCard from "@/components/ui/cards/RecommendedUsedVehicleCard";

export default function RecommendedVehicles() {
  const { data, isLoading } = useRecommendedUsedVehicle({
    PageNo: 1,
    PageSize: 10,
  });

  return (
    <SectionWrapper className="bg-gray-100 relative">
      <SectionHeading
        subtitle={"Choose Your Vehicle"}
        title="Recommended Used Vehicles"
        align="left"
      />

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 mt-4">
          {[...Array(3)].map((_, idx) => (
            <RecommendedCardSkeleton key={idx} />
          ))}
        </div>
      ) : data?.data && data.data.length > 0 ? (
        <CustomSwiper
          data={data.data}
          renderSlide={(vehicle: any) => (
            <RecommendedUsedVehicleCard key={vehicle.id} vehicle={vehicle} />
          )}
        />
      ) : (
        <div className="text-center text-gray-600 mt-6 text-lg">
          No recommended vehicles found in this category.
        </div>
      )}
    </SectionWrapper>
  );
}
