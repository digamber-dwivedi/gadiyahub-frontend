"use client";

import React from "react";
import RcBanner from "./RcBanner";
import RcHead from "./RcHead";
import FaqSection from "@/screen/vehicle_loan/components/FaqSection";
import { faqData } from "@/screen/vehicle_loan/constants/faqData";
import DocumentsForRC from "./DocumentsForRC";
import InsuranceInfoAndForm from "./InsuranceInfoAndForm";
import RoadTaxByState from "./RoadTaxByState";
import TemporaryRC from "./TemporaryRC";
import TipsSection from "../common/TipsSection";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import RegistrationImportance from "./RegistrationImportance";

const RcMain = () => {
  const tipsArray = [
    "Always keep a copy of Form 21 & 22 safe.",
    "Check the engine number and chassis number on the dealer invoice.",
    "Get your permanent registration done before the temporary one expires.",
    "Apply for HSRP registration on time.",
    "Activate FASTag registration at the same time.",
  ];

  const { data, isLoading } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.VEHICLE_REGISTRATION,
  });
  const sectionsMap = createSectionMap(data?.data?.sections);

  return (
    <>
      <RcBanner images={sectionsMap["banner"] || []} isLoading={isLoading} />
      <RcHead
        isLoading={isLoading}
        images={sectionsMap["Vehicle Registration"] || []}
      />
      <RegistrationImportance
        isLoading={isLoading}
        images={sectionsMap["Why Vehicle Registration "] || []}
      />
      <DocumentsForRC />
      <InsuranceInfoAndForm />
      <RoadTaxByState />
      <TemporaryRC />
      <TipsSection
        tips={tipsArray}
        isLoading={isLoading}
        images={sectionsMap["Useful Tips"] || []}
      />
      <FaqSection faqs={faqData} />
    </>
  );
};

export default RcMain;
