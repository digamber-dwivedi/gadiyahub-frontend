/**
 * @file VariantDetailPageV2.tsx
 * @description CLIENT COMPONENT — receives SSR data as props and renders the variant detail page.
 *
 * Runs on: CLIENT (browser)
 * Data source: Props passed from page.tsx (fetched server-side via getVariantDetailPage)
 *
 * What this component does NOT do:
 * - No data fetching (all data arrives via props)
 * - No Redux / RTK Query
 * - No useParams (slugs come from props.routeContext)
 *
 * UI components are imported from their existing locations — NOT duplicated.
 */

"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaLocationDot } from "react-icons/fa6";
import { FaRegHeart, FaGasPump, FaCog } from "react-icons/fa";
import { RiShareFill } from "react-icons/ri";

import { SectionWrapper } from "@/components/comman";

// ── Existing UI components (reused, NOT recreated) ──────────────────
import VehicleImageGallery from "@/screen/vehicle_details/components/vehicleImageGallery";
import VehicleImage from "@/screen/vehicle_details/components/vehicleImage";
import SpecificationTabs from "@/screen/vehicle_details/components/specificationTabs";
import StickySidebar from "@/screen/vehicle_details/StickySidebar";
import ModelSpecification from "@/screen/model-detailsV2/model-main-page/ModelSpecification";
import CompareVarients from "@/screen/model-detailsV2/model-variant-page/CompareVarients";
import UsersReviewSection from "@/screen/model-detailsV2/review-section/model-user-review/UsersReviewSection";
import VariantsPrice from "@/screen/vehicle_details/variant/VariantsPrice";
import TrendingVehicles from "@/screen/model-detailsV2/model-price-page/TrendingVehicles";
import NewFaq from "@/screen/faq/NewFaq";

// ── V2 types ─────────────────────────────────────────────────────────
import type { V2VariantDetailPageData } from "@/v2/domains/newVehicle/types/variantDetail.types";

// ── Route helper ─────────────────────────────────────────────────────
import { APP_ROUTES } from "@/shared/constants";

/* ─────────────────────────────────────────────
   PROPS
───────────────────────────────────────────── */

interface Props {
  pageData: V2VariantDetailPageData;
}

/* ─────────────────────────────────────────────
   SUB-COMPONENT: Variant Info Card
───────────────────────────────────────────── */

interface VariantInfoCardProps {
  modelName: string;
  variantName: string;
  fuelType: string;
  transmission: string;
  price: string;
  emi: string;
  compareVariants: V2VariantDetailPageData["variantDetail"]["compareVariants"];
  category: string;
  modelSlug: string;
  onRoadPriceHref: string;
}

