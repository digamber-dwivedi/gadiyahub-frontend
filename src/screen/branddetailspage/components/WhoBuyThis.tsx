"use client";
import React from "react";
import { whoBuyCardData, whoBuyThisData } from "../data/brandData";
import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";
import WhoBuySwiperCard from "./WhoBuySwiperCard";

const WhoBuyThis = () => {
  return (
    <section className="flex flex-col lg:flex-row gap-6 md:gap-12 xl:gap-16 px-3 2xl:px-0">
      <div className="space-y-3 sm:space-y-5 md:space-y-6 w-full max-w-[768px]">
        {/* heading and content */}
        <h2 className="text-lg sm:text-xl xl:text-2xl font-semibold leading-[140%]">
          Who Should Buy <span className="text-primary">Hyundai</span> Cars?
        </h2>

        <div className="space-y-3 md:space-y-4">
          {whoBuyThisData.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.id} className="flex items-start gap-2 md:gap-3">
                <span>
                  <Icon className="text-primary text-2xl pt-1" />
                </span>

                <div>
                  <h4 className="text-sm sm:text-base font-semibold leading-[140%]">
                    {item.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-black/80 leading-[140%]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-2">
        <CustomEmblaSwiper
          data={whoBuyCardData}
          navigation={false}
          renderSlide={(card) => <WhoBuySwiperCard key={card.id} {...card} />}
        />
      </div>
    </section>
  );
};

export default WhoBuyThis;
