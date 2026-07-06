"use client";
import React, { useState } from "react";
import { FaExclamationTriangle } from "react-icons/fa";
import { penalties } from "../constants/roadTaxData";
import { imagesProps } from "../type";
import Image from "next/image";

const RoadTaxPenalties: React.FC<imagesProps> = ({ images, isLoading }) => {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <div className="bg-gradient-to-r from-red-50 to-orange-50 sm:rounded-2xl p-3 sm:p-6 sm:shadow-lg">
      <div className="flex flex-col-reverse md:flex-row items-center gap-6 md:gap-4 lg:gap-8">
        <div className="md:w-1/2 flex justify-center order-2 md:order-1">
          <div className="relative w-full max-w-lg h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] xl:h-[450px] max-md:hidden">
            {(isLoading || !imgLoaded) && (
              <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-xl" />
            )}

            {images[0]?.url && (
              <Image
                src={images[0].url}
                alt="Penalty illustration"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className={`rounded-xl object-contain transition-transform duration-300 ${
                  !isLoading && imgLoaded ? "hover:scale-105 transform" : ""
                }`}
                onLoadingComplete={() => setImgLoaded(true)}
                priority
              />
            )}

            <div className="absolute bottom-0 -left-4 bg-red-100 text-red-800 px-4 py-2 rounded-full shadow-md">
              <span className="font-medium">Avoid penalties</span>
            </div>
          </div>
        </div>
        <div className="md:w-1/2 order-1 md:order-2">
          <div className="flex items-center mb-6">
            <div className="bg-red-100 p-3 rounded-full mr-4">
              <FaExclamationTriangle className="text-secondary text-2xl" />
            </div>
            <h2 className="text-base sm:text-lg lg:text-2xl font-bold text-gray-800">
              Penalties for Non-Payment
            </h2>
          </div>

          <div className="grid grid-cols-1 min-[450px]:grid-cols-2 md:grid-cols-1 gap-3 lg:gap-6">
            {penalties.map((item, index) => (
              <div
                key={index}
                className="bg-white p-3 lg:p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start">
                  <div className="text-base sm:text-lg md:text-xl mr-3 mt-1">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-2">
                      {item.description}
                    </p>
                    <p className="text-gray-700 max-lg:text-sm">
                      {item.details}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoadTaxPenalties;
