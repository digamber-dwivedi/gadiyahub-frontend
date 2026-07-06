"use client";

/**
 * @file ModelImagesPageV2.tsx
 * @description MODEL IMAGES PAGE — all data driven from SSR props, zero hardcoding.
 *
 * Sections:
 *   Exterior Images     → ExteriorImages    (magazine grid + GalleryCard)
 *   Interior Images     → InteriorImages    (mirrored grid + GalleryCard)
 *   Top Features        → FeaturesImages    (animated main-slide + side-cards)
 *   360° View           → Image360Viewer    (frame-by-frame per colour)
 *   Color Options       → AllColorsImages   (animated colour switcher)
 *   Similar Vehicles    → SimilarVehicleImages (Embla slider with ImagesCard)
 *   Compare Section     → VehicleComparison (compare cards with SSR data)
 *   User Reviews        → UsersReviewSection
 */

import { useRef, useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SectionWrapper } from "@/components/comman";
import Image360Viewer from "@/screen/vehicle_details/components/threeSixtyViewer";
import ImageGallery from "@/screen/vehicle_details/components/imageGallery";
import ModelCommonHeadCard from "@/screen/model-detailsV2/common/ModelCommonHeadCard";
import UsersReviewSection from "@/screen/model-detailsV2/review-section/model-user-review/UsersReviewSection";
import SimilarVehicleImages from "@/screen/model-detailsV2/model-images/SimilarVehicleImages";
import AllColorsImages from "@/screen/model-detailsV2/model-images/AllColorsImages";
import ExteriorImages from "@/screen/model-detailsV2/model-images/common/ExteriorImages";
import InteriorImages from "@/screen/model-detailsV2/model-images/common/InteriorImages";
import FeaturesImages from "@/screen/model-detailsV2/model-images/common/FeaturesImages";
import VehicleComparison from "@/screen/home/VehicleComparison";
import type { V2ImagesPageData } from "../mappers/mapGallery";

type TabKey = "exterior" | "interior" | "view360" | "colors" | "top-features";

const TAB_LABELS: Record<TabKey, string> = {
  exterior: "Exterior",
  interior: "Interior",
  view360: "360° View",
  colors: "Colors",
  "top-features": "Top Features",
};

/* ─── Inner component uses useSearchParams → needs Suspense boundary ─── */

