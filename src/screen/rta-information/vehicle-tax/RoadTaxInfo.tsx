import React, { useState } from "react";
import { FaHandHoldingUsd } from "react-icons/fa";
import { imagesProps } from "../type";
import { taxRates } from "../constants/roadTaxData";
import Image from "next/image";

const RoadTaxRates: React.FC<imagesProps> = ({ images, isLoading }) => {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <>
      {/* Header Section */}
      <div className="text-center mb-6 lg:mb-10">
        <h1 className="lg:text-4xl text-lg sm:text-2xl font-bold text-gray-800 sm:mb-2 lg:mb-4">
          Road Tax Information
        </h1>
        <p className="text-gray-600 max-w-3xl mx-auto max-sm:text-sm">
          Comprehensive guide to road tax rates for commercial vehicles and
          penalties for non-compliance
        </p>
      </div>

      {/* Road Tax Rates Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 sm:rounded-2xl p-3 sm:p-6 sm:shadow-lg">
        <div className="flex flex-col-reverse md:flex-row items-center gap-4 lg:gap-8">
          <div className="md:w-1/2">
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 p-3 rounded-full mr-4">
                <FaHandHoldingUsd className="text-primary text-2xl" />
              </div>
              <h2 className="text-base md:text-xl lg:text-2xl font-bold text-gray-800">
                Road Tax Rates (Commercial Vehicles)
              </h2>
            </div>

            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3 lg:gap-6">
              {taxRates.map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-2 lg:p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow border-t-2 border-primary"
                >
                  <div className="flex items-start mb-2 lg:mb-3">
                    <div className="text-base sm:text-xl mr-3 mt-1">
                      {item.icon}
                    </div>
                    <h3 className="font-semibold text-gray-800">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 text-xs lg:text-sm lg:mb-2">
                    {item.description}
                  </p>
                  <p className="text-gray-700 max-lg:text-sm">{item.details}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="md:w-1/2 flex justify-center max-md:hidden">
            <div className="relative w-full max-w-lg aspect-[4/3]">
              {isLoading || !imgLoaded ? (
                <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-xl" />
              ) : null}
              {images[0]?.url && (
                <Image
                  src={images[0].url}
                  alt="Truck and tax illustration"
                  layout="fill"
                  objectFit="cover"
                  className={`rounded-xl transform transition-transform duration-300 ${
                    !isLoading && imgLoaded ? "hover:scale-105" : ""
                  }`}
                  onLoadingComplete={() => setImgLoaded(true)}
                  priority
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RoadTaxRates;
