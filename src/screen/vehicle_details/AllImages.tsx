"use client";

import { SectionWrapper } from "@/components/comman";

import { modelImagesItem } from "@/redux/services/new_vehicle/types";
import React, { useRef, useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Image360Viewer from "./components/threeSixtyViewer";
import ImageGallery from "./components/imageGallery";
import { modelApi } from "@/api-client/new-vehicle";
import { skipToken } from "@reduxjs/toolkit/query";

type TabKey = "exterior" | "interior" | "colors" | "view360" | "top-features";

const VALID_TABS: TabKey[] = ["exterior", "interior", "colors", "view360", "top-features"];

//const data = rawData?.data;
const AllImages = () => {
  const params = useParams();
  const searchParams = useSearchParams();
  const slug = Array.isArray(params.model)
    ? params.model.join("/")
    : params.model;

  const tabFromUrl = searchParams.get("tab") as TabKey | null;

  const initialTab: TabKey = VALID_TABS.includes(tabFromUrl as TabKey)
    ? (tabFromUrl as TabKey)
    : "exterior";

  const [activeTab, setActiveTab] = useState<TabKey>(initialTab);
  const [selected360Color, setSelected360Color] = useState<string | null>(null);

  const exteriorRef = useRef<HTMLDivElement | null>(null);
  const interiorRef = useRef<HTMLDivElement | null>(null);
  const view360Ref = useRef<HTMLDivElement | null>(null);
  const colorsRef = useRef<HTMLDivElement | null>(null);

  // programmatic scroll flag: click / URL se scroll ho raha ho to
  const isProgrammaticScroll = useRef(false);

  const { data: rawData, isLoading } = modelApi.images(
    slug ? { slug: slug } : skipToken,
  );
  const data = rawData as unknown as modelImagesItem;
  const { exterior, interior, color, threeSixty } = data?.data || {};

  const noData =
    !data?.data ||
    (!exterior?.length &&
      !interior?.length &&
      !color?.length &&
      !threeSixty?.length);

  const availableTabs: TabKey[] = [
    exterior?.length > 0 && "exterior",
    interior?.length > 0 && "interior",
    threeSixty?.length > 0 && "view360",
    color?.length > 0 && "colors",
  ].filter(Boolean) as TabKey[];

  const sectionRefs: Record<TabKey, React.RefObject<HTMLDivElement | null>> = {
    exterior: exteriorRef,
    interior: interiorRef,
    view360: view360Ref,
    colors: colorsRef,
    "top-features": useRef(null),
  };

  const handleScrollTo = (section: TabKey) => {
    const targetRef = sectionRefs[section];
    const target = targetRef.current;
    if (!target) return;

    isProgrammaticScroll.current = true;
    setActiveTab(section);

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    window.setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 700);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScroll.current) return;

        let bestEntry: IntersectionObserverEntry | null = null;

        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (
            !bestEntry ||
            entry.intersectionRatio > bestEntry.intersectionRatio
          ) {
            bestEntry = entry;
          }
        }

        if (bestEntry) {
          const section = (bestEntry.target as HTMLElement).dataset.section as
            | TabKey
            | undefined;
          if (section && VALID_TABS.includes(section)) {
            setActiveTab((prev) => (prev === section ? prev : section));
          }
        }
      },
      {
        root: null,
        threshold: [0.25, 0.5, 0.75],
      },
    );

    VALID_TABS.forEach((tab) => {
      const ref = sectionRefs[tab];
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, [exterior?.length, interior?.length, color?.length, threeSixty?.length]);

  useEffect(() => {
    if (!availableTabs.length) return;

    const tabToGo: TabKey = availableTabs.includes(initialTab)
      ? initialTab
      : availableTabs[0];

    const t = window.setTimeout(() => {
      handleScrollTo(tabToGo);
    }, 300);

    return () => window.clearTimeout(t);
  }, [initialTab, availableTabs.map((t) => t).join("|")]);

  useEffect(() => {
    if (threeSixty && threeSixty.length > 0) {
      setSelected360Color(threeSixty[0].color);
    }
  }, [threeSixty]);

  if (isLoading) {
    return (
      <SectionWrapper className="border border-gray-200 rounded-xl shadow my-4 p-8 text-center text-gray-600">
        <h2 className="text-xl font-semibold mb-2">Loading images...</h2>
      </SectionWrapper>
    );
  }

  if (noData) {
    return (
      <SectionWrapper className="border border-gray-200 rounded-xl shadow my-4 p-8 text-center text-gray-600">
        <h2 className="text-2xl font-semibold mb-4">No images available</h2>
        <p>Please check back later or try a different model.</p>
      </SectionWrapper>
    );
  }

  return (
    <SectionWrapper className="border border-gray-200 rounded-lg shadow my-4  mx-auto">
      <div className="sticky top-10 bg-white z-20">
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="flex overflow-x-auto overflow-y-hidden gap-1 px-4 py-2 no-scrollbar">
            {availableTabs?.map((tab) => (
              <button
                key={tab}
                onClick={() => handleScrollTo(tab)}
                className={`relative px-5 py-2.5 font-semibold text-sm whitespace-nowrap transition-all duration-300 border-b-4 flex-shrink-0
                  ${
                    activeTab === tab
                      ? "text-primary border-primary"
                      : "text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-300"
                  }`}
              >
                {tab === "view360"
                  ? "360° View"
                  : tab.charAt(0).toUpperCase() + tab.slice(1)}

                {activeTab === tab && (
                  <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {exterior?.length > 0 && (
        <div
          ref={exteriorRef}
          data-section="exterior"
          className="bg-gray-50 scroll-mt-20"
        >
          <ImageGallery
            title={"Exterior Images"}
            isMainHeading={true}
            images={exterior}
            sizes="(max-width: 640px) 200px, (max-width: 1024px) 330px, 330px"
          />
        </div>
      )}

      {interior?.length > 0 && (
        <div
          ref={interiorRef}
          data-section="interior"
          className="bg-gray-100 scroll-mt-20"
        >
          <ImageGallery
            title="Interior Images"
            images={interior}
            sizes="(max-width: 640px) 200px, (max-width: 1024px) 330px, 330px"
          />
        </div>
      )}

      {threeSixty && threeSixty?.length > 0 && (
        <div
          ref={view360Ref}
          data-section="view360"
          className="bg-gray-50 p-4 md:p-6 scroll-mt-20"
        >
          <h2 className="text-xl font-bold">360° View</h2>

          <div className="flex flex-nowrap overflow-auto gap-4 my-3">
            {threeSixty?.length > 1 &&
              threeSixty.map((item, idx) => (
                <div key={idx} className="flex flex-col items-center space-y-1">
                  <button
                    onClick={() => setSelected360Color(item.color)}
                    className={`relative w-8 h-8 shadow cursor-pointer rounded-full border-2 border-gray-200 transition duration-300 flex items-center justify-center ${
                      selected360Color === item.color
                        ? "border-gray-300"
                        : "border-gray-200"
                    }`}
                    style={{ background: item.colorCode }}
                  >
                    {selected360Color === item.color && (
                      <span className="absolute p-2 w-6 h-6 bg-[#00000057] text-white text-sm rounded-full flex items-center justify-center shadow">
                        ✓
                      </span>
                    )}
                  </button>
                </div>
              ))}
          </div>

          {threeSixty
            .filter((item) => item.color === selected360Color)
            .map((item, idx) => (
              <div key={idx} className="mb-10">
                <Image360Viewer
                  images={item.images.map((src) => ({ img: src }))}
                />
              </div>
            ))}
        </div>
      )}

      {color?.length > 0 && (
        <div
          ref={colorsRef}
          data-section="colors"
          className="bg-gray-100 scroll-mt-20"
        >
          <ImageGallery
            title="Color Options"
            images={color}
            showLabel
            aspectRatio="aspect-[3/2]"
            sizes="(max-width: 640px) 250px, (max-width: 1024px) 430px, 430px"
          />
        </div>
      )}
    </SectionWrapper>
  );
};

export default AllImages;
