// components/CommonSectionBlueBg.tsx
import React from "react";
import Image from "next/image";
import { SectionWrapper } from "@/components/comman";

interface CommonSectionBlueBgProps {
  title: string;
  description?: string;
  points: { text: string; highlight?: boolean }[];
  imageSrc: string;
  imageAlt?: string;
}

const CommonSectionBlueBg: React.FC<CommonSectionBlueBgProps> = ({
  title,
  description,
  points,
  imageSrc,
  imageAlt = "Section image",
}) => {
  return (
    <SectionWrapper className="!bg-blue-50 rounded-2xl">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left Content */}
        <div>
          <h2 className="text-3xl font-bold text-primary mb-4">{title}</h2>
          {description && (
            <p className="text-gray-700 mb-6 leading-relaxed">{description}</p>
          )}
          <ul className="space-y-4">
            {points.map((point, index) => (
              <li
                key={index}
                className={`text-gray-800 leading-relaxed ${
                  point.highlight ? "font-semibold text-primary" : ""
                }`}
              >
                • {point.text}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-full rounded-2xl"
          />
        </div>
      </div>
    </SectionWrapper>
  );
};

export default CommonSectionBlueBg;
