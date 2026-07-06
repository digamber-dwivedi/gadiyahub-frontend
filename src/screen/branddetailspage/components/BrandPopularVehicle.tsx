"use client";

import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";
import Image from "next/image";
import React, { useRef } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { hyundaiVehicles } from "../data/brandData";
import VehicleCard from "./PopularVehicleCard";

const BrandPopularVehicle = () => {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  return (
    <section className="w-full max-w-[1140px] mx-auto space-y-4 sm:space-y-5 -mt-[130px] sm:-mt-[150px] px-3">
      {/* Heading and arrows */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg sm:text-xl xl:text-2xl text-white font-semibold leading-[140%] inline-flex items-center gap-3">
          Popular Hyundai Cars{" "}
          <span className="bg-white h-[3px] w-[32px] sm:w-[50px]"></span>
        </h2>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* LEFT */}
          <button
            ref={prevRef}
            type="button"
            className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white flex items-center justify-center cursor-pointer disabled:opacity-40"
          >
            <IoIosArrowForward className="text-lg sm:text-xl  text-primary rotate-180" />
          </button>

          {/* RIGHT */}
          <button
            ref={nextRef}
            type="button"
            className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white flex items-center justify-center cursor-pointer disabled:opacity-40"
          >
            <IoIosArrowForward className="text-lg sm:text-xl  text-primary" />
          </button>
        </div>
      </div>

      {/* Swiper */}
      <CustomEmblaSwiper
        data={hyundaiVehicles}
        navigation={false}
        prevRef={prevRef}
        nextRef={nextRef}
        renderSlide={(vehicle) => <VehicleCard vehicle={vehicle} />}
      />
    </section>
  );
};

export default BrandPopularVehicle;
