"use client";

/**
 * @file ModelSpecificationPageV2.tsx
 * @description CLIENT COMPONENT — renders the model specifications page from SSR props.
 *
 * Sections:
 *   1. Header         → CommonHeadCard
 *   2. Features       → SpecialFeatures (feature icons with images)
 *   3. Key Specs      → KeySpecification
 *   4. Key Features   → KeyFeatures
 *   5. Specifications → SpecificationTabs (grouped expandable spec table)
 *   6. Exterior Images → ExteriorImages (magazine grid)
 *   7. Interior Images → InteriorImages (mirrored grid)
 *   8. Feature Tabs   → BrandFeature (main tabs + sub-tabs + vehicle slider)
 *                        First tab + first sub-tab are SSR-rendered.
 *   9. Compare Section → VehicleComparison
 *  10. User Reviews   → UsersReviewSection
 *  11. FAQs           → NewFaq
 */

import React from "react";

import SpecialFeatures from "@/screen/model-detailsV2/model-main-page/SpecialFeatures";
import CommonHeadCard from "@/screen/model-detailsV2/common/CommonHeadCard";
import KeyFeatures from "@/screen/model-detailsV2/model-specification-page/KeyFeatures";
import KeySpecification from "@/screen/model-detailsV2/model-specification-page/KeySpecification";
import SpecificationTabs from "@/screen/vehicle_details/components/specificationTabs";
import ExteriorImages from "@/screen/model-detailsV2/model-images/common/ExteriorImages";
import InteriorImages from "@/screen/model-detailsV2/model-images/common/InteriorImages";
import BrandFeature from "@/screen/branddetailspage/components/BrandFeature";
import VehicleComparison from "@/screen/home/VehicleComparison";
import UsersReviewSection from "@/screen/model-detailsV2/review-section/model-user-review/UsersReviewSection";
import NewFaq from "@/screen/faq/NewFaq";

import type { V2SpecificationPageData } from "../types/specs.types";

type Props = {
  pageData: V2SpecificationPageData | null;
};

const ModelSpecificationPageV2 = ({ pageData }: Props) => {
  if (!pageData) {
    return (
      <div className="text-center py-10 text-gray-500">
        Unable to load specifications. Please try again later.
      </div>
    );
  }

  const {
    header,
    modelName,
    description,
    features,
    keySpecs,
    keyFeatures,
    specifications,
    exteriorImages,
    interiorImages,
    featureTabs,
    compareRows,
    faqs,
  } = pageData;

  // ExteriorImages / InteriorImages expect { imagePath, alt }
  const exteriorForGallery = exteriorImages.map((img) => ({
    imagePath: img.imagePath,
    alt: img.altText || `${modelName} exterior`,
  }));

  const interiorForGallery = interiorImages.map((img) => ({
    imagePath: img.imagePath,
    alt: img.altText || `${modelName} interior`,
  }));

  return (
    <div className="px-3">

      {/* ── 1. Header ─────────────────────────────────────────────── */}
      <CommonHeadCard
        title={`${modelName} Specifications`}
        description={description}
        header={header}
      />

      <div className="flex flex-col gap-6 xl:gap-8 py-5 md:py-10">

        {/* ── 2. Features ───────────────────────────────────────────── */}
        {/*
          Icon grid of top selling-point features (e.g. "360° Camera", "6 Airbags").
          Data: features[] from the API with image icons.
        */}
        {features.length > 0 && (
          <SpecialFeatures data={features} name={modelName} isLoading={false} />
        )}

        {/* ── 3 + 4. Key Specs + Key Features ───────────────────────── */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {keySpecs.length > 0 && (
            <KeySpecification name={modelName} data={keySpecs} />
          )}
          {keyFeatures.length > 0 && (
            <KeyFeatures name={modelName} data={keyFeatures} />
          )}
        </div>

        {/* ── 5. Full Specifications table ──────────────────────────── */}
        {/*
          Grouped tabbed spec table: Engine & Transmission, Safety, Interior,
          Entertainment, Advance Feature, etc.
          Groups come from the API's specifications[].groupName.
        */}
        {Object.keys(specifications).length > 0 && (
          <SpecificationTabs name={modelName} specifications={specifications} />
        )}

        {/* ── 6. Exterior Images ────────────────────────────────────── */}
        {exteriorForGallery.length > 0 && (
          <ExteriorImages
            title={`${modelName} Exterior Images`}
            images={exteriorForGallery}
          />
        )}

        {/* ── 7. Interior Images ────────────────────────────────────── */}
        {interiorForGallery.length > 0 && (
          <InteriorImages
            title={`${modelName} Interior Images`}
            images={interiorForGallery}
          />
        )}

        {/* ── 8. Feature Tabs ───────────────────────────────────────── */}
        {/*
          Main tabs: Ground Clearance, Mileage, AirBags, Sunroof, 360 View Camera, …
          Sub-tabs: range buckets or checkbox options.
          First main tab + first sub-tab are SSR-rendered.
          Remaining tabs show an empty-state placeholder (future API extension).
        */}
        <BrandFeature
          featureTabs={featureTabs}
          categorySlug="cars"
        />

        {/* ── 9. Compare Section ────────────────────────────────────── */}
        {/*
          Reuses VehicleComparison with pre-built compare rows from API.
          baseModel vs each compareModels entry.
        */}
        {compareRows.length > 0 && (
          <VehicleComparison
            categories={[]}
            categoryId={0}
            tabLoading={false}
            initialComparisons={compareRows}
          />
        )}

        {/* ── 10. User Reviews ──────────────────────────────────────── */}
        <UsersReviewSection />

        {/* ── 11. FAQs ──────────────────────────────────────────────── */}
        {faqs.length > 0 && (
          <NewFaq
            faqs={faqs.map((faq) => ({
              question: faq.question,
              answerHtml: faq.answer,
            }))}
            modelName={modelName}
          />
        )}
      </div>
    </div>
  );
};

export default ModelSpecificationPageV2;
