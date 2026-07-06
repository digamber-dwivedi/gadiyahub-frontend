"use client";

import React from "react";
import HPInfo from "../common/HPInfo";
import Docs from "../common/Docs";
import FaqSection from "@/screen/vehicle_loan/components/FaqSection";
import { faqData } from "@/screen/vehicle_loan/constants/faqData";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import { insuranceDocsData } from "../constants/InsuranceDocs";

const InsuranceDocs = () => {
  const { data: staticData } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.INSURANCE_DETAILS,
  });

  const sectionsMap = createSectionMap(staticData?.data?.sections);

  return (
    <>
      <HPInfo
        title="Vehicle Insurance"
        introPoints={[
          "Vehicle Insurance is a legal and financial protection plan that covers you against accidents, damages, theft, and third-party liability. It is mandatory for every vehicle owner and is an important part of responsible driving on the road.",
        ]}
        whenRequiredPoints={[
          "Covers financial loss at the time of an accident.",
          "Handles legal liability for third-party damage or injury.",
          "Provides compensation for vehicle theft or natural calamities (flood, fire, earthquake).",
          "Driving without insurance is a punishable offence.",
        ]}
        images={sectionsMap["Vehicle Insurance"] || []}
        whenRequiredHeading="🔹 Why Vehicle Insurance is Important"
      />
      <Docs
        title={insuranceDocsData.title}
        description={insuranceDocsData.description}
        sections={insuranceDocsData.sections}
        image1={sectionsMap["Parts of Vehicle Insurance"]?.[0]?.url || ""}
        image2={sectionsMap["Parts of Vehicle Insurance"]?.[1]?.url || ""}
        image3={sectionsMap["Parts of Vehicle Insurance"]?.[2]?.url || ""}
      />
      <FaqSection faqs={faqData} />
    </>
  );
};

export default InsuranceDocs;
