/**
 * @file ModelDetailPageV2.tsx
 * @description CLIENT COMPONENT — receives SSR data as props and renders the model detail page.
 *
 * Runs on: CLIENT (browser)
 * Data source: Props passed from page.tsx (fetched server-side via getModelPage)
 *
 * Why "use client"?
 * - Child components (VehicleImageGallery, VariantList, etc.) use useState/useEffect internally
 * - React Suspense boundary for ExpertsInsights requires client context
 *
 * What this component does NOT do:
 * - No data fetching (all data arrives via props)
 * - No Redux / RTK Query
 * - No useParams (slug/category come from props.routeContext)
 *
 * UI components are imported from their existing locations — NOT duplicated into /v2.
 */

"use client";

import { Suspense } from "react";
import { SectionWrapper } from "@/components/comman";

// ── Existing UI components (imported, NOT recreated) ───────────────
import StickySidebar from "@/screen/vehicle_details/StickySidebar";
import VehicleImageGallery from "@/screen/vehicle_details/components/vehicleImageGallery";
import ModelDetailsCard from "@/screen/vehicle_details/components/modelDetailCard";
import VehicleImage from "@/screen/vehicle_details/components/vehicleImage";
import VariantList from "@/screen/vehicle_details/components/variantList";
import ColorImages from "@/screen/vehicle_details/components/colorImages";
import RecommendedVehicles from "@/screen/home/RecommendedVehicles";
import SpecialFeatures from "@/screen/model-detailsV2/model-main-page/SpecialFeatures";
import ModelSpecification from "@/screen/model-detailsV2/model-main-page/ModelSpecification";
import ExpertsInsights from "@/screen/model-detailsV2/model-main-page/ExpertsInsights";
import SimilarVehicles from "@/screen/model-detailsV2/model-main-page/SimilarVehicles";
import ModelCompareSection from "@/screen/model-detailsV2/model-main-page/ModelCompareSection";
import NewFaq from "@/screen/faq/NewFaq";

// ── V2 types ──────────────────────────────────────────────────────
import type { V2ModelPageData } from "@/v2/domains/newVehicle/types/model.types";
import ModelProsCons from "@/screen/model-detailsV2/model-main-page/ModelProsCons";
import PriceByCity from "@/screen/model-detailsV2/model-price-page/PriceByCity";
import UsersReviewSection from "@/screen/model-detailsV2/review-section/model-user-review/UsersReviewSection";
import HybridVehicles from "@/screen/home/HybridVehicles";
import ElectricVehicles from "@/screen/model-detailsV2/model-main-page/ElectricVehicles";
import OnRoadPriceByCity from "@/screen/model-detailsV2/model-price-page/OnRoadPriceByCity";

/* ─────────────────────────────────────────────
   PROPS
───────────────────────────────────────────── */

interface Props {
  /**
   * Full page data fetched server-side.
   * modelDetail drives all vehicle sections.
   * expertData drives the Expert Insights section (may be undefined if blog fetch failed).
   * routeContext provides slug + category for child components that need them.
   */
  pageData: V2ModelPageData;
}

/* ─────────────────────────────────────────────
   COMPONENT
───────────────────────────────────────────── */

/**
 * V2 Model Detail Page — renders all sections using SSR-provided data.
 * No loading states needed since data is guaranteed to be present (provided by SSR).
 */
