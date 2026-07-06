"use client";
import React, { useState } from "react";
import {
  CardLazyImage,
  CustomSwiper,
  SectionWrapper,
} from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import { useWebModelSafetyRating } from "@/redux/services/new_vehicle";
import Link from "next/link";
import { APP_ROUTES, cvGallerySliderBreakpoints } from "@/shared/constants";
import { VehicleGallerySkeleton } from "@/components/ui";
import { VehicleGalleryProps } from "@/types/vehicle";

const GallerFourWheeler = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const { data, isLoading } = useWebModelSafetyRating({
    PageNo: 1,
    PageSize: 5,
    safetyRating: 5,
  }) as { data?: VehicleGalleryProps; isLoading: boolean };

  return (
    <SectionWrapper className=" ">
      <SectionHeading
        subtitle={"Top Rating Vehicle"}
        title={"Bharat NCAP 5-Star"}
        align="center"
        showUnderline
      />
      {/* ✅ Desktop View */}
      <div className="lg:flex hidden gap-4 overflow-hidden">
        {isLoading
          ? Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="w-[19%] h-[500px] rounded-xl overflow-hidden"
              >
                <VehicleGallerySkeleton />
              </div>
            ))
          : data?.data?.slice(0, 5).map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={index}
                  className={`relative rounded-xl overflow-hidden transition-all h-[500px] duration-500 cursor-pointer flex-shrink-0 ${
                    isActive
                      ? "w-[50%]"
                      : activeIndex === null
                      ? "w-[19%]"
                      : "w-[11%] opacity-90"
                  }`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  <Link
                    href={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
                      item.id || ""
                    )}?type=${"new"}`}
                  >
                    <CardLazyImage
                      src={item.imagePath}
                      alt={item.name}
                      className="object-cover w-full h-full"
                      responsiveSizes={
                        "(max-width: 640px) 230px, (max-width: 1024px) 390px, (max-width: 1144px) 450px, 470px"
                      }
                    />
                    <div className="absolute bg-gradient-to-t from-transparent to-black/80 top-0 left-0 right-0 text-white text-lg font-semibold z-10 truncate bg-opacity-40 px-3 py-2 rounded">
                      {item.name}
                    </div>
                  </Link>
                </div>
              );
            })}
      </div>
      {/* ✅ Mobile View */}
      <div className="lg:hidden">
        {isLoading ? (
          <div className="flex gap-3 overflow-x-auto no-scrollbar">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="min-w-[200px] sm:min-w-[250px] rounded-xl overflow-hidden"
              >
                <VehicleGallerySkeleton />
              </div>
            ))}
          </div>
        ) : (
          <CustomSwiper
            data={data?.data || []}
            loading={isLoading}
            breakpoints={cvGallerySliderBreakpoints}
            spaceBetween={10}
            renderSlide={(item) => (
              <div className="relative bg-white rounded-xl border border-gray-200 shadow-md hover:shadow-lg overflow-hidden cursor-pointer group">
                <Link
                  href={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
                    item.id || ""
                  )}?type=${"new"}`}
                >
                  <div className="w-full overflow-hidden rounded-t-xl md:h-70 sm:h-65 h-50">
                    <CardLazyImage
                      src={item.imagePath}
                      alt={item.name}
                      responsiveSizes={
                        "(max-width: 640px) 200px, (max-width: 1024px) 250px, 350px"
                      }
                    />
                  </div>
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-t from-transparent to-black/80 text-white p-4 z-10 transition duration-300">
                    <h3 className="text-lg font-semibold">{item.name}</h3>
                  </div>
                </Link>
              </div>
            )}
          />
        )}
      </div>
    </SectionWrapper>
  );
};
export default GallerFourWheeler;
