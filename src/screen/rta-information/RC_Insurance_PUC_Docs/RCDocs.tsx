"use client";

import React from "react";
import HPInfo from "../common/HPInfo";
import Docs from "../common/Docs";
import FaqSection from "@/screen/vehicle_loan/components/FaqSection";
import { faqData } from "@/screen/vehicle_loan/constants/faqData";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import { docsData } from "../constants/RCDocs";

const RCDocs: React.FC = () => {
  const { data: staticData } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.RC_DETAILS,
  });

  const sectionsMap = createSectionMap(staticData?.data?.sections);

  return (
    <>
      <HPInfo
        title="What is a Vehicle RC?"
        introPoints={[
          "RC (Registration Certificate) is a legal document that proves your vehicle is officially registered with the RTO. It contains all details about the vehicle and its owner, which are necessary for traffic rules and verification purposes.",
        ]}
        whenRequiredPoints={[
          "Proof of vehicle ownership",
          "Includes tax, insurance & fitness details",
          "Mandatory for driving on Indian roads",
          "Required for resale, transfer & loan process",
        ]}
        images={sectionsMap["RC Details"] || []}
      />
      <Docs
        title={docsData.title}
        description={docsData.description}
        sections={docsData.sections}
        image1={sectionsMap["RC Card Details"]?.[0]?.url || ""}
        image2={sectionsMap["RC Card Details"]?.[1]?.url || ""}
        image3={sectionsMap["RC Card Details"]?.[2]?.url || ""}
      />
      <FaqSection faqs={faqData} />
    </>
  );
};

export default RCDocs;