const ModelDetailPageV2 = ({ pageData }: Props) => {
  const { modelDetail, expertData, routeContext, preMapped } = pageData;
  const { slug, category } = routeContext;

  // All per-component data was pre-computed server-side in getModelPage.ts.
  // This avoids importing mappers in this client component (which caused the
  // react-server-dom-webpack-client webpack module factory error).
  const {
    galleryData,
    cardData,
    variants,
    colors,
    recommendedVehicles,
    modelUIModel: model,
    electricVehicles,
    hybridVehicles,
  } = preMapped;

  // ── Derived display flags ─────────────────────────────────────────
  const exteriorImages = galleryData?.exteriorImages ?? [];
  const interiorImages = galleryData?.interiorImages ?? [];
  const categoryId = modelDetail.basicInfo.categoryId;

  /** Only render the recommended section if we have vehicles to show */
  const shouldRenderRecommended =
    categoryId > 0 && recommendedVehicles.length > 0;
  return (
    <div className="mb-8 mx-auto ">
      {/* ── Top section: image gallery + details card ─────────────── */}
      <SectionWrapper className="max-sm:pt-5 md:!p-5 pt-0 mt-0 !px-0 border-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 sm:gap-4 gap-2">
          {/* Vehicle Image Gallery
              Shows exterior/interior carousel + 360° viewer toggle */}
          <VehicleImageGallery
            slug={slug}
            data={galleryData}
            show360View={modelDetail.images.hasThreeSixty}
            isLoading={false}
            categoryName={category}
          />

          {/* Model Details Card
              Shows name, price range, key specs, EMI, CTA buttons */}
          <ModelDetailsCard data={cardData} isLoading={false} />
        </div>
      </SectionWrapper>

      {/* ── Main content + sidebar ────────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-[69%_29%] sm:mb-8 gap-4 mb-4 px-1">
        {/* Left column: all content sections */}
        <div>
          {/* Special Features
              Icon grid of key selling points (e.g. "Airbags", "Sunroof") */}
          <SpecialFeatures
            data={modelDetail.features}
            isLoading={false}
            name={modelDetail.basicInfo.name}
          />

          {/* Model Specification
              Full spec table grouped by category (Engine, Safety, etc.) */}
          <ModelSpecification data={model} isLoading={false} />
          <div className="pt-6 xl:pt-8">
            <Suspense fallback={null}>
              <ExpertsInsights
                name={modelDetail.basicInfo.name}
                expertData={expertData}
                isLoading={false}
              />
            </Suspense>
          </div>

          {/* Vehicle Image Grid
              Exterior + interior image thumbnails below the fold */}
          <div
            className={
              exteriorImages.length > 0 || interiorImages.length > 0
                ? ""
                : "max-sm:hidden"
            }
          >
            <VehicleImage
              exteriorImages={exteriorImages}
              interiorImages={interiorImages}
              name={modelDetail.basicInfo.name}
              isLoading={false}
            />
          </div>

          {/* Variant List
              Tabular comparison of all variants with price + specs */}
          <div className={variants.length > 0 ? "" : "max-sm:hidden"}>
            <VariantList
              vehicleName={modelDetail.basicInfo.name}
              variants={variants}
              isLoading={false}
              modelSlug={slug}
              categoryName={category}
            />
          </div>

          {/* Expert Insights (Blog Microservice)
              Article tabs + first section preview from the blog service.
              Wrapped in Suspense because ExpertsInsights uses lazy loading internally. */}

          {/* Colour Options
              Grid of colour variants with swatch + image */}
          <div className={colors.length > 0 ? "" : "max-sm:hidden"}>
            <ColorImages
              isLoading={false}
              vehicleName={modelDetail.basicInfo.name}
              colors={colors}
            />
          </div>
        </div>

        {/* Right column: sticky sidebar + on-road price by city */}
        <div className="lg:sticky lg:top-4 lg:self-start flex flex-col gap-6">
          <StickySidebar
            hasPrice={modelDetail.pricing.hasPrice}
            categoryId={categoryId}
            name={modelDetail.basicInfo.name}
            modelSlug={slug}
          />
          <OnRoadPriceByCity
            modelName={modelDetail.basicInfo.name}
            categorySlug={category}
            modelSlug={slug}
          />
        </div>
      </div>
      {/* pros and cons of Model */}
      <ModelProsCons />

      {/* ── Similar Vehicles grid ─────────────────────────────────── */}
      <div className="mt-5">
        <SimilarVehicles data={model} />
      </div>
      {/* ── Recommended Vehicles carousel ─────────────────────────── */}
      {electricVehicles.length > 0 && (
        <div className="mt-8">
          <ElectricVehicles initialVehicles={electricVehicles} />
        </div>
      )}

      {/* ── Hybrid Vehicles section ───────────────────────────────── */}
      {hybridVehicles.length > 0 && (
        <div className="mt-8">
          <HybridVehicles
            categories={[]}
            categoryId={categoryId}
            tabLoading={false}
            initialVehicles={hybridVehicles}
          />
        </div>
      )}

      {/* ── Model Compare section ─────────────────────────────────── */}
      {model && <ModelCompareSection data={model} />}
      {/* review section  */}
      <UsersReviewSection />
      {/* ── FAQ accordion ─────────────────────────────────────────── */}
      <NewFaq
        faqs={modelDetail.faqs || []}
        modelName={modelDetail.basicInfo.name}
      />
    </div>
  );
};

export default ModelDetailPageV2;
