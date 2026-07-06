"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Cautionary from "./components/Cautionary";
import Mandatory from "./components/Mandatory";
import TrafficSignal from "./components/TrafficSignal";
import SafetySections from "./components/SafetySections";
import RideTravelSafety from "./components/RideTravelSafety";
import HelplineTable from "./components/HelplineTable";
import MilestoneSection from "./components/MilestoneSection";
import MythFactSection from "./components/MythFactSection";
import SpeedLimitSection from "./components/SpeedLimitSection";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { useStaticPagePlacement } from "@/redux/services/content";
import { createSectionMap } from "@/shared/utils/createSectionMap";

const TrafficRules = () => {
  const { data: staticPageData } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.TRAFFIC_RULES_BANNER,
  });

  const sectionsMap = createSectionMap(staticPageData?.data?.sections);
  const bannerImages = sectionsMap["Traffic Rules Banner"] || [];

  const { data } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.SAFETY_SECTIONS,
  });
  const sectionsMaps = createSectionMap(data?.data?.sections);

  return (
    <div className="my-4">
      <Swiper
        modules={[Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        spaceBetween={20}
        slidesPerView={1}
        className="rounded-xl overflow-hidden shadow"
      >
        {bannerImages.map((img, index) => (
          <SwiperSlide key={index}>
            <img
              src={img?.url}
              alt={`Traffic rule slide ${index + 1}`}
              className="w-full object-cover rounded-xl"
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <SafetySections images={sectionsMaps["Road Safety Sections"] || []} />
      <RideTravelSafety images={sectionsMaps["Safety Tips"] || []} />
      <HelplineTable />
      <Cautionary />
      <MilestoneSection />
      <Mandatory />
      <MythFactSection />
      <SpeedLimitSection />
      <TrafficSignal />
    </div>
  );
};

export default TrafficRules;
