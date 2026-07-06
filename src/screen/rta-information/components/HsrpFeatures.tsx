"use client";

import { imagesProps } from "../type";
import { SectionWrapper } from "@/components/comman";
import { HsrpFeaturesData } from "../constants/HsrpFeaturesData";
import Image from "next/image";
import HsrpFeaturesSkeleton from "../Skeleton/HsrpFeaturesSkeleton";

const HsrpFeatures: React.FC<imagesProps> = ({ images, isLoading }) => {
  return (
    <SectionWrapper
      className="w-full rounded-2xl relative bg-cover bg-center"
      style={{
        backgroundImage: images[1]?.url ? `url(${images[1].url})` : "",
      }}
    >
      <div className="relative z-10">
        {isLoading ? (
          <HsrpFeaturesSkeleton />
        ) : (
          <div className="mx-auto grid lg:grid-cols-2 gap-3 sm:gap-6 md:gap-12 lg:px-6 items-center">
            <div className="md:space-y-6 space-y-2 bg-white p-3 sm:p-4 rounded-2xl">
              <h2 className="sm:text-2xl text-lg md:text-4xl font-extrabold bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text mb-6">
                Key Features of HSRP
              </h2>
              {HsrpFeaturesData.map((feature) => (
                <div
                  key={feature.id}
                  className="flex items-start gap-2 sm:gap-5 sm:p-1 transition-all"
                >
                  <div className="sm:w-10 w-8 sm:h-10 h-8 flex-shrink-0 flex items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg shadow-md">
                    {feature.id}
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm sm:text-lg text-primary">
                      {feature.title}
                    </h3>
                    <p className="sm:text-sm text-xs text-base-content/70 mt-1 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center max-lg:hidden">
              {images[0]?.url && (
                <Image
                  src={images[0].url}
                  alt="Car with HSRP plate"
                  width={550}
                  height={500}
                  className="rounded-2xl"
                />
              )}
            </div>
          </div>
        )}
      </div>
    </SectionWrapper>
  );
};

export default HsrpFeatures;
