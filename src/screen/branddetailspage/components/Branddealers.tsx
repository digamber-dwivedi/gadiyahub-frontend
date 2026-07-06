// AllDealersCard.tsx
"use client";
import React, { useRef } from "react";
import { IoIosArrowForward } from "react-icons/io";

import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";
import { dealers } from "@/screen/model-detailsV2/dealers-page/data/Dealersdata";
import DealerSectionHeader from "@/screen/model-detailsV2/dealers-page/common/DealerSectionHeader";
import BrandDealercard from "./BrandDealercard";

const SHOW_VIEW_ALL_THRESHOLD = 6;

const AllDealersCard = () => {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const dealersWithViewAll =
    dealers.length > SHOW_VIEW_ALL_THRESHOLD
      ? [...dealers, { isViewAll: true } as any]
      : [...dealers];

  return (
    <section
      id="dealers"
      className="bg-white p-[16px_12px] md:p-4 xl:p-5 rounded-lg md:rounded-xl drop-shadow-sm"
    >
      <div className="relative">
        {/* Header + Nav Arrows */}
        <div className="flex items-center justify-between ">
          <DealerSectionHeader
            title="Hyundai Dealer in Popular City"
            description=""
          />

          <div className="w-full flex items-center justify-between gap-2 sm:gap-3 absolute z-8 top-[50%]">
            <button
              ref={prevRef}
              type="button"
              className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-primary flex items-center justify-center cursor-pointer disabled:opacity-40 drop-shadow"
            >
              <IoIosArrowForward className="text-lg sm:text-xl text-white rotate-180" />
            </button>

            <button
              ref={nextRef}
              type="button"
              className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-primary flex items-center justify-center cursor-pointer disabled:opacity-40 drop-shadow"
            >
              <IoIosArrowForward className="text-lg sm:text-xl text-white" />
            </button>
          </div>
        </div>

        {/* Swiper */}
        <div className="mt-2">
          <CustomEmblaSwiper
            data={dealersWithViewAll}
            navigation={false}
            prevRef={prevRef}
            nextRef={nextRef}
            renderSlide={(item) => <BrandDealercard dealer={item} />}
          />
        </div>
      </div>
    </section>
  );
};

export default AllDealersCard;
