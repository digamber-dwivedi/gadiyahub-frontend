"use client";
import React from "react";
import Image from "next/image";
import { SectionWrapper } from "@/components/comman";
import { imagesProps } from "../type";
import { safetySections } from "../constant/safetySections";

const SafetySections: React.FC<imagesProps> = ({ images }) => {
  return (
    <SectionWrapper className="space-y-16 !bg-white !border-0">
      {safetySections.map((section, idx) => {
        const isImageRight = idx % 2 === 0;
        const img = images?.[idx];

        return (
          <div
            key={idx}
            className={`flex flex-col lg:flex-row items-center gap-8 ${
              !isImageRight ? "lg:flex-row-reverse" : ""
            }`}
          >
            {/* Image */}
            {img?.url && (
              <div className="w-full lg:w-1/2 place-items-center">
                <Image
                  src={img.url}
                  alt={img.altText || section.title}
                  width={550}
                  height={350}
                  className="w-full max-w-[550px] h-auto"
                />
              </div>
            )}

            {/* Text Content */}
            <div className="w-full lg:w-1/2 space-y-4">
              <h2 className="text-2xl font-bold text-primary">
                {section.title}
              </h2>
              <p className="text-gray-600">{section.description}</p>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                {section.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
              <a
                href={section.buttonLink}
                className="btn bg-gradient-to-r from-primary to-secondary rounded-xl text-white mt-4"
              >
                {section.buttonText} »
              </a>
            </div>
          </div>
        );
      })}
    </SectionWrapper>
  );
};

export default SafetySections;
