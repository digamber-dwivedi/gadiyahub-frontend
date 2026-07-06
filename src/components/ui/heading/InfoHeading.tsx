import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import React from "react";

interface InfoHeadingProps {
  heading: string;
  paragraph?: string;
}

const InfoHeading: React.FC<InfoHeadingProps> = ({ heading, paragraph }) => {
  const { data } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.FOOTER,
  });

  const sectionsMap = createSectionMap(data?.data?.sections);
  const bgImage = sectionsMap["Footer Image"] || [];

  return (
    <div
      className="bg-cover place-content-center mb-3 rounded-2xl px-10 sm:block hidden bg-no-repeat bg-center text-white h-[150px]"
      style={{
        backgroundImage: bgImage[0]?.url ? `url(${bgImage[0].url})` : "",
      }}
    >
      <p className="text-xl">GadiyaHub</p>
      <h1 className="text-3xl font-bold mb-4 mt-3 max-w-[500px]">{heading}</h1>
      {paragraph && <p className="text-sm">{paragraph}</p>}
    </div>
  );
};

export default InfoHeading;
