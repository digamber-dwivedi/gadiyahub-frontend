"use client";

/**
 * @file ModelColoursPageV2.tsx
 * @description CLIENT COMPONENT — renders the model colours page from SSR props.
 *
 * Sections rendered (all backend-data-driven):
 *   1. Header          → CommonHeadCard
 *   2. Color Images    → ModelColours (animated picker + hero image)
 *   3. Exterior Images → ExteriorImages (magazine grid)
 *   4. Interior Images → InteriorImages (mirrored grid)
 *   5. Alternatives    → ExploreColor (horizontal scroll cards)
 *   6. Compare Section → VehicleComparison (SSR compare rows)
 *   7. User Reviews    → UsersReviewSection
 *   8. FAQs            → NewFaq (accordion)
 */

import React from "react";
import CommonHeadCard from "@/screen/model-detailsV2/common/CommonHeadCard";
import ExploreColor from "@/screen/model-detailsV2/model-colour-page/ExploreColor";
import ModelColours from "@/screen/model-detailsV2/model-colour-page/ModelColours";
import ExteriorImages from "@/screen/model-detailsV2/model-images/common/ExteriorImages";
import InteriorImages from "@/screen/model-detailsV2/model-images/common/InteriorImages";
import VehicleComparison from "@/screen/home/VehicleComparison";
import NewFaq from "@/screen/faq/NewFaq";
import UsersReviewSection from "@/screen/model-detailsV2/review-section/model-user-review/UsersReviewSection";
import type { V2ColoursPageData } from "../types/colours.types";

type Props = {
  /** Full page data fetched server-side; null when the API is unreachable. */
  pageData: V2ColoursPageData | null;
};

const ModelColoursPageV2 = ({ pageData }: Props) => {
  if (!pageData) {
    return (
      <div className="text-center py-10 text-gray-500">
        Unable to load colours. Please try again later.
      </div>
    );
  }

  const {
    header,
    modelName,
    description,
    swatches,
    alternatives,
    exteriorImages,
    interiorImages,
    faqs,
    compareRows,
  } = pageData;

  // ExteriorImages / InteriorImages expect { imagePath, alt } — derive from gallery images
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
        title={`${modelName} Colours`}
        description={description}
        header={header}
      />

      <div className="flex flex-col gap-10 md:gap-[60px] py-10">
        {/* ── 2. Color Images (primary section) ─────────────────── */}
        {/*
          ModelColours shows:
            - Animated image switcher (framer-motion slide transitions)
            - Circular colour swatch picker (one dot per available shade)
            - Arrow navigation (prev / next)
            - Colour count footer
          Data: swatches[] built from images.colorImages[] in the API.
        */}
        <ModelColours modelName={modelName} colors={swatches} />
        {alternatives.length > 0 && (
          <ExploreColor modelName={modelName} vehicles={alternatives} />
        )}

        {/* ── 3. Exterior Images ────────────────────────────────── */}
        {/*
          Magazine-style grid: large hero + 2 stacked thumbnails on top,
          up to 3 equal images on the bottom row.
          Hidden when the API returns no exterior images.
        */}
        {exteriorForGallery.length > 0 && (
          <section>
            <ExteriorImages
              title={`${modelName} Exterior Images`}
              images={exteriorForGallery}
            />
          </section>
        )}

        {/* ── 4. Interior Images ────────────────────────────────── */}
        {/*
          Mirrored layout (thumbnails left, hero right).
          Hidden when the API returns no interior images.
        */}
        {interiorForGallery.length > 0 && (
          <section>
            <InteriorImages
              title={`${modelName} Interior Images`}
              images={interiorForGallery}
            />
          </section>
        )}

        {/* ── 5. Alternatives ───────────────────────────────────── */}
        {/*
          Horizontal scroll showing similar vehicles with their colour swatches.
          Each card: vehicle image, name, price range, colour dot row, CTA button.
          Data: alternatives[] from the API.
        */}

        {/* ── 6. Compare Section ────────────────────────────────── */}
        {/*
          Reuses VehicleComparison with pre-built compare rows from the API.
          baseModel (this vehicle) vs each compareModels entry.
          When activeTab === 1 (default), Redux fetch is skipped — uses initialComparisons.
        */}
        {compareRows.length > 0 && (
          <VehicleComparison
            categories={[]}
            categoryId={0}
            tabLoading={false}
            initialComparisons={compareRows}
          />
        )}

        {/* ── 7. User Reviews ───────────────────────────────────── */}
        <UsersReviewSection />

        {/* ── 8. FAQs ───────────────────────────────────────────── */}
        {/*
          Accordion FAQ section.
          Data: faqs[] from the API — answerHtml supports HTML markup.
          Hidden automatically by NewFaq when the array is empty.
        */}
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

export default ModelColoursPageV2;