const GalleryWithSearch = ({ data }: { data: V2ImagesPageData }) => {
  const {
    swatches,
    header,
    exterior,
    interior,
    colors,
    threeSixty,
    specialFeatures,
    similarVehicleImages,
    compareRows,
  } = data;

  const modelName = header?.modelName || "Vehicle";

  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<TabKey>("exterior");
  const [selected360Color, setSelected360Color] = useState<string | null>(null);

  const exteriorRef = useRef<HTMLDivElement | null>(null);
  const interiorRef = useRef<HTMLDivElement | null>(null);
  const view360Ref = useRef<HTMLDivElement | null>(null);
  const colorsRef = useRef<HTMLDivElement | null>(null);
  const featuresRef = useRef<HTMLDivElement | null>(null);
  const isManualScrollRef = useRef(false);

  const sectionRefs: Record<TabKey, React.RefObject<HTMLDivElement | null>> = {
    exterior: exteriorRef,
    interior: interiorRef,
    view360: view360Ref,
    colors: colorsRef,
    "top-features": featuresRef,
  };

  // Init 360 colour selector to first available colour
  useEffect(() => {
    if (threeSixty.length > 0) setSelected360Color(threeSixty[0].color);
  }, [threeSixty]);

  // ?tab= URL param → scroll on mount
  useEffect(() => {
    const tabParam = searchParams.get("tab") as TabKey | null;
    if (!tabParam || !sectionRefs[tabParam]) return;
    const timer = setTimeout(() => {
      const el = sectionRefs[tabParam]?.current;
      if (!el) return;
      setActiveTab(tabParam);
      isManualScrollRef.current = true;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        isManualScrollRef.current = false;
      }, 1000);
    }, 200);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Scroll-spy: highlight tab for visible section
  useEffect(() => {
    const OFFSET = 120;
    const handleScroll = () => {
      if (isManualScrollRef.current) return;
      const entries = (
        Object.entries(sectionRefs) as [
          TabKey,
          React.RefObject<HTMLDivElement | null>,
        ][]
      )
        .filter(([, ref]) => ref.current !== null)
        .map(([key, ref]) => ({
          key,
          top: ref.current!.getBoundingClientRect().top,
        }));

      const passed = entries.filter(({ top }) => top <= OFFSET);
      if (passed.length > 0) {
        const active = passed.reduce((a, b) => (b.top > a.top ? b : a));
        setActiveTab(active.key);
      } else if (entries.length > 0) {
        setActiveTab(entries[0].key);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleScrollTo = (section: TabKey) => {
    const el = sectionRefs[section]?.current;
    if (!el) return;
    setActiveTab(section);
    isManualScrollRef.current = true;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => {
      isManualScrollRef.current = false;
    }, 1000);
  };

  // Only show tab buttons for sections that actually have data
  const availableTabs: TabKey[] = (
    [
      exterior.length > 0 && ("exterior" as TabKey),
      interior.length > 0 && ("interior" as TabKey),
      threeSixty.length > 0 && ("view360" as TabKey),
      colors.length > 0 && ("colors" as TabKey),
      specialFeatures.length > 0 && ("top-features" as TabKey),
    ] as (TabKey | false)[]
  ).filter(Boolean) as TabKey[];

  return (
    <section className="px-3">
      {/* ── Header card ─────────────────────────────────────── */}
      <ModelCommonHeadCard
        title={modelName ? `${modelName} Images` : "Car Images"}
        description={header?.description || `Explore images of ${modelName}`}
        thumbnail={header?.thumbnail || "not-found.png"}
        priceRange={header?.priceRange}
        rating={header?.rating || 0}
        reviews={header?.reviewCount || 0}
        emi={header?.emiStart || ""}
      />

      <SectionWrapper className="border border-gray-200 rounded-lg shadow my-4 mx-auto">
        {/* ── Sticky tab bar ─────────────────────────────────── */}
        <div className="sticky top-10 bg-white z-20">
          <div className="flex overflow-x-auto gap-1 px-4 py-2">
            {availableTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => handleScrollTo(tab)}
                className={`px-5 py-2.5 font-semibold text-sm border-b-4 whitespace-nowrap transition-colors ${
                  activeTab === tab
                    ? "text-primary border-primary"
                    : "text-gray-600 border-transparent hover:text-gray-800"
                }`}
              >
                {TAB_LABELS[tab]}
              </button>
            ))}
          </div>
        </div>

        {/* ── Exterior Images ─────────────────────────────────── */}
        {exterior.length > 0 && (
          <div
            ref={exteriorRef}
            data-section="exterior"
            className="scroll-mt-20 bg-gray-50 sm:p-4 p-2"
          >
            <ExteriorImages title="Exterior Images" images={exterior} />
          </div>
        )}

        {/* ── Interior Images ─────────────────────────────────── */}
        {interior.length > 0 && (
          <div
            ref={interiorRef}
            data-section="interior"
            className="scroll-mt-20 bg-gray-100 sm:p-4 p-2"
          >
            <InteriorImages title="Interior Images" images={interior} />
          </div>
        )}

        {/* ── Top Features ────────────────────────────────────── */}
        {specialFeatures.length > 0 && (
          <div
            ref={featuresRef}
            data-section="top-features"
            className="scroll-mt-20 bg-gray-50"
          >
            {/*
              FeaturesImages: animated main-slide + side-cards carousel.
              Uses the special features from the API (key, imagePath, alt).
            */}
            <FeaturesImages title="Top Features" features={specialFeatures} />
          </div>
        )}

        {/* ── 360° View ───────────────────────────────────────── */}
        {threeSixty.length > 0 && (
          <div
            ref={view360Ref}
            data-section="view360"
            className="scroll-mt-20 bg-gray-50 p-4"
          >
            <h2 className="text-xl font-bold mb-3">360° View</h2>

            {/* Colour picker — only when multiple 360° sets available */}
            {threeSixty.length > 1 && (
              <div className="flex gap-3 my-3 flex-wrap">
                {threeSixty.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelected360Color(item.color)}
                    title={item.color}
                    className={`w-8 h-8 rounded-full border-2 transition-transform ${
                      selected360Color === item.color
                        ? "border-primary scale-110"
                        : "border-gray-300"
                    }`}
                    style={{ background: item.colorCode }}
                  />
                ))}
              </div>
            )}

            {threeSixty
              .filter((x) => x.color === selected360Color)
              .map((item, idx) => (
                <Image360Viewer
                  key={idx}
                  images={item.images.map((src) => ({ img: src }))}
                />
              ))}
          </div>
        )}

        {/* ── Color Options ────────────────────────────────────── */}
        {colors.length > 0 && (
          <div
            ref={colorsRef}
            data-section="colors"
            className="scroll-mt-20 bg-gray-100"
          >
            <AllColorsImages modelName={modelName} colors={swatches} />
          </div>
        )}
      </SectionWrapper>

      {/* ── Similar Vehicle Images ──────────────────────────── */}
      {/*
        Shows cards for similar vehicles using the similarVehicleImages array
        from the API response. Each card shows thumbnail + exterior + interior
        preview images and links to that vehicle's images page.
      */}
      {similarVehicleImages.length > 0 && (
        <div className="mt-8 mb-6">
          <SimilarVehicleImages items={similarVehicleImages} />
        </div>
      )}

      {/* ── Compare Section ──────────────────────────────────── */}
      {/*
        Uses compareSection from the API response.
        baseModel becomes the left side of each compare pair;
        each compareModels[] entry is a competitor on the right.
      */}
      {compareRows.length > 0 && (
        <div className="mt-8">
          <VehicleComparison
            categories={[]}
            categoryId={0}
            tabLoading={false}
            initialComparisons={compareRows}
          />
        </div>
      )}

      {/* ── User Reviews ────────────────────────────────────── */}
      <UsersReviewSection />
    </section>
  );
};

/* ─── Public wrapper — Suspense required for useSearchParams ─── */
const ModelImagesPageV2 = ({ data }: { data: V2ImagesPageData }) => (
  <Suspense fallback={null}>
    <GalleryWithSearch data={data} />
  </Suspense>
);

export default ModelImagesPageV2;
