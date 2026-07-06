"use client";

import React from "react";
import Link from "next/link";
import { CardLazyImage, CustomSwiper } from "@/components/comman";
import { useWebModelGallery } from "@/redux/services/new_vehicle";
import { GalleryResponse } from "@/types";
import { APP_ROUTES, cvGallerySliderBreakpoints } from "@/shared/constants";
import { VehicleGallerySkeleton } from "@/components/ui";
import { FaAngleDoubleRight, FaArrowRight } from "react-icons/fa";

export default function CVGallerySliderClient() {
  const pageSize = 5;
  const { data, isLoading } = useWebModelGallery({
    categoryid: 4,
    params: { pageno: 1, pageSize },
  }) as { data?: GalleryResponse; isLoading: boolean };

  return (
    <>
      <CustomSwiper
        data={data?.data || []}
        loading={isLoading}
        navigation={true}
        breakpoints={cvGallerySliderBreakpoints}
        spaceBetween={10}
        loadingComponent={<VehicleGallerySkeleton />}
        renderSlide={(item) => (
          <div className="relative bg-white rounded-xl border border-gray-200 shadow-md hover:shadow-lg overflow-hidden cursor-pointer group">
            <Link
              href={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
                item.id || ""
              )}?type=new`}
            >
              <div className="w-full overflow-hidden rounded-t-xl md:h-70 sm:h-65 h-55">
                <CardLazyImage
                  src={item.imagePath}
                  alt={item.name}
                  className="object-cover"
                  responsiveSizes="(max-width: 640px) 200px, (max-width: 1024px) 300px, 320px"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent text-white p-4 z-10 transform md:translate-y-full group-hover:translate-y-0 transition duration-300">
                <h3 className="lg:text-lg text:md font-semibold">{item.name}</h3>
              </div>
            </Link>
          </div>
        )}
      />

      <Link
        href={`${APP_ROUTES.NEW_VEHICLES}?category=Commercial Vehicle(CV)&type=new`}
        className="mt-6 inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all duration-300"
      >
        View More
        <FaAngleDoubleRight className="text-base sm:text-lg group-hover/link:translate-x-0.5 transition-transform" />
      </Link>
    </>
  );
}
