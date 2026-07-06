"use client";

import React from "react";
import DrivingLicenseInfo from "./DrivingLicenseInfo";
import LicenseTypes from "./LicenseTypes";
import DocumentRequired from "./DocumentRequired";
import LicenseRenewalSection from "./LicenseRenewalSection";
import { faqData } from "@/screen/vehicle_loan/constants/faqData";
import FaqSection from "@/screen/vehicle_loan/components/FaqSection";
import RenewalLicense from "./RenewalLicense";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";

const DLMain = () => {
  const { data, isLoading } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.DRIVING_LICENSE,
  });
  const sectionsMap = createSectionMap(data?.data?.sections);

  return (
    <>
      <DrivingLicenseInfo
        isLoading={isLoading}
        images={sectionsMap["Driving License Important"] || []}
      />
      <LicenseTypes />
      <DocumentRequired />
      <LicenseRenewalSection
        isLoading={isLoading}
        images={sectionsMap["Driving License Essential"] || []}
      />
      <RenewalLicense
        isLoading={isLoading}
        images={sectionsMap["Driving License"] || []}
      />
      <FaqSection faqs={faqData} />
    </>
  );
};

export default DLMain;
