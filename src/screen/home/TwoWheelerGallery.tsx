import { SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import { texts } from "@/shared";
import React from "react";

const TwoWheelerGallery = () => {
  const { galleryTitle, gallerySubtitle } = texts.home.sections.exploration;

  return (
    <SectionWrapper>
      <SectionHeading
        title={galleryTitle}
        subtitle={gallerySubtitle}
        titleAs="h2" // ✅ same level section
        subtitleAs="p"
      />
    </SectionWrapper>
  );
};

export default TwoWheelerGallery;
