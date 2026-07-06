import { SectionWrapper } from "@/components/comman";
import React from "react";
import { InfoSectionWithImageProps } from "../type";
import FixedBackgroundInfoLoader from "../Skeleton/FixedBgInfoLoader";

const FixedBackgroundInfo: React.FC<InfoSectionWithImageProps> = ({
  cards,
  images,
  isLoading,
}) => {
  return (
    <SectionWrapper
      className={`relative sm:!py-12 md:rounded-2xl bg-cover bg-center my-5 sm:my-10 ${
        isLoading ? "bg-gray-200 animate-pulse" : "bg-fixed"
      }`}
      style={{
        backgroundImage: images[0]?.url ? `url(${images[0].url})` : "",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-4 md:gap-8 text-gray-100">
        {isLoading ? (
          <FixedBackgroundInfoLoader />
        ) : (
          cards.map((card, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-6 shadow-md border border-white/40"
            >
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-blue-200 mb-4">
                🔷 {card.title}
              </h3>
              <ul className="space-y-3 text-sm">
                {card.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    {item.icon && <span className="text-lg">{item.icon}</span>}
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </SectionWrapper>
  );
};

export default FixedBackgroundInfo;
