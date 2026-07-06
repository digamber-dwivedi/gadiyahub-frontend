"use client";
import { SectionWrapper } from "@/components/comman";
import { useState } from "react";
import { imagesProps } from "../type";
import { permitsData } from "../constants/permitsData";
import Image from "next/image";

const TypesTransportPermits: React.FC<imagesProps> = ({
  images,
  isLoading,
}) => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <SectionWrapper className="bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-100 rounded-full -translate-y-36 translate-x-36 opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200 rounded-full translate-y-48 -translate-x-48 opacity-30"></div>

      <div className="relative z-10">
        <div className="text-center mb-4 sm:mb-10 md:mb-16">
          <div className="inline-flex items-center justify-center mb-4 relative">
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-1 bg-blue-200 rounded-full"></div>
            <div className="relative inline-flex items-center justify-center bg-white px-4 py-2 rounded-full shadow-sm">
              <div className="h-2 w-2 bg-primary rounded-full mr-2 animate-pulse"></div>
              <h2 className="text-xs sm:text-sm font-semibold text-primary uppercase tracking-wider">
                Transport Services
              </h2>
              <div
                className="h-2 w-2 bg-primary rounded-full ml-2 animate-pulse"
                style={{ animationDelay: "0.5s" }}
              ></div>
            </div>
          </div>
          <h2 className="text-lg md:text-xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-2 sm:mb-6 relative">
            Types of Transport Permits
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-primary rounded-full mt-2"></div>
          </h2>
          <p className="text-gray-600 sm:text-base text-sm md:text-lg max-w-3xl mx-auto leading-relaxed">
            Each vehicle requires a specific permit depending on the type of
            transport activity and routes it operates on. Explore our
            comprehensive permit solutions.
          </p>
        </div>

        <div className="min-[360px]:grid flex max-[360px]:overflow-auto gap-2 lg:gap-8 grid-cols-2 md:grid-cols-3 max-w-7xl mx-auto">
          {permitsData.map((permit, index) => {
            const matchedImage = images?.find(
              (img) => img.mediaKey === permit.typeBadge
            );

            return (
              <div
                key={index}
                className="relative group overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all max-[360px]:max-w-[280px] max-[360px]:flex-shrink-0 duration-500 border border-gray-100 transform hover:-translate-y-2"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  background:
                    hoveredCard === index
                      ? `linear-gradient(135deg, ${permit.typeColor.split(" ")[0].replace("bg-gradient-to-r", "")}10, white)`
                      : "white",
                }}
              >
                <div className="sm:h-48 h-28 w-full overflow-hidden relative">
                  {isLoading ? (
                    <div className="w-full h-full bg-gray-200 animate-pulse rounded" />
                  ) : (
                    matchedImage?.url && (
                      <Image
                        src={matchedImage.url}
                        alt={matchedImage.altText || permit.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    )
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent"></div>
                  <div
                    className={`absolute max-sm:hidden max-[360px]:block top-4 left-4 ${permit.typeColor} text-white text-xs font-semibold px-3 py-2 rounded-full z-10 shadow-md`}
                  >
                    {permit.typeBadge}
                  </div>
                  <div className="absolute  bottom-4 right-4 transform group-hover:scale-110 transition-transform duration-500">
                    <div
                      className={`sm:p-3 p-2 ${permit.typeColor} rounded-xl text-white shadow-lg`}
                    >
                      {permit.icon}
                    </div>
                  </div>
                </div>
                <div className="p-2 lg:p-6 relative">
                  <h3 className="text-sm sm:text-base lg:text-xl font-bold text-gray-900 mb-1 sm:mb-3 group-hover:text-blue-700 transition-colors duration-300">
                    {permit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-2 max-sm:text-xs max-lg:text-sm">
                    {permit.description}
                  </p>
                </div>
                <div
                  className={`absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-500/20 transition-all duration-500 pointer-events-none`}
                ></div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default TypesTransportPermits;
