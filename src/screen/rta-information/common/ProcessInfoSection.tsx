import { SectionWrapper } from "@/components/comman";
import React from "react";
import { ProcessInfoSectionProps } from "../type";
import Image from "next/image";

const ProcessInfoSection: React.FC<ProcessInfoSectionProps> = ({
  title,
  items,
  imagePosition = "right",
  images,
  isLoading,
}) => {
  const ImageBlock = ({ position }: { position: "left" | "right" }) => (
    <div
      className={`flex items-center justify-center ${
        position === "left"
          ? "order-first md:order-none"
          : "order-last md:order-none"
      }`}
    >
      {isLoading ? (
        <div className="w-full h-56 sm:h-64 md:h-90 bg-gray-300 rounded-lg animate-pulse" />
      ) : (
        images[0]?.url && (
          <div className="relative w-full h-60 sm:h-80 md:h-95 rounded-lg overflow-hidden">
            <Image
              src={images[0].url}
              alt="process image"
              fill
              className="object-contain rounded-lg"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        )
      )}
    </div>
  );

  return (
    <SectionWrapper className="grid md:grid-cols-2 gap-4 lg:gap-8 items-center !bg-[#FBFBF8] sm:rounded-3xl">
      {imagePosition === "left" && <ImageBlock position="left" />}

      <div>
        <h3 className="text-lg md:text-xl lg:text-2xl font-bold bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text mb-3 sm:mb-6">
          🔷 {title}
        </h3>
        <ul className="space-y-3 lg:space-y-6">
          {items.map((reason, index) => (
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

      {imagePosition === "right" && <ImageBlock position="right" />}
    </SectionWrapper>
  );
};

export default ProcessInfoSection;
