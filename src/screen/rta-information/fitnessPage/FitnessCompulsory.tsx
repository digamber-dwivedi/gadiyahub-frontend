import { SectionWrapper } from "@/components/comman";
import React from "react";
import { reasons } from "../constants/fitnessData";
import { imagesProps } from "../type";
import Image from "next/image";

const FitnessCompulsory: React.FC<imagesProps> = ({ images, isLoading }) => {
  return (
    <SectionWrapper className="grid md:grid-cols-2 gap-4 lg:gap-8 items-center !bg-[#FBFBF8] sm:rounded-3xl">
      <div>
        <h3 className="text-lg md:text-xl lg:text-2xl font-bold bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text mb-3 sm:mb-6">
          🔷 Why is the Fitness Certificate Compulsory?
        </h3>
        <ul className="space-y-3 lg:space-y-6">
          {reasons.map((reason, index) => (
            <li key={index} className="flex items-start gap-2">
              <div className="mt-1">
                <span className="text-base sm:text-lg md:text-xl">✅</span>
              </div>
              <div>
                <h4 className="font-semibold max-md:text-sm text-primary">
                  {reason.title}
                </h4>
                <p className="text-gray-600 text-xs md:text-sm mt-1">
                  {reason.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-center w-full">
        {isLoading ? (
          <div className="w-full h-84 bg-gray-200 animate-pulse rounded-lg" />
        ) : (
          images[0]?.url && (
            <Image
              src={images[0]?.url}
              alt="Vehicle inspection"
              width={500}
              height={350}
              className="rounded-lg w-full h-auto object-cover"
            />
          )
        )}
      </div>
    </SectionWrapper>
  );
};

export default FitnessCompulsory;
