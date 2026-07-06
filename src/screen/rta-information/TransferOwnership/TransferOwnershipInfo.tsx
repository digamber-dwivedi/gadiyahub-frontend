"use client";

import { SectionWrapper } from "@/components/comman";
import { useRouter } from "next/navigation";
import React from "react";
import { FaCar, FaCheckCircle } from "react-icons/fa";
import { imagesProps } from "../type";

const TransferOwnershipInfo: React.FC<imagesProps> = ({ images }) => {
  const router = useRouter();

  const handleRedirect = () => {
    router.push("/new-vehicle");
  };
  return (
    <SectionWrapper className="bg-white overflow-hidden flex flex-col lg:flex-row !border-0">
      {/* Text Section */}
      <div className="flex flex-1 flex-col justify-center">
        <div>
          <div className="flex items-center gap-3 mb-3 lg:mb-6">
            <div className="bg-primary text-white p-3 rounded-full shadow-md">
              <FaCar size={28} />
            </div>
            <h2 className="text-lg md:text-xl lg:text-3xl font-bold bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text">
              Transfer of Vehicle Ownership
            </h2>
          </div>

          <p className="text-gray-600 mb-3 lg:mb-6 max-sm:text-sm">
            Transfer your vehicle's ownership easily at the Regional Transport
            Office (RTO), ensuring that all legal and financial responsibilities
            are properly assigned to the new owner.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="text-green-500 mt-1">
                <FaCheckCircle size={20} />
              </div>
              <p className="text-gray-700 max-sm:text-sm">
                Officially transfer ownership from seller to buyer through the
                RTO.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="text-green-500 mt-1">
                <FaCheckCircle size={20} />
              </div>
              <p className="text-gray-700 max-sm:text-sm">
                Ensure future liabilities such as tax dues or accident
                responsibilities are managed by the new owner.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-0 md:mt-8 flex flex-wrap gap-4">
          <button
            onClick={handleRedirect}
            className="cursor-pointer bg-gradient-to-r from-primary to-secondary text-white mt-4 p-2 sm:px-6 max-sm:text-sm sm:py-3 rounded-lg sm:rounded-2xl shadow-md hover:scale-105 transition-transform"
          >
            View New Vehicles »
          </button>
        </div>
      </div>

      {/* Image Section */}
      <div className="flex-1 w-full max-lg:hidden">
        {images[0]?.url && (
          <img
            src={images[0]?.url}
            alt="Vehicle Ownership Transfer"
            className="w-full"
          />
        )}
      </div>
    </SectionWrapper>
  );
};

export default TransferOwnershipInfo;
