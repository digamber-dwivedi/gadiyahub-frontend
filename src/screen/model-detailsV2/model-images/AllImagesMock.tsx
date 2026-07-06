"use client";

import { SectionWrapper } from "@/components/comman";
import React, { useRef, useEffect, useState } from "react";
import Image360Viewer from "../../vehicle_details/components/threeSixtyViewer";
import ImageGallery from "../../vehicle_details/components/imageGallery";
import ModelCommonHeadCard from "../common/ModelCommonHeadCard";
import { modelApi } from "../../../api-client/new-vehicle/models/hooks";
import { useParams } from "next/navigation";
type TabKey = "exterior" | "interior" | "colors" | "view360" | "top-features";



const AllImagesMock = () => {
const params = useParams();
const slug = params?.model as string;

const { data: apiRes, isLoading } = modelApi.imagesv2({
  slug,
});

const apiData = apiRes?.data;
const [activeTab, setActiveTab] = useState<TabKey>("exterior");
const [selected360Color, setSelected360Color] = useState<string | null>(null);


 const exterior = apiData?.exterior?.map((x: any) => ({
  img: x.imagePath,
  alt: x.altText
})) || [];

const interior = apiData?.interior?.map((x: any) => ({
  img: x.imagePath,
  alt: x.altText
})) || [];

const color = apiData?.color || [];
const threeSixty = apiData?.threeSixty || [];
const specialFeatures = apiData?.specialFeatures || [];

  const getFeatureAlt = (item: any) =>
    item.key?.toLowerCase() || "feature";
  const modelName = apiData?.header.modelName || "";

  const exteriorRef = useRef<HTMLDivElement | null>(null);
  const interiorRef = useRef<HTMLDivElement | null>(null);
  const view360Ref = useRef<HTMLDivElement | null>(null);
  const colorsRef = useRef<HTMLDivElement | null>(null);
  const featuresRef = useRef<HTMLDivElement | null>(null);
  const isManualScrollRef = useRef(false);

  const sectionRefs: Record<TabKey, any> = {
    exterior: exteriorRef,
    interior: interiorRef,
    view360: view360Ref,
    colors: colorsRef,
    "top-features": featuresRef,
  };


  const handleScrollTo = (section: TabKey) => {
    const target = sectionRefs[section]?.current;
    if (!target) return;

    setActiveTab(section);
    isManualScrollRef.current = true;
    target.scrollIntoView({ behavior: "smooth", block: "start" });

    // Re-enable scroll-spy after smooth scroll completes
    setTimeout(() => {
      isManualScrollRef.current = false;
    }, 1000);
  };

  // Scroll-spy: update active tab based on which section is in the viewport
  useEffect(() => {
    const OFFSET = 120; // px from top of viewport to use as detection line

    const handleScroll = () => {
      if (isManualScrollRef.current) return;

      const entries = [
        { key: "exterior" as TabKey, ref: exteriorRef },
        { key: "interior" as TabKey, ref: interiorRef },
        { key: "view360" as TabKey, ref: view360Ref },
        { key: "colors" as TabKey, ref: colorsRef },
        { key: "top-features" as TabKey, ref: featuresRef },
      ]
        .filter(({ ref }) => ref.current !== null)
        .map(({ key, ref }) => ({
          key,
          top: ref.current!.getBoundingClientRect().top,
        }));

      // Sections whose top edge has crossed the detection line (at or above OFFSET)
      const passed = entries.filter(({ top }) => top <= OFFSET);

      if (passed.length > 0) {
        // The section most recently crossed (largest top value = closest to detection line)
        const active = passed.reduce((prev, curr) =>
          curr.top > prev.top ? curr : prev
        );
        setActiveTab(active.key);
      } else if (entries.length > 0) {
        // Above all sections — activate the first available tab
        setActiveTab(entries[0].key);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const availableTabs: TabKey[] = [
    interior?.length && "interior",
    exterior?.length && "exterior",
    threeSixty?.length && "view360",
    color?.length && "colors",
    specialFeatures?.length && "top-features",
  ].filter(Boolean) as TabKey[];
  
  useEffect(() => {
    if (threeSixty?.length > 0) {
      setSelected360Color(threeSixty[0].color);
    }
  }, [threeSixty]);
  if (isLoading || !apiData) {
  return <div>Loading...</div>;
}
  return (
    <>

   <ModelCommonHeadCard
  title={modelName ? `${modelName} Images` : "Car Images"}
  description={
    apiData.header?.description ||
    `Explore images of ${modelName || "this model"}`
  }
  thumbnail={apiData.header?.thumbnail || "not-found.png"}
  priceRange={apiData.header?.priceRange}
  rating={apiData.header?.rating || 0}
  reviews={apiData.header?.reviewCount || 0}
  emi={apiData.header?.emi_Start || ""}
/>
      {/* <ModelCommonHeadCard
  title={"Car Images"}
  description={ "Explore images of this model. its avalable in multiple colors and has stunning interiors and exteriors."}
  thumbnail={ ""}
  priceRange={ "20L - 25L"}
  rating={4.3}
  reviews={1248}
  emi="₹23,846/Mo"
  />     */}

    <SectionWrapper className="border border-gray-200 rounded-lg shadow my-4 mx-auto">
    
      {/* Tabs */}
      <div className="sticky top-10 bg-white z-20">
        <div className="flex overflow-x-auto gap-1 px-4 py-2">
          {availableTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => handleScrollTo(tab)}
              className={`px-5 py-2.5 font-semibold text-sm border-b-4 ${
                activeTab === tab
                  ? "text-primary border-primary"
                  : "text-gray-600 border-transparent"
              }`}
            >
              {tab === "view360"
                ? "360° View"
                : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Exterior */}
      {exterior?.length > 0 && (
        <div ref={exteriorRef} data-section="exterior" className="bg-gray-50 scroll-mt-20">
          <ImageGallery
            title="Exterior Images"
            isMainHeading
           images={exterior.map((x: any, i: number) => ({
            imagePath: x.img,
            alt: x.alt ?? `${modelName} exterior view ${i + 1}`
        }))}
          />
        </div>
      )}

      {/* Interior */}
      {interior?.length > 0 && (
        <div ref={interiorRef} data-section="interior" className="bg-gray-100 scroll-mt-20">
          <ImageGallery
            title="Interior Images"
           images={interior.map((x: any, i: number) => ({
           imagePath: x.img,
           alt: x.alt ?? `${modelName} interior view ${i + 1}`,
}))}
          />
        </div>
      )}

      {/* 360 */}
      {threeSixty?.length > 0 && (
        <div ref={view360Ref} data-section="view360" className="bg-gray-50 p-4 scroll-mt-20">
          <h2 className="text-xl font-bold">360° View</h2>

          <div className="flex gap-3 my-3">
            {threeSixty.map((item: any, idx: number) => (
              <button
                key={idx}
                onClick={() => setSelected360Color(item.color)}
                className="w-8 h-8 rounded-full border"
                style={{ background: item.colorCode }}
              />
            ))}
          </div>

          {threeSixty
            .filter((x: any) => x.color === selected360Color)
            .map((item: any, idx: number) => (
              <Image360Viewer
                key={idx}
                images={item.images.map((src: string) => ({
                  img: src,
                  alt: `${modelName} 360 view - ${item.color}`,
                }))}
              />
            ))}
        </div>
      )}

      {/* Colors */}
      {color?.length > 0 && (
        <div ref={colorsRef} data-section="colors" className="bg-gray-100 scroll-mt-20">
         <ImageGallery
  title="Color Options"
  showLabel
  labelKey="color"
  images={color.map((c: any) => ({
    imagePath: c.imagePath,
    color: c.color,          
    colorCode: c.colorCode,  
    alt: modelName +" "+ c.color,
  }))}
/>
 
        </div>
      )}

      {/* Features */}
     {specialFeatures?.length > 0 && (
  <div
    ref={featuresRef}
    data-section="top-features"
    className="bg-gray-50 scroll-mt-20"
  >
   <ImageGallery
  title="Top Features"
  showLabel
  labelKey="color"
  images={specialFeatures.map((f: any) => ({
    imagePath: f.imagePath,
    color: f.key, 
    alt: modelName + " " + getFeatureAlt(f),
  }))}
/>
  </div>
)}
    </SectionWrapper>
    </>
  );
};

export default AllImagesMock;