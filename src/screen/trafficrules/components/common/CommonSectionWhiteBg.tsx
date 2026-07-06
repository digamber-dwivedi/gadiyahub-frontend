"use client";

import { SectionWrapper } from "@/components/comman";
import React from "react";

// Define the types for the props
interface Cause {
  title: string;
  description: string;
}

interface CommonSectionWhiteBgProps {
  title: string;
  description: string;
  causes: Cause[];
  note? :string;
  imageSrc: string;
  imageAlt?: string;
  imagePosition?: "left" | "right"; // New prop to control image position
}

const CommonSectionWhiteBg: React.FC<CommonSectionWhiteBgProps> = ({
  title,
  description,
  causes,
  imageSrc,
  note,
  imageAlt = "Illustration",
  imagePosition = "left", // Default to left if not provided
}) => {
  const isImageLeft = imagePosition === "left";

  return (
    <SectionWrapper className="py-8 !bg-white !border-0">
      <div className={`max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8 ${isImageLeft ? "" : "md:flex-row-reverse"}`}>
        
        {/* Image Section */}
        <div className="md:w-1/2">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-full max-w-[500px]"
          />
        </div>

        {/* Content Section */}
        <div className="md:w-1/2 space-y-4">
          <h2 className="text-3xl font-bold text-primary">{title}</h2>
          <p className="text-gray-600">{description}</p>
          <ul className="space-y-4">
            {causes.map((cause, index) => (
              <li key={index}>
                <span className="text-primary font-semibold">• {cause.title} –</span>
                <p className="text-gray-700">{cause.description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-gray-600 flex items-center gap-2">
            <span>👉</span>
           {note}
          </p>
        </div>

      </div>
    </SectionWrapper>
  );
};

export default CommonSectionWhiteBg;
