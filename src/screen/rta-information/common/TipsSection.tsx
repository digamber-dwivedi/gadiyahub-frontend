import { SectionWrapper } from "@/components/comman";
import React from "react";
import Image from "next/image";
import { TipsSectionProps } from "../type";

const TipsSection: React.FC<TipsSectionProps> = ({
  tips,
  images,
  isLoading,
}) => {
  return (
    <SectionWrapper className="!bg-blue-50 sm:rounded-2xl flex items-center justify-between shadow-md relative overflow-hidden md:!pb-0 sm:my-10">
      {/* Left Side Tips */}
      <div className="flex-1 pr-3 lg:pr-6">
        <h2 className="lg:text-3xl text-lg md:text-2xl font-bold text-blue-900 flex items-center max-sm:justify-center gap-2">
          <span className="text-primary">🔹</span> Useful Tips
        </h2>

        <ul className="sm:list-disc list-inside mt-3 text-blue-800 space-y-2 text-sm md:text-base lg:text-lg pl-2">
          {tips.map((tip, index) => (
            <li key={index} className="border-b pb-2 border-gray-300">
              {tip}
            </li>
          ))}
        </ul>
      </div>

      {/* Right Side Image */}
      <div className="flex-1 place-items-center relative z-10 max-md:hidden">
        {isLoading ? (
          <div className="w-full max-w-[520px] h-[300px] bg-gray-200 animate-pulse rounded-xl" />
        ) : (
          images &&
          images[0]?.url && (
            <Image
              src={images[0].url}
              alt="tips illustration"
              width={520}
              height={300}
              className="w-full max-w-[520px] rounded-xl"
              loading="lazy"
            />
          )
        )}
      </div>

      {/* Decorative Shape */}
      <div className="h-[180px] w-[180px] max-sm:hidden bg-primary absolute -top-10 -right-10 rounded-3xl"></div>
    </SectionWrapper>
  );
};

export default TipsSection;
