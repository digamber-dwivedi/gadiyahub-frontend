import React from "react";
import { InfoSectionProps } from "../type";
import Image from "next/image";

const InfoSection: React.FC<InfoSectionProps> = ({
  items,
  images,
  isLoading,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-4 sm:py-10 grid md:grid-cols-2 gap-10 items-center">
      {/* Image Side */}
      <div className="flex justify-center max-md:hidden w-full">
        {isLoading ? (
          <div className="w-full h-84 bg-gray-200 animate-pulse rounded-lg" />
        ) : (
          images[0]?.url && (
            <Image
              src={images[0].url}
              alt="document required"
              width={500}
              height={350}
              className="rounded-lg w-full h-auto object-cover"
            />
          )
        )}
      </div>

      {/* Content Side */}
      <div>
        <h3 className="text-lg md:text-xl lg:text-2xl font-bold bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text mb-3 sm:mb-6">
          🔷 Documents Required
        </h3>
        <ul className="list-decimal list-inside max-lg:text-sm text-gray-600 space-y-3">
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default InfoSection;
