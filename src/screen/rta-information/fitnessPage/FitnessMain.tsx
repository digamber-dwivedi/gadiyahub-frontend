"use client";

import React from "react";
import VehicleFitnessInfo from "./VehicleFitnessInfo";
import VehiclesRequireFitness from "./VehiclesRequireFitness";
import FitnessCompulsory from "./FitnessCompulsory";
import InfoSection from "../common/InfoSection";
import FixedBackgroundInfo from "../common/FixedBackgroundInfo";
import FaqSection from "@/screen/vehicle_loan/components/FaqSection";
import { faqData } from "@/screen/vehicle_loan/constants/faqData";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import { documentsList, validityData, feeData } from "../constants/fitnessData";

const FitnessMain = () => {
  const { data, isLoading } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.VEHICLE_FITNESS,
  });
  const sectionsMap = createSectionMap(data?.data?.sections);

  return (
    <>
      <VehicleFitnessInfo />
      <VehiclesRequireFitness />
      <FitnessCompulsory
        isLoading={isLoading}
        images={sectionsMap["Fitness Certificate Compulsory"] || []}
      />
      <InfoSection
        items={documentsList}
        isLoading={isLoading}
        images={sectionsMap["Documents Required"] || []}
      />
      <FixedBackgroundInfo
        isLoading={isLoading}
        cards={[validityData, feeData]}
        images={sectionsMap["Fitness Certificate bg Image"] || []}
      />
      <FaqSection faqs={faqData} />
    </>
  );
};

export default FitnessMain;
