import React from "react";
import { CardLazyImage, SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import {
  FeatureCardProps,
  featureCardsData,
} from "@/shared/constants/homeData/FeatureCardsData";
import { texts } from "@/shared/ui-texts/texts";
import Link from "next/link";
interface PerfectChoiceProps {
  images: { url: string; altText?: string }[];
}

const PerfectChoice: React.FC<PerfectChoiceProps> = ({ images }) => {
  const { getStarted, perfectChoice } = texts.home.sections.exploration;

  return (
    <SectionWrapper className="bg-blue-50 !my-8">
      <SectionHeading
        subtitle={getStarted}
        title={perfectChoice}
        align="center"
        showUnderline
        titleAs="h2" // ✅ same level section
        subtitleAs="p"
      />

      <div className="sm:py-5 py-2">
        <div className="grid xl:grid-cols-4 grid-cols-2 gap-2 sm:gap-4">
          {featureCardsData.map((card: FeatureCardProps, index: number) => {
            const apiImage =
              images?.[index]?.url && images[index].url.trim() !== ""
                ? images[index].url
                : card.image || null;

            const apiAlt = images?.[index]?.altText || card.title;

            return (
              <Link
                href={card.link}
                key={index}
                className="relative bg-white hover:border-primary rounded-2xl border border-gray-200 p-2 max-sm:py-4 sm:p-4 flex flex-col items-start justify-between shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex flex-col max-sm:items-center gap-3 max-sm:w-full max-sm:place-items-center">
                  {apiImage && (
                    <div className="sm:w-20 sm:h-20 w-14 h-14 relative">
                      <CardLazyImage
                        src={apiImage}
                        alt={apiAlt}
                        wrapperClass="w-full h-full"
                        isCardImage={true}
                        responsiveSizes="100px"
                      />
                    </div>
                  )}
                  <h3 className="sm:text-xl text-sm font-medium sm:font-bold text-primary max-sm:text-center">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-snug max-sm:hidden">
                    {card.content}
                  </p>
                </div>

                {/* Button */}
                <span className="mt-4 px-4 max-sm:hidden py-3 bg-gradient-to-r from-primary to-secondary text-white text-sm font-medium rounded shadow hover:opacity-90">
                  Check here
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default PerfectChoice;
