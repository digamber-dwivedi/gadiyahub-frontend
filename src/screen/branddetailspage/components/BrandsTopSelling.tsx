"use client";

import React, { useRef } from "react";
import BestSellerCard from "./BestSellerCard";
import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";
import { bestSellerData } from "../data/brandData";

const BrandsTopSelling = () => {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  return (
    <section className="bg-[#F3F4F5] rounded-xl drop-shadow-sm p-[16px_12px] md:p-[20px_16px]">
      <h2 className="text-xl xl:text-2xl font-semibold leading-[140%] mb-4 w-full">
        Top<span className="text-primary"> Selling Variants</span>
      </h2>

      {/* Swiper */}
      <div className="mt-2">
        <CustomEmblaSwiper
          data={bestSellerData}
          navigation={false}
          prevRef={prevRef}
          nextRef={nextRef}
          renderSlide={(item) => <BestSellerCard key={item.id} item={item} />}
        />
      </div>
    </section>
  );
};

export default BrandsTopSelling;
