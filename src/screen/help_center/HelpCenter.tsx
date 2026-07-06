"use client";
import { SectionWrapper } from "@/components/comman";
import { texts } from "@/shared/ui-texts/texts";
import React, { useEffect, useState } from "react";
import HelpCard from "./HelpCard";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";

const HelpCenter = () => {
  const {
    heading,
    whatsappNumber,
    whatsappMessage,
    emailAddress,
    emailSubject,
    emailBody,
    emailCardDescription,
    whatsappCardDescription,
    contactButton,
  } = texts.helpCenter;

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth <= 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const gmailLink = `https://mail.google.com/mail/?view=cm&to=${emailAddress}&su=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  const mailtoLink = `mailto:${emailAddress}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  const whatsappLink = `https://wa.me/919729075897?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const { data } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.HELP_CENTER,
  });

  const sectionsMap = createSectionMap(data?.data?.sections);
  const helpCenterImage = sectionsMap["Help Center Images"] || [];

  const bgImage = helpCenterImage.find((img) =>
    img.mediaKey.includes("Help Center Bg")
  )?.url;

  const emailImage = helpCenterImage.find((img) =>
    img.mediaKey.includes("Email Image")
  )?.url;

  const emailBg = helpCenterImage.find((img) =>
    img.mediaKey.includes("Email Bg")
  )?.url;

  const whatsappImage = helpCenterImage.find((img) =>
    img.mediaKey.includes("WhatsApp Image")
  )?.url;

  const whatsappBg = helpCenterImage.find((img) =>
    img.mediaKey.includes("WhatsApp Bg")
  )?.url;

  return (
    <SectionWrapper
      className="[background-size:100%_100%] place-content-center px-5 md:px-10 bg-no-repeat text-white min-h-[60vh] bg-[url(/assets/ic_account/help-center-bg.png)]"
      // style={{
      //   backgroundImage: bgImage ? `url(${bgImage})` : undefined,
      // }}
    >
      <h1 className="text-primary font-semibold text-xl md:text-3xl">
        {heading}
      </h1>

      <div className="flex md:flex-row flex-col max-w-[700px] gap-5 mt-7">
        <HelpCard
          icon={emailImage ?? ""}
          alt="email"
          contact={emailAddress}
          description={emailCardDescription}
          buttonColor="bg-[#0194F0]"
          backgroundImage={emailBg ?? ""}
          link={isMobile ? mailtoLink : gmailLink}
          buttonText={contactButton}
        />

        <HelpCard
          icon={whatsappImage ?? ""}
          alt="whatsapp"
          contact={whatsappNumber}
          description={whatsappCardDescription}
          buttonColor="bg-[#60D669]"
          backgroundImage={whatsappBg ?? ""}
          link={whatsappLink}
          buttonText={contactButton}
        />
      </div>
    </SectionWrapper>
  );
};

export default HelpCenter;
