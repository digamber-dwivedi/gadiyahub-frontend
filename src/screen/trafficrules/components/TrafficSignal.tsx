"use client";

import React from "react";
import { SectionHeading } from "@/components/ui/heading";
import { useStaticPagePlacement } from "@/redux/services/content";
import { texts } from "@/shared/ui-texts/texts";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import { guardSignals, trafficSignals } from "../constant/TrafficSignal";

const TrafficSignal = () => {
  const { trafficRule } = texts;

  const { data: staticPageData } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.TRAFFIC_SIGNAL,
  });

  const sectionsMap = createSectionMap(staticPageData?.data?.sections);
  const trafficSignalImages = sectionsMap["Traffic Signal"] || [];
  const guardSignalImages = sectionsMap["Traffic Guard Signals"] || [];

  return (
    <div className="my-10 px-4 max-w-7xl mx-auto">
      <SectionHeading
        subtitle={trafficRule.trafficSignalSubtitle}
        title={trafficRule.trafficSignalTitle}
        align="center"
        showUnderline
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
        {trafficSignals.map((signal, idx) => (
          <div
            key={signal.id}
            className="card bg-white border rounded-xl shadow hover:shadow-lg hover:border-primary group transition"
          >
            <figure className="px-4 pt-4">
              <img
                src={trafficSignalImages[idx]?.url || signal.image}
                alt={trafficSignalImages[idx]?.altText || signal.name}
                className="h-40 object-contain"
              />
            </figure>
            <div className="card-body items-start text-left">
              <h3 className="card-title text-sm font-bold text-gray-800 group-hover:text-primary">
                {signal.name}
              </h3>
              <p className="text-sm text-gray-700 whitespace-pre-line">
                {signal.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* GUARD SIGNALS */}
      <SectionHeading
        subtitle={trafficRule.guardSignalSubtitle}
        title={trafficRule.guardSignalTitle}
        align="center"
        showUnderline
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {guardSignals.map((signal, idx) => (
          <div
            key={signal.id}
            className="card bg-white border rounded-xl shadow hover:shadow-lg hover:border-primary group transition"
          >
            <figure className="px-4 pt-4">
              <img
                src={guardSignalImages[idx]?.url || signal.image}
                alt={
                  guardSignalImages[idx]?.altText || `Guard Signal ${signal.id}`
                }
                className="h-52 object-contain"
              />
            </figure>
            <div className="card-body items-center text-center">
              <p className="text-sm text-gray-700">{signal.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrafficSignal;
