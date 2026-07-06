"use client";

import Image from "next/image";
import "swiper/css";
import React from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { SliderProps } from "../type";

const ContinuousSlider = ({
  items,
  reverse,
  slidesPerView,
  cardType,
  isLoading,
}: SliderProps) => {
  return (
    <Swiper
      modules={[Autoplay]}
      loop
      speed={5000}
      autoplay={{
        delay: 0,
        disableOnInteraction: false,
        reverseDirection: reverse,
      }}
      slidesPerView={slidesPerView || 4}
      breakpoints={
        slidesPerView === "auto"
          ? {}
          : {
              320: { slidesPerView: 2 },
              640: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }
      }
      className="continuous-swiper mb-6"
      onSwiper={(swiper) => {
        swiper.autoplay.start();
      }}
    >
      {items.map((item, idx) => (
        <SwiperSlide
          key={idx}
          className={cardType === "company" ? "!w-auto" : ""}
        >
          {cardType === "bank" ? (
            <div className="flex flex-col items-center bg-white border border-[#B5B5B5] hover:border-primary rounded-xl p-2 sm:p-4 shadow hover:shadow-lg transition-all min-h-[100px] sm:min-h-[200px] justify-center ml-5">
              {isLoading ? (
                <div>
                  <div className="bg-gray-300 w-24 h-10 sm:w-40 sm:h-16 rounded-md mb-2"></div>
                  <div className="bg-gray-300 w-16 h-4 sm:w-24 sm:h-5 rounded text-center"></div>
                </div>
              ) : (
                <>
                  <div className="relative w-24 h-10 sm:w-40 sm:h-16">
                    <Image
                      src={item.logo || ""}
                      alt={item.name}
                      fill
                      className="object-contain"
                      quality={100}
                      sizes="(max-width: 640px) 96px, (max-width: 1024px) 160px, 200px"
                    />
                  </div>
                  <p className="text-center text-xs sm:text-sm font-medium mt-2">
                    {item.name}
                  </p>
                </>
              )}
            </div>
          ) : (
            <div className="flex items-center bg-white border border-[#0000001A] hover:border-primary rounded-full h-fit px-3 sm:px-6 py-3 shadow-[#0000001A] hover:shadow-lg transition-all whitespace-nowrap ml-4">
              <p className="text-sm font-medium">{item.name}</p>
            </div>
          )}
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default ContinuousSlider;
