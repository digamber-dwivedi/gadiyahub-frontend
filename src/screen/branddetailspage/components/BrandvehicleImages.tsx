"use client";

import React, { useRef } from "react";
import ImagesCard from "./ImagesCard";
import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";
import { imagesCardData } from "../data/brandData";
import { MdArrowForward } from "react-icons/md";

const BrandvehicleImages = () => {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  // Add View All card at the end
  const updatedImagesData = [
    ...imagesCardData,
    {
      id: "view-all",
      title: "View All",
      image: "",
      isViewAll: true,
    },
  ];

  return (
    <section className="space-y-5 sm:space-y-6 px-3 2xl:px-0">
      <div className="flex max-sm:flex-col justify-between sm:items-center gap-3">
        <div>
          <h2 className="text-xl xl:text-2xl font-semibold leading-[140%] w-full">
            Hyundai <span className="text-primary">Images</span>
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-[140%]">
            Explore the latest images of Hyundai vehicles
          </p>
        </div>
      </div>

      {/* Swiper */}
      <div className="mt-2">
        <CustomEmblaSwiper
          data={updatedImagesData}
          navigation={false}
          prevRef={prevRef}
          nextRef={nextRef}
          renderSlide={(item: any) => {
            // View All Card
            if (item?.isViewAll) {
              return (
                <div
                  key={item.id}
                  className="h-full w-full min-w-[262px] sm:min-w-[367px] rounded-2xl border border-primary border-dashed bg-white  flex items-center justify-center cursor-pointer hover:border-primary transition-all duration-300 group"
                >
                  <div className="flex flex-col items-center justify-center text-center">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all duration-300">
                      <MdArrowForward className="text-2xl text-primary group-hover:text-white transition-all duration-300" />
                    </div>

                    <h3 className="mt-4 text-lg font-semibold text-gray-800 group-hover:text-primary transition-all duration-300">
                      View All
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      Explore all Hyundai images
                    </p>
                  </div>
                </div>
              );
            }

            // Normal Card
            return <ImagesCard key={item.id} car={item} />;
          }}
        />
      </div>
    </section>
  );
};

export default BrandvehicleImages;
