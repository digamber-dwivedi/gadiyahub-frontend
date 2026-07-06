"use client";
import React from "react";
import Image from "next/image";
import { imagesProps } from "../type";
import { SectionWrapper } from "@/components/comman";

const RCInfo: React.FC<imagesProps> = ({ images, isLoading }) => {
  return (
    <SectionWrapper className="flex flex-col min-[1090px]:flex-row items-start justify-between bg-white !border-0 gap-10">
      <div className="flex-1 flex justify-center w-full max-[1090px]:hidden">
        {isLoading ? (
          <div className="w-full h-94 bg-gray-200 animate-pulse rounded-lg" />
        ) : (
          images[0]?.url && (
            <Image
              src={images[0].url}
              alt="RTA Info"
              width={600}
              height={400}
              className="w-full h-full object-cover rounded-lg"
              loading="lazy"
            />
          )
        )}
      </div>
      <div className="flex-1 space-y-2 md:space-y-6">
        <h2 className="text-xl sm:text-2xl md:text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          RTA Understanding and Vehicle Number Plates
        </h2>
        <div className="text-gray-700 space-y-4 leading-relaxed">
          <p className="max-md:text-sm">
            • A vehicle’s number plate shows the owner’s{" "}
            <span className="font-semibold">state and district.</span>
            For example, <span className="font-semibold">HR20</span> means
            <span className="font-semibold"> HR = Haryana</span> and
            <span className="font-semibold"> 20 = Hisar District.</span>
          </p>

          <p className="max-md:text-sm">
            • <span className="font-semibold">HR 20 AB 0000</span> -
            <span className="font-semibold"> HR = Haryana</span>,
            <span className="font-semibold"> 20 = RTA Hisar</span>,
            <span className="font-semibold"> AB = Series (0001-9999)</span>,
            <span className="font-semibold"> (0000) = Example.</span>
            It may be any number from issued by RTA 1 to 9999. “When the series
            is complete, the next alphabet is started.”
          </p>

          <p className="max-md:text-sm">
            • A vehicle’s number plate background color indicates its type:{" "}
            <span className="font-semibold text-black">White Plate</span> =
            Private Vehicle,{" "}
            <span className="font-semibold text-yellow-600">Yellow Plate</span>{" "}
            = Commercial Vehicle.
          </p>

          <p className="max-md:text-sm">
            • <span className="font-semibold">Private Vehicle Documents:</span>{" "}
            Registration Certificate (RC), Insurance, PUC (Pollution Under
            Control), Valid Driving License.
          </p>

          <p className="max-md:text-sm">
            •{" "}
            <span className="font-semibold">Commercial Vehicle Documents:</span>{" "}
            Registration Certificate (RC), Insurance, PUC (Pollution Under
            Control), Valid Driving License, Road Tax Permit, Fitness
            Certificate.
          </p>

          <ol className="list-decimal list-inside space-y-2 max-md:text-sm">
            <li>
              <span className="font-semibold">State Permit:</span> Valid only
              within the state where the vehicle is registered.
            </li>
            <li>
              <span className="font-semibold">
                All India / National Permit:
              </span>{" "}
              Required if a commercial vehicle travels to other states.
            </li>
          </ol>
        </div>
        <div>
          <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-2 sm:px-6 max-sm:text-sm sm:py-3 rounded-lg sm:rounded-2xl shadow-md hover:scale-105 transition-transform">
            Private Vehicle Docs & Uses »
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default RCInfo;
