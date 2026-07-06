"use client";
import { useMemo, Suspense } from "react";
import { useParams } from "next/navigation";
import { useSelector } from "react-redux";
import { SectionWrapper } from "@/components/comman";
import StickySidebar from "../StickySidebar";
import VehicleImageGallery from "../components/vehicleImageGallery";
import ModelDetailsCard from "../components/modelDetailCard";
import VehicleImage from "../components/vehicleImage";
import VariantList from "../components/variantList";
import ColorImages from "../components/colorImages";
import RecommendedVehicles from "@/screen/home/RecommendedVehicles";
import SpecialFeatures from "@/screen/model-detailsV2/model-main-page/SpecialFeatures";
import ModelSpecification from "@/screen/model-detailsV2/model-main-page/ModelSpecification";
import ExpertsInsights from "@/screen/model-detailsV2/model-main-page/ExpertsInsights";
import { DEFAULT_MODEL_STATE_ID } from "@/screen/model-detailsV2/data/constants";
import { useModelDetail } from "@/screen/model-detailsV2/data/hooks";
import SimilarVehicles from "@/screen/model-detailsV2/model-main-page/SimilarVehicles";
import ModelCompareSection from "@/screen/model-detailsV2/model-main-page/ModelCompareSection";
import { mapBlogPreview } from "../../../api-client/blog/preview-by-entity/mapper";


import {
  mapToColorOptions,
  mapToModelDetailsCardData,
  mapToRecommendedVehicles,
  mapToVariantListItems,
  mapToVehicleGalleryData,
} from "@/screen/model-detailsV2/data/mappers";
import NewFaq from "@/screen/faq/NewFaq";
import { blogPreviewApi } from "@/api-client/blog";

const ModelDetails = () => {
  const params = useParams();
  const category = Array.isArray(params.category)
    ? params.category.join("/")
    : params.category;
  const slug = Array.isArray(params.model)
    ? params.model.join("/")
    : params.model;
  const selectedState = useSelector((state: any) => state.location.state);
  const stateId =
    selectedState?.id && selectedState.id > 0
      ? selectedState.id
      : DEFAULT_MODEL_STATE_ID;

  const {
    data: modelDetail,
    loading,
    fetching,
    error,
  } = useModelDetail({
    slug,
    stateId,
    categorySlug: category || "",
  });

  // Using fixed entityId 69 until dynamic model IDs are available from API for all models
  const { data: previewData, isLoading: isPreviewLoading } =
    blogPreviewApi.getPreview({ entityId: 69, entityType: 1 });

  const isLoading = loading || (fetching && !modelDetail);
  const cardData = useMemo(
    () => (modelDetail ? mapToModelDetailsCardData(modelDetail) : undefined),
    [modelDetail],
  );
  const galleryData = useMemo(
    () => (modelDetail ? mapToVehicleGalleryData(modelDetail) : undefined),
    [modelDetail],
  );
  const variants = useMemo(
    () => (modelDetail ? mapToVariantListItems(modelDetail) : []),
    [modelDetail],
  );

  const colors = useMemo(
    () => (modelDetail ? mapToColorOptions(modelDetail) : []),
    [modelDetail],
  );
  const recommendedVehicles = useMemo(
    () => (modelDetail ? mapToRecommendedVehicles(modelDetail) : []),
    [modelDetail],
  );

  const exteriorImages = galleryData?.exteriorImages ?? [];
  const interiorImages = galleryData?.interiorImages ?? [];
  const categoryId = modelDetail?.basicInfo.categoryId || 0;
  const shouldRenderCategoryBased =
    categoryId > 0 && recommendedVehicles.length > 0;

const expertData = mapBlogPreview(previewData);

  if (error && !modelDetail && !isLoading) {
    return (
      <div className="mb-8 mx-auto p-4 text-center text-gray-600">
        Unable to load vehicle details. Please try again later.
      </div>
    );
  }

  return (
    <div className="mb-8 mx-auto">
      <SectionWrapper className="md:!py-5 pt-0 mt-0 !px-0 border-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 sm:gap-4 gap-2">
          <VehicleImageGallery
            slug={slug || ""}
            data={galleryData}
            show360View={modelDetail?.images.hasThreeSixty}
            isLoading={isLoading}
            categoryName={category || ""}
          />
          <ModelDetailsCard data={cardData} isLoading={isLoading} />
        </div>
      </SectionWrapper>

      <div className="grid grid-cols-1 xl:grid-cols-[69%_29%] sm:mb-8 gap-4 mb-4 px-1">
        <div>
          <SpecialFeatures
            data={modelDetail?.features}
            isLoading={isLoading}
            name={modelDetail?.basicInfo.name}
          />

          
          <ModelSpecification data={modelDetail} isLoading={isLoading} />

          <div
            className={`${
              exteriorImages.length > 0 || interiorImages.length > 0
                ? ""
                : "max-sm:hidden"
            }`}
          >
            <VehicleImage
              exteriorImages={exteriorImages}
              interiorImages={interiorImages}
              name={modelDetail?.basicInfo.name || ""}
              isLoading={isLoading}
            />
          </div>

          <div className={`${variants.length > 0 ? "" : "max-sm:hidden"}`}>
            <VariantList
              vehicleName={modelDetail?.basicInfo.name || ""}
              variants={variants}
              isLoading={isLoading}
              modelSlug={slug || ""}
              categoryName={category || ""}
            />
          </div>

          <Suspense fallback={null}>
            <ExpertsInsights
              name={modelDetail?.basicInfo.name}
              expertData={expertData}
              isLoading={isPreviewLoading}
            />
          </Suspense>

          <div className={`${colors.length > 0 ? "" : "max-sm:hidden"}`}>
            <ColorImages
              isLoading={isLoading}
              vehicleName={modelDetail?.basicInfo.name || ""}
              colors={colors}
            />
          </div>
        </div>

        <StickySidebar
          hasPrice={modelDetail?.pricing.hasPrice}
          categoryId={categoryId}
          name={modelDetail?.basicInfo.name || ""}
          modelSlug={slug || ""}
        />
      </div>

      {shouldRenderCategoryBased && (
        <RecommendedVehicles
          initialVehicles={recommendedVehicles}
          excludeId={modelDetail?.basicInfo.id || 0}
          categoryId={categoryId}
          subCategoryId={modelDetail?.basicInfo.subCategoryId}
        />
      )}

      <SimilarVehicles data={modelDetail} />
      {modelDetail && <ModelCompareSection data={modelDetail} />}
      <NewFaq
        faqs={modelDetail?.faqs || []}
        modelName={modelDetail?.basicInfo?.name || ""}
      />
    </div>
  );
};

export default ModelDetails;
