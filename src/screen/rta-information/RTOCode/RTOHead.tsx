"use client";

import { useState } from "react";
import { SectionWrapper } from "@/components/comman";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import RTOFilters from "./components/RTOFilters";
import RTOList from "./components/RTOList";
import RTOModal from "./components/RTOModal";
import { RTOData } from "../type";

export const rtoData: RTOData = {
  Haryana: [
    {
      code: "HR-1",
      city: "Ambala",
      address: "Ambala Cantt, Haryana 133001",
      phone: "0171-123456",
      email: "ambala.rto@example.com",
      image: "/assets/ic_rta/speedlimit.png",
    },
    {
      code: "HR-2",
      city: "Yamuna Nagar",
      address: "Yamuna Nagar, Haryana 135001",
      phone: "01732-654321",
      email: "yamunanagar.rto@example.com",
      image: "/assets/ic_rta/speedlimit.png",
    },
  ],
  Delhi: [
    {
      code: "DL-1",
      city: "Mall Road",
      address: "Mall Road, New Delhi 110001",
      phone: "011-987654",
      email: "mallroad.rto@example.com",
      image: "/assets/ic_rta/speedlimit.png",
    },
  ],
};

export default function RTOHead() {
  const [code, setCode] = useState("");
  const [state, setState] = useState("");
  const [selectedRTO, setSelectedRTO] = useState<any>(null);

  const selectedRTOs = rtoData[state as keyof typeof rtoData] || [];
  const detailedRTO = selectedRTOs.find((rto) => rto.code === code) || null;

  const handleSearch = () => {
    if (detailedRTO) setSelectedRTO(detailedRTO);
  };

  const { data } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.RTO_CODE,
  });
  const sectionsMap = createSectionMap(data?.data?.sections);
  const headerImage = sectionsMap["RTO Codes"]?.[0]?.url;

  return (
    <>
      {/* Header Section */}
      <SectionWrapper className="mx-auto bg-[linear-gradient(180deg,_#FBFCFF_0%,_#E5F0FF_100%)] rounded-2xl flex flex-col-reverse lg:flex-row items-center gap-8">
        <div className="flex-1">
          <h2 className="text-lg md:text-xl lg:text-2xl xl:text-4xl font-semibold text-transparent bg-gradient-to-r from-primary to-secondary bg-clip-text mb-3">
            👉 RTO Codes of {state || "Haryana"} – City Wise List
          </h2>
          <h4 className="text-primary font-medium mb-2">◆ Introduction</h4>
          <p className="text-gray-600 leading-relaxed max-sm:text-sm mb-4">
            Every city in {state || "Haryana"} has its own RTO code, which is
            used for vehicle registration, ownership transfer, NOC issuance, and
            tax payments.
          </p>

          <p className="font-semibold mb-3 text-primary">
            Select your state to view its RTO codes
          </p>
          <RTOFilters
            state={state}
            code={code}
            setState={setState}
            setCode={setCode}
            selectedRTOs={selectedRTOs}
            rtoData={rtoData}
            onSearch={handleSearch}
          />
        </div>

        {/* Right Section */}
        <div className="flex-1 flex justify-center">
          {headerImage && (
            <img
              src={headerImage}
              alt="RTO Illustration"
              className="w-full max-lg:max-w-[400px]"
            />
          )}
        </div>
      </SectionWrapper>

      {/* RTO List */}
      {state && (
        <RTOList
          state={state}
          selectedRTOs={selectedRTOs}
          onSelect={setSelectedRTO}
        />
      )}

      {/* Modal */}
      <RTOModal
        rto={selectedRTO}
        state={state}
        onClose={() => setSelectedRTO(null)}
      />
    </>
  );
}
