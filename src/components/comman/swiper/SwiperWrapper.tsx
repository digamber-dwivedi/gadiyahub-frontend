"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Virtual } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function SwiperWrapper({
  children,
}: {
  children: (components: {
    Swiper: typeof Swiper;
    SwiperSlide: typeof SwiperSlide;
    Navigation: typeof Navigation;
    Pagination: typeof Pagination;
    Virtual: typeof Virtual;
  }) => React.ReactNode;
}) {
  return <>{children({ Swiper, SwiperSlide, Navigation, Pagination, Virtual })}</>;
}