const VariantInfoCard: React.FC<VariantInfoCardProps> = ({
  modelName,
  variantName,
  fuelType,
  transmission,
  price,
  emi,
  compareVariants,
  category,
  modelSlug,
  onRoadPriceHref,
}) => {
  const router = useRouter();

  const handleVariantChange = (slug: string) => {
    router.replace(
      APP_ROUTES.NEW_VEHICLE_VARIANT_DETAILS(category, modelSlug, slug),
    );
  };

  return (
    <section className="w-full h-fit flex flex-col gap-5 md:gap-6 border border-[#E8EEF5] rounded-xl p-[20px_14px] sm:p-[20px_16px] md:p-[24px_28px]">
      {/* Top row: model badge + actions */}
      <div className="flex justify-between items-center">
        <span className="w-fit bg-[#E8EEF5] rounded px-3 py-1.5 text-xs font-medium text-[#6C6354]">
          {modelName}
        </span>
        <div className="flex items-center gap-3">
          <FaRegHeart className="cursor-pointer text-lg text-[#6C6354] hover:text-primary transition-colors" />
          <RiShareFill className="text-lg cursor-pointer text-[#6C6354] hover:text-primary transition-colors" />
        </div>
      </div>

      <div className="flex flex-col gap-3 md:gap-4">
        {/* Variant heading */}
        <h1 className="text-xl md:text-2xl font-semibold leading-tight">
          {modelName} {variantName}
        </h1>

        {/* Fuel + Transmission badges */}
        <div className="flex items-center gap-2 flex-wrap">
          {fuelType && (
            <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full">
              <FaGasPump size={10} />
              {fuelType}
            </span>
          )}
          {transmission && (
            <span className="inline-flex items-center gap-1.5 bg-purple-50 text-purple-700 text-xs font-medium px-2.5 py-1 rounded-full">
              <FaCog size={10} />
              {transmission}
            </span>
          )}
        </div>

        {/* Location label */}
        <div className="flex items-center gap-2 text-sm text-[#6C6354]">
          <FaLocationDot className="text-primary" />
          <span>Ex-Showroom Price</span>
        </div>

        <div className="bg-primary w-full h-[1px]" />

        {/* Price + EMI */}
        <div className="flex justify-between items-center gap-1">
          <div>
            <span className="text-[#6C6354] text-xs">Ex-Showroom Price</span>
            <h4 className="text-lg md:text-xl text-primary font-bold leading-tight">
              {price || "Ask Price"}
            </h4>
          </div>
          {emi && (
            <p className="text-xs text-[#6C6354]">
              EMI starts @{" "}
              <span className="font-semibold text-black">{emi}/mo</span>
            </p>
          )}
        </div>

        {/* Variant selector dropdown */}
        {compareVariants.length > 0 && (
          <div className="flex flex-col gap-2">
            <p className="text-xs sm:text-sm font-semibold uppercase leading-[150%] text-black/80">
              Select Variant
            </p>
            <select
              defaultValue={
                compareVariants.find((v) => v.isSelected)?.slug ?? ""
              }
              onChange={(e) => handleVariantChange(e.target.value)}
              className="w-full bg-[#E8EEF5] rounded px-2 py-3 sm:py-4 text-sm outline-none cursor-pointer"
            >
              {compareVariants.map((v) => (
                <option key={v.id} value={v.slug}>
                  {v.variantName} — {v.price}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* CTA buttons */}
        <div className="w-full flex max-sm:flex-col gap-3">
          <button className="w-full bg-primary text-white text-sm md:text-base font-medium py-2 px-3 xl:p-[8px_32px] border border-primary rounded-lg hover:bg-transparent hover:text-primary duration-300 cursor-pointer">
            Get Best Offer
          </button>
          <Link href={onRoadPriceHref} className="w-full">
            <button className="w-full hover:bg-primary hover:text-white text-sm md:text-base font-medium py-2 px-3 xl:p-[8px_32px] border border-primary rounded-lg bg-transparent text-primary duration-300 cursor-pointer">
              Get On Road Price
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */

const VariantDetailPageV2: React.FC<Props> = ({ pageData }) => {
  const { variantDetail, routeContext, preMapped } = pageData;
  const { category, modelSlug, variantSlug } = routeContext;
  const { galleryData, specificationTabsData } = preMapped;

  const {
    modelName,
    variantName,
    fuelType,
    transmission,
    price,
    priceValue,
    emi,
    priceBreakdown,
    keySpecifications,
    compareVariants,
    availableFuelTypes,
    faqs,
  } = variantDetail;

  const exteriorImages = galleryData.exteriorImages;
  const interiorImages = galleryData.interiorImages;

  // Adapter: maps keySpecifications → ModelDetailUIModel-compatible shape for ModelSpecification
  const keySpecsUIModel = {
    basicInfo: { name: `${modelName} ${variantName}` },
    specifications: keySpecifications.map((group) => ({
      title: group.attributeName,
      count: group.itemCount,
      items: group.items.map((item) => ({
        label: item.key,
        value: item.value,
      })),
    })),
  };

  const onRoadPriceHref = `/${category}/${modelSlug}/on-road-price`;

  return (
    <div className="mb-8 mx-auto">
      {/* ── Top section: gallery + variant details card ──────────── */}
      <SectionWrapper className="max-sm:pt-5 md:!p-5 pt-0 mt-0 !px-0 border-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 sm:gap-4 gap-2">
          {/* Vehicle Image Gallery */}
          <VehicleImageGallery
            slug={modelSlug}
            data={galleryData}
            show360View={false}
            isLoading={false}
            categoryName={category}
          />

          {/* Variant Info Card */}
          <VariantInfoCard
            modelName={modelName}
            variantName={variantName}
            fuelType={fuelType}
            transmission={transmission}
            price={price}
            emi={emi}
            compareVariants={compareVariants}
            category={category}
            modelSlug={modelSlug}
            onRoadPriceHref={onRoadPriceHref}
          />
        </div>
      </SectionWrapper>

      {/* ── Main content + sidebar ─────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-[69%_29%] sm:mb-8 gap-4 mb-4 px-1">
        {/* Left column */}
        <div>
          {/* Key Specifications — grouped icon cards */}
          {keySpecifications.length > 0 && (
            <ModelSpecification
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              data={keySpecsUIModel as any}
              isLoading={false}
            />
          )}

          {/* Price Breakdown */}
          <VariantsPrice
            variantName={variantName}
            fuelType={fuelType}
            emi={emi}
            exShowroomFormatted={priceBreakdown.exShowroomFormatted}
            rtoFormatted={priceBreakdown.rtoFormatted}
            insuranceFormatted={priceBreakdown.insuranceFormatted}
            tcsFormatted={priceBreakdown.tcsFormatted}
            fastTagFormatted={priceBreakdown.fastTagFormatted}
            totalFormatted={priceBreakdown.totalFormatted}
          />

          {/* Full Specification Tabs */}
          {Object.keys(specificationTabsData).length > 0 && (
            <div className="mt-4">
              <SpecificationTabs
                name={`${modelName} ${variantName}`}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                specifications={specificationTabsData as any}
                isLoading={false}
              />
            </div>
          )}

          {/* Exterior + Interior Images */}
          {(exteriorImages.length > 0 || interiorImages.length > 0) && (
            <VehicleImage
              exteriorImages={exteriorImages}
              interiorImages={interiorImages}
              name={`${modelName} ${variantName}`}
              isLoading={false}
            />
          )}
        </div>

        {/* Right column: sticky sidebar (OnRoadPriceByCity hidden on variant page) */}
        <div className="lg:sticky lg:top-4 lg:self-start">
          <StickySidebar
            name={`${modelName} ${variantName}`}
            modelSlug={modelSlug}
            variantSlug={variantSlug}
            hasPrice={priceValue > 0}
            hideOnRoadPrice
          />
        </div>
      </div>

      {/* ── Compare Variants ──────────────────────────────────── */}
      {compareVariants.length > 0 && (
        <CompareVarients
          modelName={modelName}
          variants={compareVariants}
          fuelTypes={availableFuelTypes}
        />
      )}

      {/* ── Trending / Popular Vehicles ───────────────────────── */}
      <div className="px-1">
        <TrendingVehicles />
      </div>

      {/* ── User Reviews ──────────────────────────────────────── */}
      <UsersReviewSection />

      {/* ── FAQ accordion ─────────────────────────────────────── */}
      {faqs.length > 0 && (
        <NewFaq faqs={faqs} modelName={`${modelName} ${variantName}`} />
      )}
    </div>
  );
};

export default VariantDetailPageV2;
