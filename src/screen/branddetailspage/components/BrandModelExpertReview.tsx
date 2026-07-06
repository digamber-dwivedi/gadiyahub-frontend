"use client";

import React, { useRef } from "react";
import ModelReviwCard from "./ModelReviwCard";
import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";
import { modelReviewData } from "../data/brandData";

const BrandModelExpertReview = () => {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  return (
    <section className="bg-[#F3F4F5] rounded-xl drop-shadow-sm p-[16px_8px] md:p-[20px_16px]">
      {/* Heading + Navigation */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <h2 className="text-xl xl:text-2xl font-semibold leading-[140%] w-full">
          Hyundai Models<span className="text-primary"> Expert Review</span>
        </h2>
      </div>

      {/* Swiper */}
      <div className="mt-2">
        <CustomEmblaSwiper
          data={modelReviewData}
          navigation={true}
          prevRef={prevRef}
          nextRef={nextRef}
          renderSlide={(item) => <ModelReviwCard key={item.id} item={item} />}
        />
      </div>
    </section>
  );
};

export default BrandModelExpertReview;
