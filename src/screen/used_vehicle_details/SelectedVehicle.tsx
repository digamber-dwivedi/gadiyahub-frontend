"use client";
import React, { useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { SectionWrapper } from "@/components/comman";
import {
  filterVehicleItem,
  PremiumDealerRequest,
} from "@/redux/services/used_vehicle/types";
import { usePermiumDealerVehicle } from "@/redux/services/used_vehicle/query";
import SponsoredCarCard from "@/components/ui/cards/SponsoredCarCard";
import UsedCardSkeleton from "./skeletons/UsedCardSkeleton";

const makeRequestBody = (
  partial?: Partial<PremiumDealerRequest["filters"]>
): PremiumDealerRequest => ({
  filters: {
    pageNo: partial?.pageNo ?? 1,
    pageSize: partial?.pageSize ?? 10,
  },
});

const SelectedVehicle: React.FC = () => {
  const reqBody = useMemo(
    () => makeRequestBody({ pageNo: 1, pageSize: 10 }),
    []
  );
  const { data, isLoading, isError } = usePermiumDealerVehicle(reqBody);
  const vehicles: filterVehicleItem[] = data?.data ?? [];

  return (
    <SectionWrapper className="bg-gradient-to-b from-primary/60 to-primary/40 text-white rounded-xl p-4 mb-8">
      <div className="mb-6">
        <h2 className="text-xl font-extrabold tracking-wide text-white relative inline-block">
          <span className="relative z-10">Selected Vehicles</span>
          <span className="absolute -bottom-1 left-0 w-full h-1 bg-white/30 z-0 rounded"></span>
        </h2>
      </div>

      {isError ? (
        <div className="text-white">Error loading vehicles.</div>
      ) : (
        <Swiper
          spaceBetween={16}
          breakpoints={{
            320: { slidesPerView: 1.1 },
            480: { slidesPerView: 1.5 },
            640: { slidesPerView: 2.2 },
            768: { slidesPerView: 2.5 },
            1024: { slidesPerView: 3.5 },
            1280: { slidesPerView: 4.5 },
          }}
        >
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <SwiperSlide key={`skeleton-${i}`}>
                  <UsedCardSkeleton />
                </SwiperSlide>
              ))
            : vehicles.map((v: filterVehicleItem, idx: number) => (
                <SwiperSlide key={v.id ?? idx}>
                  <SponsoredCarCard vehicle={v} />
                </SwiperSlide>
              ))}
        </Swiper>
      )}
    </SectionWrapper>
  );
};

export default SelectedVehicle;
