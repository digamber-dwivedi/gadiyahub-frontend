import React from "react";
import Image from "next/image";
import { SectionWrapper } from "@/components/comman";

interface SafeSDrivingCommonSectionProps {
  title: string;
  description?: string;
  points?: string[];
  imageSrc: string;
  imageAlt?: string;
  tips? : string
  bgColor?: string;
  imagePosition?: "left" | "right"; // default: right
}

const SafeSDrivingCommonSection: React.FC<SafeSDrivingCommonSectionProps> = ({
  title,
  description,
  points = [],
  tips,
  imageSrc,
  imageAlt = "Section image",
  bgColor = "bg-blue-50",
  imagePosition = "right",
}) => {
  return (
    <SectionWrapper className={`!${bgColor} !border-0 rounded-2xl`}>
      <div
        className={`max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center`}
      >
        {/* Image Left */}
        {imagePosition === "left" && (
          <div className="flex justify-center order-1 md:order-none">
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={400}
              height={300}
              className="rounded-xl object-contain"
            />
          </div>
        )}

        {/* Text Content */}
        <div>
          <h2 className="text-3xl font-bold text-primary mb-4">{title}</h2>
          {description && (
            <p className="text-gray-700 mb-6 leading-relaxed">{description}</p>
          )}
          {points.length > 0 && (
            <ul className="space-y-3">
              {points.map((point, index) => (
                <li key={index} className="text-gray-800 leading-relaxed">
                  • {point}
                </li>
              ))}
            </ul>
          )}
          <p className="mt-2"><strong>Tips:</strong> {tips}</p>
        </div>

        {/* Image Right */}
        {imagePosition === "right" && (
          <div className="flex justify-center">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="rounded-xl w-full max-w-[450px]"
            />
          </div>
        )}
      </div>
    </SectionWrapper>
  );
};

export default SafeSDrivingCommonSection;
