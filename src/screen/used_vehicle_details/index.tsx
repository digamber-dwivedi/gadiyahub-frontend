"use client";
import React from "react";
import { useParams } from "next/navigation";

import SectionWrapper from "@/components/comman/SectionWrapper";
import RecommendedVehicles from "./RecommendedVehicles";
import ImageGallery from "./components/ImageGallery";
import VehicleInfo from "./components/VehicleInfo";
import VehicleOverview from "./components/VehicleOverview";
import LoanSidebar from "./components/LoanSidebar";
import VehicleByCategory from "./components/VehicleByCategory";
import { webVehicleApi } from "@/api-client/used-vehicle";
import { skipToken } from "@reduxjs/toolkit/query";
import { getMaskedVehicleDetails } from "@/shared/utils/vehicleDetailsHelper";

const UsedVehicleDetails = () => {
  const params = useParams();

  const slug =
    typeof params.slug === "string"
      ? params.slug
      : Array.isArray(params.slug)
        ? params.slug[0]
        : undefined;

  // ✅ Only slug based API
  const { data } = webVehicleApi.getVehicleDetail(slug ? { slug } : skipToken);

  const vehicle = data?.data;
  const vehicleDetails = getMaskedVehicleDetails(vehicle);

  return (
    <div className="mb-8">
      <SectionWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ImageGallery
            images={vehicle?.images}
            id={vehicle?.vehicleId || ""}
            videoUrl={vehicle?.videoUrl || ""}
          />
          <VehicleInfo vehicle={vehicle} />
        </div>
      </SectionWrapper>

      <div className="grid lg:grid-cols-[70%_28%] gap-4 md:my-8 my-4">
        <VehicleOverview
          details={vehicleDetails}
          title={`${vehicle?.brand} ${vehicle?.model}`}
        />
        <LoanSidebar />
      </div>

      {/* Similar vehicles */}
      {/* {vehicle && (
        <SimilarVehicle
          currentVehicleId={vehicle?.vehicleId}
          categoryId={vehicle?.categoryId}
          amount={vehicle?.currentPrice}
          fuelType={vehicle?.fuelType}
        />
      )} */}

      {/* Recommended */}
      <RecommendedVehicles />

      {/* Same category */}
      <VehicleByCategory
        currentVehicleId={vehicle?.vehicleId}
        categoryName={vehicle?.categoryId}
        brandname={vehicle?.brand}
      />
    </div>
  );
};

export default UsedVehicleDetails;
