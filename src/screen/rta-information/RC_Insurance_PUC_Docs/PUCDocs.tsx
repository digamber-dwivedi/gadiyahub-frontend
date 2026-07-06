"use client";

import React from "react";
import HPInfo from "../common/HPInfo";
import Docs from "../common/Docs";
import FaqSection from "@/screen/vehicle_loan/components/FaqSection";
import { faqData } from "@/screen/vehicle_loan/constants/faqData";
import { PUCDocsData } from "../constants/PUCDocsData";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";

const PUCDocs = () => {
  const { data: staticData } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.PUC_CERTIFICATE_DETAILS,
  });

  const sectionsMap = createSectionMap(staticData?.data?.sections);

  return (
    <>
      <HPInfo
        title="Pollution Under Control (PUC) Certificate"
        introPoints={[
          "A PUC Certificate is a legal document that shows your vehicle’s exhaust emissions are within the Government’s prescribed norms. This certificate is mandatory under the rules of the Ministry of Road Transport and Highways (MoRTH) and the Central Pollution Control Board (CPCB).",
        ]}
        whenRequiredPoints={[
          "Every vehicle owner must obtain a PUC certificate.",
          "After the vehicle’s emission test, a report is provided.",
          "PUC validity is fixed (for new vehicles – 1 year, later – every 3 to 6 months).",
          "Without a certificate, you may be fined, and insurance claims may also get rejected.",
        ]}
      images={sectionsMap["Pollution Under Control "] || []}
        whenRequiredHeading=""
      />
      <Docs
        title={PUCDocsData.title}
        description={PUCDocsData.description}
        sections={PUCDocsData.sections}
        image1={sectionsMap["Parts of PUC Certificate"]?.[0]?.url || ""}
        image2={sectionsMap["Parts of PUC Certificate"]?.[1]?.url || ""}
        image3={sectionsMap["Parts of PUC Certificate"]?.[2]?.url || ""}
      />
      <FaqSection faqs={faqData} />
    </>
  );
};

export default PUCDocs;
