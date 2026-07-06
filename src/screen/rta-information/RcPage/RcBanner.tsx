"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import { imagesProps } from "../type";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";

const RcBanner: React.FC<imagesProps> = ({ images, isLoading }) => {
  const { data: staticPageData, isLoading: mobileLoading } =
    useStaticPagePlacement({
      pagekey: STATIC_PAGE_KEY.HOME_PAGE,
    });

  const sectionsMap = createSectionMap(staticPageData?.data?.sections);
  const mobileBannerImages = sectionsMap["Mobile Banner"] || [];

  const BannerSkeleton = ({ height }: { height: string }) => (
    <div
      className={`w-full ${height} bg-gray-200 animate-pulse rounded-xl`}
    ></div>
  );

  return (
    <>
      {/* ✅ Desktop Banner Slider */}
      <section className="hidden lg:block relative w-full h-[400px] lg:h-[500px]">
        {isLoading ? (
          <BannerSkeleton height="h-[400px] lg:h-[500px]" />
        ) : (
          <Swiper
            modules={[Autoplay, Pagination, EffectFade]}
            spaceBetween={0}
            slidesPerView={1}
            effect="fade"
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="w-full h-full"
          >
            {images?.map((src, index) => (
              <SwiperSlide key={index}>
                <div
                  className="w-full h-[400px] lg:h-[500px] bg-center bg-cover"
                  style={{ backgroundImage: `url(${src?.url})` }}
                ></div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </section>

      {/* ✅ Mobile Swiper */}
      <div className="block lg:hidden px-2 py-3">
        {mobileLoading ? (
          <BannerSkeleton height="h-40" />
        ) : (
          <Swiper
            modules={[Autoplay, Pagination, EffectFade]}
            spaceBetween={10}
            slidesPerView={1}
            effect="fade"
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="h-auto"
          >
            {mobileBannerImages?.map((src, index) => (
              <SwiperSlide key={index}>
                <img
                  src={src?.url}
                  alt={`Extra Banner ${index + 1}`}
                  className="w-full h-full object-cover rounded-xl"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </>
  );
};

export default RcBanner;
