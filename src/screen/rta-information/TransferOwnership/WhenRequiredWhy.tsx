"use client";

import { SectionWrapper } from "@/components/comman";
import React from "react";
import {
  FaCar,
  FaUserSlash,
  FaGavel,
  FaBuilding,
  FaInfoCircle,
} from "react-icons/fa";
import { imagesProps } from "../type";

const WhenRequiredWhy: React.FC<imagesProps> = ({ images }) => {
  return (
    <SectionWrapper className="!bg-[#FAFAFA] rounded-2xl my-5 lg:my-10 lg:!py-0 ">
      <div className="flex flex-col lg:flex-row items-center gap-8">
        {/* Text Section */}
        <div className="flex-1">
          <h2 className="md:text-xl text-lg lg:text-2xl font-bold text-primary flex items-center gap-2 mb-6">
            <FaInfoCircle /> When is it Required & Why?
          </h2>

          <ul className="space-y-4 text-gray-700">
            <li className="flex items-start gap-3">
              <div className="bg-blue-100 text-primary p-2 rounded-full mt-1">
                <FaCar />
              </div>
              <div className="max-md:text-sm">
                <span className="font-semibold">Vehicle Sale/Purchase:</span>{" "}
                Whenever you sell or buy a vehicle, the ownership must be
                transferred to the new owner.
              </div>
            </li>

            <li className="flex items-start gap-3">
              <div className="bg-blue-100 text-primary p-2 rounded-full mt-1">
                <FaUserSlash />
              </div>
              <div className="max-md:text-sm">
                <span className="font-semibold">Death of Owner:</span> In case
                of the owner’s death, the vehicle must be transferred legally to
                the heir's name.
              </div>
            </li>

            <li className="flex items-start gap-3">
              <div className="bg-blue-100 text-primary p-2 rounded-full mt-1">
                <FaGavel />
              </div>
              <div className="max-md:text-sm">
                <span className="font-semibold">Auctioned Vehicle:</span>{" "}
                Vehicles bought at bank or government auctions need ownership
                transfer.
              </div>
            </li>

            <li className="flex items-start gap-3">
              <div className="bg-blue-100 text-primary p-2 rounded-full mt-1">
                <FaBuilding />
              </div>
              <div className="max-md:text-sm">
                <span className="font-semibold">
                  Ownership Change in Company:
                </span>{" "}
                Company vehicles may be transferred to another branch or firm.
              </div>
            </li>
          </ul>

          {/* Note Section */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 sm:p-4 mt-6 flex items-start gap-3">
            <div className="text-primary mt-1">
              <FaInfoCircle />
            </div>
            <p className="text-primary max-md:text-sm">
              This is compulsory because all liabilities like accident claims,
              challans, insurance, or loan dues must be recorded under the new
              owner's name.
            </p>
          </div>
        </div>
        {/* Image Section */}
        <div className="flex-1 max-lg:hidden">
          {images[0]?.url && (
            <img
              src={images[0]?.url}
              alt="Ownership Process Illustration"
              className="w-full h-full max-h-[520px] object-contain"
            />
          )}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default WhenRequiredWhy;
