"use client";

import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { LuArrowBigLeftDash, LuArrowBigRightDash } from "react-icons/lu";

type CustomEmblaSwiperProps<T> = {
  data: T[];
  renderSlide: (item: T, index: number) => React.ReactNode;
  prevRef?: React.RefObject<HTMLButtonElement | null>;
  nextRef?: React.RefObject<HTMLButtonElement | null>;
  navigation?: boolean;
  initialIndex?: number;
  extraSlide?: React.ReactNode;
};

function CustomEmblaSwiper<T>({
  data,
  renderSlide,
  prevRef,
  nextRef,
  navigation = true,
  initialIndex = 0,
  extraSlide,
}: CustomEmblaSwiperProps<T>) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: false,
  });

  const [prevDisabled, setPrevDisabled] = useState(true);
  const [nextDisabled, setNextDisabled] = useState(false);
  const updateButtons = useCallback(() => {
    if (!emblaApi) return;

    setPrevDisabled(!emblaApi.canScrollPrev());
    setNextDisabled(!emblaApi.canScrollNext());
  }, [emblaApi]);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  // ✅ FIX: initial index properly apply
  useEffect(() => {
    if (!emblaApi) return;

    const timer = setTimeout(() => {
      emblaApi.scrollTo(initialIndex);
    }, 0);

    return () => clearTimeout(timer);
  }, [emblaApi, initialIndex]);

  // attach events
  useEffect(() => {
    if (!emblaApi) return;

    updateButtons();
    emblaApi.on("select", updateButtons);
    emblaApi.on("reInit", updateButtons);
  }, [emblaApi, updateButtons]);

  // external navigation
  useEffect(() => {
    if (!emblaApi) return;

    const prev = prevRef?.current;
    const next = nextRef?.current;

    if (prev) prev.onclick = scrollPrev;
    if (next) next.onclick = scrollNext;

    if (prev) prev.disabled = prevDisabled;
    if (next) next.disabled = nextDisabled;
  }, [
    emblaApi,
    prevRef,
    nextRef,
    scrollPrev,
    scrollNext,
    prevDisabled,
    nextDisabled,
  ]);

  return (
    <div className="relative w-full">
      {/* Internal Navigation */}
      {navigation && !prevRef && !nextRef && (
        <div className="hidden md:block">
          <button
            onClick={scrollPrev}
            disabled={prevDisabled}
            className="absolute z-10 left-2 top-1/2 -translate-y-1/2 bg-[#20569C] text-white w-8 h-8 flex items-center justify-center rounded-full disabled:opacity-40"
          >
            <LuArrowBigLeftDash size={20} />
          </button>

          <button
            onClick={scrollNext}
            disabled={nextDisabled}
            className="absolute z-10 right-2 top-1/2 -translate-y-1/2 bg-[#20569C] text-white w-8 h-8 flex items-center justify-center rounded-full disabled:opacity-40"
          >
            <LuArrowBigRightDash size={20} />
          </button>
        </div>
      )}

      {/* Slider */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4 max-md:gap-3 py-2">
          {data.map((item, index) => (
            <div key={index} className=" flex-[0_0_auto]">
              {renderSlide(item, index)}
            </div>
          ))}

          {/*  Extra slide at the end */}
          {extraSlide && <div className="flex-[0_0_auto]">{extraSlide}</div>}
        </div>
      </div>
    </div>
  );
}

export default CustomEmblaSwiper;
