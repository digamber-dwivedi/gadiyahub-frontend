"use client";

import React, { useRef, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { SwiperOptions } from "swiper/types";
import { NewVehicleCardSkeleton } from "../../ui";
import { LuArrowBigLeftDash, LuArrowBigRightDash } from "react-icons/lu";

const SwiperBundle = dynamic(() => import("./SwiperWrapper"), { ssr: false });

type CustomSwiperProps<T> = {
  data: T[];
  renderSlide: (item: T, index: number) => React.ReactNode;
  breakpoints?: SwiperOptions["breakpoints"];
  spaceBetween?: number;
  loading?: boolean;
  loadingComponent?: React.ReactNode;
  prevRef?: React.RefObject<HTMLElement | null>;
  nextRef?: React.RefObject<HTMLElement | null>;
  initialSlide?: number;
  navigation?: boolean;
  pagination?: boolean;
  otherProps?: any;
};

const defaultBreakpoints: SwiperOptions["breakpoints"] = {
  320: { slidesPerView: 1.3 },
  640: { slidesPerView: 2.2 },
  768: { slidesPerView: 2.4 },
  1024: { slidesPerView: 3 },
  1280: { slidesPerView: 4.3 },
};

function CustomSwiper<T>({
  data = [],
  renderSlide,
  breakpoints = defaultBreakpoints,
  spaceBetween = 10,
  loading = false,
  loadingComponent,
  prevRef,
  nextRef,
  initialSlide = 0,
  navigation = false,
  pagination = false,
  otherProps,
}: CustomSwiperProps<T>) {
  const internalPrevRef = useRef<HTMLButtonElement>(null);
  const internalNextRef = useRef<HTMLButtonElement>(null);
  const swiperRef = useRef<any>(null);

  const finalPrevRef = prevRef ?? internalPrevRef;
  const finalNextRef = nextRef ?? internalNextRef;

  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);
  const [isNavReady, setIsNavReady] = useState(false);

  useEffect(() => {
    if (finalPrevRef.current && finalNextRef.current) {
      setIsNavReady(true);
    }
  }, [finalPrevRef.current, finalNextRef.current]);
  useEffect(() => {
    if (swiperRef.current && isNavReady) {
      swiperRef.current.params.navigation.prevEl = finalPrevRef.current;
      swiperRef.current.params.navigation.nextEl = finalNextRef.current;
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, [isNavReady]);

  return (
    <div className="relative">
      {/* Navigation Arrows Always Rendered */}
      {!loading && data.length > 0 && !prevRef && !nextRef && (
        <div className="max-md:hidden">
          <div className="absolute top-1/2 left-2 z-20 -translate-y-1/2">
            <button
              ref={internalPrevRef}
              className={`w-8 h-8  rounded-full bg-[#20569C] flex items-center justify-center cursor-pointer
                ${isAtStart ? "opacity-50" : "opacity-100"}`}
              aria-label="Previous Slide"
            >
              <LuArrowBigLeftDash size={20} className="text-white" />
            </button>
          </div>
          <div className="absolute top-1/2 right-2 z-20 -translate-y-1/2">
            <button
              ref={internalNextRef}
              className={`w-8 h-8  rounded-full bg-[#20569C] flex items-center justify-center cursor-pointer
                ${isAtEnd ? "opacity-50" : "opacity-100"}`}
              aria-label="Next Slide"
            >
              <LuArrowBigRightDash size={20} className="text-white" />
            </button>
          </div>
        </div>
      )}

      {/* Swiper Component */}
      <SwiperBundle>
        {({ Swiper, SwiperSlide, Navigation, Pagination, Virtual }) => (
          <Swiper
            modules={[Navigation, Pagination, Virtual]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              setIsAtStart(swiper.isBeginning);
              setIsAtEnd(swiper.isEnd);
            }}
            virtual
            navigation={
              navigation && isNavReady
                ? {
                    prevEl: finalPrevRef.current,
                    nextEl: finalNextRef.current,
                  }
                : false
            }
            pagination={pagination ? { clickable: true } : false}
            initialSlide={initialSlide}
            spaceBetween={spaceBetween}
            breakpoints={breakpoints || defaultBreakpoints}
            onSlideChange={(swiper) => {
              setIsAtStart(swiper.isBeginning);
              setIsAtEnd(swiper.isEnd);
            }}
            {...otherProps}
          >
            {loading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <SwiperSlide key={`skeleton-${i}`}>
                    {loadingComponent || <NewVehicleCardSkeleton />}
                  </SwiperSlide>
                ))
              : data.map((item, index) => (
                  <SwiperSlide className="" key={index}>
                    {renderSlide(item, index)}
                  </SwiperSlide>
                ))}
          </Swiper>
        )}
      </SwiperBundle>
    </div>
  );
}

export default CustomSwiper;
