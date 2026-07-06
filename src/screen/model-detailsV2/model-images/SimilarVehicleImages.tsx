"use client";

import React, { useRef } from "react";
import { MdArrowForward } from "react-icons/md";

import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";
import ImagesCard from "@/screen/branddetailspage/components/ImagesCard";

import type { V2SimilarVehicleImageCard } from "@/v2/domains/newVehicle/mappers/mapGallery";
import type { ImagesCardType } from "@/screen/branddetailspage/types/brandType";

type ViewAllSentinel = { id: string; isViewAll: true };
type SlideItem = ImagesCardType | ViewAllSentinel;

interface SimilarVehicleImagesProps {
  /** Mapped similar vehicle image cards from the API response */
  items: V2SimilarVehicleImageCard[];
}

const SimilarVehicleImages = ({ items }: SimilarVehicleImagesProps) => {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  if (!items.length) return null;

  // Map V2SimilarVehicleImageCard → ImagesCardType expected by ImagesCard
  const cardData: ImagesCardType[] = items.map((item) => ({
    id: item.id,
    name: item.name,
    totalImages: item.totalImages,
    thumbnail: item.thumbnailImage,
    slug: `/${item.slug}/images`,
    categories: [
      { id: 1, title: "Exterior", image: item.exteriorImage },
      { id: 2, title: "Interior", image: item.interiorImage },
    ],
  }));

  // Append a "View All" sentinel card at the end
  const slidesData: SlideItem[] = [
    ...cardData,
    { id: "view-all", isViewAll: true as const },
  ];

  return (
    <section className="space-y-5 sm:space-y-6 px-3 2xl:px-0">
      <div className="flex max-sm:flex-col justify-between sm:items-center gap-3">
        <div>
          <h2 className="text-xl xl:text-2xl font-semibold leading-[140%] w-full">
            Similar vehicles <span className="text-primary">Images</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-[140%]">
            Explore the latest images of similar vehicles
          </p>
        </div>
      </div>

      <div className="mt-2">
        <CustomEmblaSwiper
          data={slidesData}
          navigation={false}
          prevRef={prevRef}
          nextRef={nextRef}
          renderSlide={(item: SlideItem) => {
            // View All sentinel card
            if ("isViewAll" in item) {
              return (
                <div className="h-full w-full min-w-[262px] sm:min-w-[367px] rounded-2xl border border-primary border-dashed bg-white flex items-center justify-center cursor-pointer hover:bg-primary/5 transition-all duration-300 group">
                  <div className="flex flex-col items-center justify-center text-center p-6">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all duration-300">
                      <MdArrowForward className="text-2xl text-primary group-hover:text-white transition-all duration-300" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-gray-800 group-hover:text-primary transition-all duration-300">
                      View All
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Explore all similar vehicle images
                    </p>
                  </div>
                </div>
              );
            }

            // Normal vehicle image card — reuse existing ImagesCard
            return (
              <ImagesCard
                key={(item as ImagesCardType).id}
                car={item as ImagesCardType}
                onOpenGallery={() => {}}
              />
            );
          }}
        />
      </div>
    </section>
  );
};

export default SimilarVehicleImages;
