"use client";
import { CardLazyImageUsed, SectionWrapper } from "@/components/comman";
import { useGetUsedVehicleImage } from "@/redux/services/used_vehicle";
import { UsedVehicleMediaResponse } from "@/redux/services/used_vehicle/types";
import { MEDIA_BASE } from "@/shared/constants";
import { useParams } from "next/navigation";
import React, { useRef, useState, useEffect } from "react";


const ImagesPage = () => {
  const { slug } = useParams();
  const id = slug as string;

  const { data: getUsedVehicleImage } = useGetUsedVehicleImage({
    vehicleId: id,
  });

  const [activeTab, setActiveTab] = useState<"images" | "videos">("images");

  const imagesRef = useRef<HTMLDivElement>(null);
  const videosRef = useRef<HTMLDivElement>(null);

  const handleScrollTo = (section: "images" | "videos") => {
    const targetRef = section === "images" ? imagesRef : videosRef;
    targetRef.current?.scrollIntoView({ behavior: "smooth" });
    setActiveTab(section);
  };

  const withBasePath = (url?: string | null) => {
    if (!url) return "";
    return url.startsWith("http") ? url : `${MEDIA_BASE?.USED_VEHICLE}${url}`;
  };

  useEffect(() => {
    const handleScroll = () => {
      const imagesTop = imagesRef.current?.offsetTop || 0;
      const videosTop = videosRef.current?.offsetTop || 0;
      const scrollPosition = window.scrollY + 100;

      if (scrollPosition >= videosTop) {
        setActiveTab("videos");
      } else if (scrollPosition >= imagesTop) {
        setActiveTab("images");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const videoUrl = withBasePath(getUsedVehicleImage?.data?.video?.videoUrl);

  return (
    <SectionWrapper className="border border-gray-200 rounded-xl shadow my-4">
      {/* Tabs */}
      <div className="sticky top-0 bg-white z-10 shadow-sm flex border-b">
        {getUsedVehicleImage?.data?.video?.videoUrl && (
          <button
            className={`px-4 py-2 font-medium ${
              activeTab === "videos"
                ? "border-b-2 border-primary text-primary"
                : "text-gray-600"
            }`}
            onClick={() => handleScrollTo("videos")}
          >
            Videos
          </button>
        )}
        <button
          className={`px-4 py-2 font-medium ${
            activeTab === "images"
              ? "border-b-2 border-primary text-primary"
              : "text-gray-600"
          }`}
          onClick={() => handleScrollTo("images")}
        >
          Images
        </button>
      </div>

      {/* Video Section */}
      {getUsedVehicleImage?.data?.video?.videoUrl && (
        <div ref={videosRef} className="p-4 bg-gray-100">
          <h2 className="text-xl font-bold mb-4">All Videos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <video
              src={videoUrl}
              controls
              className="w-full h-full object-cover rounded-md shadow-sm"
            />
          </div>
        </div>
      )}

      {/* Images Section */}
      <div ref={imagesRef} className="p-4 bg-gray-50">
        <h2 className="text-xl font-bold mb-4">All Images</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {getUsedVehicleImage?.data?.images?.map(
            (img: UsedVehicleMediaResponse) => {
              const imageUrl = withBasePath(img.imageUrl);
              return (
                <div
                  key={img.id}
                  className="relative border rounded-md overflow-hidden"
                >
                  {img.imageUrl ? (
                    <CardLazyImageUsed
                      src={imageUrl}
                      alt="Used Vehicle"
                      className="w-full h-40 object-cover"
                    />
                  ) : (
                    <div className="w-full h-40 bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
                      No Image
                    </div>
                  )}
                </div>
              );
            }
          )}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default ImagesPage;
