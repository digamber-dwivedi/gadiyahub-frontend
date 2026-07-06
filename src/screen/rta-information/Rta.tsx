"use client";

import React from "react";
import HeaderHome from "./components/HeaderHome";
import RCInfo from "./components/RCInfo";
import WorkOfRTA from "./components/WorkOfRTA";
import RCInsurancePollution from "./components/RCInsurancePollution";
import RTOSection from "./components/RTOSection";
import HsrpInfo from "./components/HsrpInfo";
import HsrpFeatures from "./components/HsrpFeatures";
import FancyNumber from "./components/FancyNumber";
import FancyNumberProcess from "./components/FancyNumberProcess";
import FancyNumberFeeRange from "./components/FancyNumberFeeRange";
import FaqSection from "../vehicle_loan/components/FaqSection";
import { faqData } from "../vehicle_loan/constants/faqData";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";

const Rta = () => {
  const { data, isLoading } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.RTA_INFORMATION,
  });

  const sectionsMap = createSectionMap(data?.data?.sections);

  return (
    <>
      <HeaderHome />
      <RCInfo
        isLoading={isLoading}
        images={sectionsMap["RTA Understanding"] || []}
      />
      <WorkOfRTA />
      <RCInsurancePollution
        isLoading={isLoading}
        images={sectionsMap["Important Details"] || []}
      />
      <RTOSection images={sectionsMap["RTO Codes"] || []} />
      <HsrpInfo
        isLoading={isLoading}
        images={sectionsMap["High Security Registration Plate"] || []}
      />
      <HsrpFeatures
        isLoading={isLoading}
        images={sectionsMap["Features Of HSRP"] || []}
      />
      <FancyNumber
        isLoading={isLoading}
        images={sectionsMap["Fancy Number"] || []}
      />
      <FancyNumberProcess />
      <FancyNumberFeeRange
        isLoading={isLoading}
        images={sectionsMap["Fancy Number Fee Range"] || []}
      />
      <FaqSection faqs={faqData} />
    </>
  );
};

export default Rta;
