"use client";
import { SectionWrapper } from "@/components/comman";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Image from "next/image";
import { imagesProps } from "../type";
import { sectionsData } from "../constants/sectionsData";

const RCInsurancePollution: React.FC<imagesProps> = ({ images, isLoading }) => {
  const [modalImg, setModalImg] = useState<string | null>(null);
  const router = useRouter();

  return (
    <SectionWrapper className="!bg-white !border-0">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="sm:text-3xl text-xl md:text-4xl font-bold">
          Important Details in{" "}
          <span className="text-primary">RC, Insurance & Pollution</span>{" "}
          Details
        </h2>
        <p className="text-gray-600 mt-2 max-sm:text-sm max-w-3xl mx-auto">
          RC, Insurance, and PUC certificates hold essential details proving
          vehicle ownership, legal compliance, and roadworthiness.
        </p>
      </div>

      {/* Render Sections with dynamic images */}
      <div className="space-y-4 sm:space-y-10">
        {sectionsData.map((section, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row items-center gap-4 lg:gap-10 border-t-2 pt-2 md:pt-8 border-primary ${section.reverse ? "md:flex-row-reverse" : ""
              }`}
          >
            {/* Image with Skeleton Loader */}
            <div
              className="cursor-pointer overflow-hidden transform hover:scale-105 transition duration-300 w-full md:max-w-[550px]"
              onClick={() =>
                !isLoading &&
                images[index]?.url &&
                setModalImg(images[index].url)
              }
            >
              {isLoading ? (
                <div className="w-full h-64 bg-gray-200 rounded-xl animate-pulse" />
              ) : images[index]?.url ? (
                <Image
                  src={images[index].url}
                  alt={images[index].altText || section.title}
                  width={550}
                  height={350}
                  loading="lazy"
                  className="w-full md:max-w-[550px] rounded-xl object-cover"
                />
              ) : (
                <div className="w-full h-64 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 text-sm">
                  No Image
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex-1">
              <h3 className="lg:text-2xl text-lg md:text-xl font-semibold mb-3 sm:mb-4">
                {section.title}
              </h3>
              <p className="text-gray-700 mb-2 sm:mb-6 leading-relaxed max-sm:text-xs max-lg:text-sm">
                {section.description}
              </p>
              <div className="flex flex-nowrap gap-4">
                {section.buttons.map((btn, i) => (
                  <button
                    key={i}
                    onClick={() => router.push(btn.link)}
                    className={`p-2 sm:px-6 max-sm:text-sm sm:py-3 rounded-lg sm:rounded-2xl truncate shadow-md hover:scale-105 transition-transform ${btn.type === "primary"
                        ? "!bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                        : "btn-primary text-primary border"
                      }`}
                  >
                    {btn.text}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for Image Zoom */}
      {modalImg && (
        <div
          className="fixed inset-0 bg-[#000000c5] bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setModalImg(null)}
        >
          <Image
            src={modalImg}
            alt="Zoomed"
            width={900}
            height={900}
            className="max-w-[90%] max-h-[90%] rounded-lg shadow-2xl object-contain"
          />
        </div>
      )}
    </SectionWrapper>
  );
};

export default RCInsurancePollution;
