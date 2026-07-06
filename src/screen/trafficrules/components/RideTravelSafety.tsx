"use client";
import React from "react";
import Image from "next/image";
import { SectionWrapper } from "@/components/comman";
import { imagesProps } from "../type";
import { safetyBlocks } from "../constant/rideTravelSafety";

const RideTravelSafety: React.FC<imagesProps> = ({ images }) => {
  return (
    <SectionWrapper className="space-y-8 bg-[linear-gradient(180deg,_#FBFCFF_0%,_#E5F0FF_100%)] rounded-2xl">
      {/* Main Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-primary">
          Be Safe – Whether You Ride or Travel
        </h2>
        <p className="text-gray-600 mt-2">
          Safety is not just for drivers – it’s for cyclists, bus passengers,
          and everyone on the road. Follow simple tips and make every journey
          safe.
        </p>
      </div>

      {/* Blocks */}
      {safetyBlocks.map((block, idx) => {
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
            <div className="w-full lg:w-1/2 place-items-center">
              {img?.url && (
                <Image
                  src={img.url}
                  alt={block.title}
                  width={450}
                  height={300}
                  className="w-full max-w-[450px] h-auto"
                />
              )}
            </div>

            {/* Content */}
            <div className="w-full lg:w-1/2 space-y-4 place-items-center">
              <h3 className="text-xl font-semibold text-primary text-start">
                {block.title}
              </h3>
              <p className="text-gray-600">{block.subtitle}</p>
              <ul className="space-y-2 text-gray-700">
                {block.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </SectionWrapper>
  );
};

export default RideTravelSafety;
