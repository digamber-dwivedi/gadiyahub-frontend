"use client";

import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import { SectionWrapper } from "@/components/comman";
import StickySidebar from "../StickySidebar";

import { SpecificationItem } from "@/types";

import VehicleImageGallery from "../components/vehicleImageGallery";
import ModelDetailsCard from "../components/modelDetailCard";
import SpecificationTabs from "../components/specificationTabs";
import VehicleImage from "../components/vehicleImage";
import VariantList from "../components/variantList";
import ColorImages from "../components/colorImages";
import SpecialFeature from "../components/specialFeature";
import LongDescription from "../components/LongDescription";
import HeaderTabs from "../components/HeaderTabs";
import ViewportLoader from "../components/ViewportLoader";
import {
  getColorOptions,
  groupSpecifications,
  mapToSpecialFeatures,
} from "@/shared/utils/VehicleDetail";
import RecommendedVehicles from "@/screen/home/RecommendedVehicles";

// 🔵 Heavy components dynamic
const SimilarVehicleComparison = dynamic(
  () => import("../components/SimilarVehicleComparison"),
  { ssr: false },
);

type Props = {
  category: string;
  slug: string;
  modelDetail: any;
  variantListByModel: any;
  modelFeature: any;
  similerVehicleData: any;
  vehicleSpecifications: any;
};

const ModelDetails = ({
  category,
  slug,
  modelDetail,
  variantListByModel,
  modelFeature,
  similerVehicleData,
  vehicleSpecifications,
}: Props) => {
  const variants = variantListByModel?.data || [];
  const rawSpecs: SpecificationItem[] = vehicleSpecifications?.data || [];

  const categoryId = modelDetail?.data?.categoryId || 0;
  const shouldRenderCategoryBased = categoryId > 0;

  const colors = getColorOptions(modelDetail?.data);
  const exteriorImages = modelDetail?.data?.exteriorImages ?? [];
  const interiorImages = modelDetail?.data?.interiorImages ?? [];
  return (
    <div className="mb-8 mx-auto">
      <HeaderTabs />

      {/* 🟢 ABOVE FOLD */}
      <SectionWrapper className="md:!p-5 pt-0 mt-0 !px-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 sm:gap-4 gap-2">
          <VehicleImageGallery
            slug={slug}
            data={modelDetail?.data}
            show360View={modelDetail?.data?.isThreeSixty}
            categoryName={category}
            isLoading={false}
          />
          <ModelDetailsCard data={modelDetail?.data} />
        </div>
      </SectionWrapper>

      <div className="grid grid-cols-1 lg:grid-cols-[69%_29%] gap-4 px-1">
        <div>
          {/*  Streamed Sections */}
          <Suspense fallback={<div className="h-32" />}>
            <SpecialFeature
              name={modelDetail?.data?.name || ""}
              variantSpecialFeatures={mapToSpecialFeatures(
                modelFeature?.data || [],
              )}
            />
          </Suspense>

          <Suspense fallback={<div className="h-40" />}>
            <SpecificationTabs />
          </Suspense>

          <Suspense fallback={<div className="h-40" />}>
            <VehicleImage
              exteriorImages={exteriorImages}
              interiorImages={interiorImages}
              name={modelDetail?.data?.name || ""}
            />
          </Suspense>

          <Suspense fallback={<div className="h-40" />}>
            <VariantList
              vehicleName={modelDetail?.data?.name || ""}
              variants={variants}
              modelSlug={slug}
              categoryName={category}
            />
          </Suspense>

          <Suspense fallback={<div className="h-40" />}>
            <LongDescription
              name={modelDetail?.data?.name || ""}
              isLoading={false}
              description={modelDetail?.data?.longDescriptionHtml || ""}
              slug={slug}
            />
          </Suspense>

          <Suspense fallback={<div className="h-40" />}>
            <ColorImages
              vehicleName={modelDetail?.data?.name || ""}
              colors={colors}
            />
          </Suspense>
        </div>

        {/* Sidebar */}
        <StickySidebar
          hasPrice={
            !!(
              modelDetail?.data?.minimumPrice && modelDetail?.data?.maximumPrice
            )
          }
          categoryId={categoryId}
          name={modelDetail?.data?.name || ""}
          modelSlug={slug}
        />
      </div>

      {/* 🔵 Viewport Lazy Sections */}
      {shouldRenderCategoryBased && (
        <ViewportLoader height={400}>
          <RecommendedVehicles
            excludeId={modelDetail?.data?.modelId || 0}
            categoryId={categoryId}
            subCategoryId={modelDetail?.data?.subCategoryId}
          />
        </ViewportLoader>
      )}

      <ViewportLoader height={400}>
        <SimilarVehicleComparison slug={slug} />
      </ViewportLoader>
    </div>
  );
};

export default ModelDetails;
