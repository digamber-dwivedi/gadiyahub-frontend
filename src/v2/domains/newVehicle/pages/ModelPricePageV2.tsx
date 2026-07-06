"use client";

/**
 * @file ModelPricePageV2.tsx
 * @description CLIENT COMPONENT — renders the model price page from SSR props.
 *
 * Sections:
 *   1. City Selector     → ChangeCityModel
 *   2. Header            → CommonHeadCard
 *   3. Variant Prices    → VariantPricesSection (with OnRoadPriceByCity sidebar)
 *   4. City Prices       → PriceByCity
 *   5. RTA Info          → RTAInfoPage
 *   6. Similar Models    → SimilarVehicles
 *   7. Pricing Tabs      → VehicleByPrice (SSR data for first tab)
 *   8. Compare Section   → VehicleComparison
 *   9. User Reviews      → UsersReviewSection
 *  10. FAQs              → NewFaq
 */

import React from "react";

import ChangeCityModel from "@/screen/model-detailsV2/model-price-page/ChangeCityModel";
import CommonHeadCard from "@/screen/model-detailsV2/common/CommonHeadCard";
import OnRoadPriceByCity from "@/screen/model-detailsV2/model-price-page/OnRoadPriceByCity";
import PriceByCity from "@/screen/model-detailsV2/model-price-page/PriceByCity";
import RTAInfoPage from "@/screen/model-detailsV2/model-price-page/common/RTAInfoPage";
import VariantPricesSection from "@/screen/model-detailsV2/model-price-page/VariantPricesSection";
import VehicleByPrice from "@/screen/model-detailsV2/model-price-page/VehicleByPrice";
import SimilarVehicles from "@/screen/model-detailsV2/model-main-page/SimilarVehicles";
import VehicleComparison from "@/screen/home/VehicleComparison";
import UsersReviewSection from "@/screen/model-detailsV2/review-section/model-user-review/UsersReviewSection";
import NewFaq from "@/screen/faq/NewFaq";

import type { ModelDetailUIModel } from "@/screen/model-detailsV2/data/types";
import type { V2PricePageData } from "../types/price.types";

type Props = {
  pageData: V2PricePageData | null;
};

/**
 * Strips ₹ symbol / commas from pre-formatted EMI strings like "₹23,584/mo"
 * so `CommonHeadCard`'s `formatEmi` helper can re-apply its own formatting.
 */
const normalizeEmiForCard = (emi: string): string => {
  if (!emi) return "";
  const [amountStr, period] = emi.split("/");
  const digits = amountStr.replace(/[^\d.]/g, "");
  if (!digits) return "";
  return `${digits}${period ? `/${period}` : ""}`;
};

const ModelPricePageV2 = ({ pageData }: Props) => {
  if (!pageData) {
    return (
      <div className="text-center py-10 text-gray-500">
        Unable to load price details. Please try again later.
      </div>
    );
  }

  const {
    header,
    modelName,
    fuelTypes,
    transmissions,
    variants,
    cityPriceGroups,
    popularCities,
    nearbyCities,
    similarModels,
    compareRows,
    pricingTabs,
    faqs,
    routeContext,
  } = pageData;

  // Adapter: CommonHeadCard expects ModelSpecsApiHeader shape
  const cardHeader = {
    id: 0,
    modelName: header.modelName,
    priceRange: header.priceRange,
    rating: 0,
    reviewCount: 0,
    thumbnail: header.image,
    description: header.description,
    emi_Start: normalizeEmiForCard(header.emiStart),
  };

  // SimilarVehicles only reads `similarModels` and `basicInfo.categorySlug`
  const similarVehiclesData = {
    similarModels,
    basicInfo: { categorySlug: routeContext.category },
  } as unknown as ModelDetailUIModel;

  return (
    <div className="pb-10 md:pb-[60px]">

      {/* ── 1. City Selector ──────────────────────────────────────── */}
      <div className="px-3 2xl:px-0">
        {/* ChangeCityModel */}
        <ChangeCityModel />
        {/* CommonHeadCard */}
        <CommonHeadCard
          title={`${modelName} Price`}
          description={header.description}
          header={cardHeader}
        />
      </div>
      {/* VariantPricesSection */}
      <div className="relative px-3">
        <VariantPricesSection
          modelName={modelName}
          cityName={header.cityName}
          fuelTypes={fuelTypes}
          transmissions={transmissions}
          variants={variants}
          aside={
            <div className="lg:sticky lg:self-start flex flex-col gap-10 lg:gap-6">
              <OnRoadPriceByCity
                modelName={modelName}
                nearbyCities={nearbyCities}
                popularCities={popularCities}
                categorySlug={routeContext.category}
                modelSlug={routeContext.slug}
              />
            </div>
          }
        />
      </div>
      {/* PriceByCity */}
      <div className="py-10 md:py-[60px]">
        <PriceByCity cityPriceGroups={cityPriceGroups} />
      </div>
      {/* RTA Info */}
      <RTAInfoPage />

      {/* SimilarVehicles comapre  */}

      {/* ── 4. City Prices grid ───────────────────────────────────── */}
      {/*
        PriceByCity shows a card per city with variant-wise price dropdown.
        Data is pivoted from `cityPrices × variantPrices` in the mapper.
        Falls back to mock city images (no image in the API).
      */}
      {cityPriceGroups.length > 0 && (
        <div className="py-10 md:py-[60px]">
          <PriceByCity cityPriceGroups={cityPriceGroups} />
        </div>
      )}

      {/* ── 5. RTA Info ───────────────────────────────────────────── */}
      <RTAInfoPage />

      {/* ── 6. Similar Models ─────────────────────────────────────── */}
      {similarModels.length > 0 && (
        <SimilarVehicles data={similarVehiclesData} />
      )}

      {/* ── 7. Pricing Tabs ───────────────────────────────────────── */}
      {/*
        First tab shows SSR-loaded vehicles from pricingTabs.tabs[0].
        Remaining tabs are visible and future-ready (empty state placeholder).
        Uses NewVehicleCard for each vehicle — same card used across the app.
      */}
      {pricingTabs.length > 0 && (
        <div className="mt-10 md:mt-[60px]">
          <VehicleByPrice
            pricingTabs={pricingTabs}
            categorySlug={routeContext.category}
          />
        </div>
      )}

      {/* ── 8. Compare Section ────────────────────────────────────── */}
      {/*
        Uses compareSection from the API: baseModel vs each compareModels entry.
        VehicleComparison uses initialComparisons when activeTab === 1 (default),
        so no Redux fetch is triggered on initial load.
      */}
      {compareRows.length > 0 && (
        <div className="mt-10 md:mt-[60px] px-3">
          <VehicleComparison
            categories={[]}
            categoryId={0}
            tabLoading={false}
            initialComparisons={compareRows}
          />
        </div>
      )}

      {/* ── 9. User Reviews ───────────────────────────────────────── */}
      <UsersReviewSection />

      {/* ── 10. FAQs ──────────────────────────────────────────────── */}
      {faqs.length > 0 && (
        <NewFaq
          faqs={faqs.map((f) => ({
            question: f.question,
            answerHtml: f.answer,
          }))}
          modelName={modelName}
        />
      )}
    </div>
  );
};

export default ModelPricePageV2;
