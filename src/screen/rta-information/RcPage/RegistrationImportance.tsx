import React from "react";
import {
  FaShieldAlt,
  FaFileAlt,
  FaBalanceScale,
  FaIdCard,
} from "react-icons/fa";
import Image from "next/image";
import { imagesProps } from "../type";

const RegistrationImportance: React.FC<imagesProps> = ({
  images,
  isLoading,
}) => {
  return (
    <div className="flex flex-col md:flex-row-reverse items-center gap-4 lg:gap-10 lg:bg-white rounded-2xl lg:p-10 transition-all">
      {/* Text */}
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-5">
          <div className="bg-blue-100 p-3 rounded-full">
            <FaShieldAlt className="text-primary text-xl" />
          </div>
          <h2 className="sm:text-2xl text-lg lg:text-3xl font-bold text-primary">
            Why is Vehicle Registration Important?
          </h2>
        </div>
        <ul className="space-y-3 sm:space-y-5">
          <li className="flex items-start gap-4 p-2 sm:p-4 bg-blue-50 rounded-xl">
            <div className="bg-white p-2 rounded-lg shadow-sm">
              <FaIdCard className="text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-1 max-sm:text-sm">
                Proof of Ownership
              </h3>
              <p className="text-gray-700 text-xs sm:text-sm lg:text-base">
                The Registration Certificate (RC) is the official proof of your
                ownership.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-4 p-2 sm:p-4 bg-blue-50 rounded-xl">
            <div className="bg-white p-2 rounded-lg shadow-sm">
              <FaFileAlt className="text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-1 max-sm:text-sm">
                Safety & Record
              </h3>
              <p className="text-gray-700 text-xs sm:text-sm lg:text-base">
                In case of an accident or theft, it's easier to trace the
                vehicle because the RC contains complete details of the car.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-4 p-2 sm:p-4 bg-blue-50 rounded-xl">
            <div className="bg-white p-2 rounded-lg shadow-sm">
              <FaBalanceScale className="text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-1 max-sm:text-sm">
                Road Tax & Rules
              </h3>
              <p className="text-gray-700 text-xs sm:text-sm lg:text-base">
                Registration ensures payment of road tax and compliance with RTA
                rules.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-4 p-2 sm:p-4 bg-blue-50 rounded-xl">
            <div className="bg-white p-2 rounded-lg shadow-sm">
              <FaShieldAlt className="text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-1 max-sm:text-sm">
                RTO Related Processes
              </h3>
              <p className="text-gray-700 text-xs sm:text-sm lg:text-base">
                The RC is essential for all RTO-related work like ownership
                transfer, NOC, HP Enter, HP Cancel, fitness permit, and
                endorsement.
              </p>
            </div>
          </li>
        </ul>
      </div>
      <div className="flex-1 max-md:hidden">
        {isLoading ? (
          <div className="w-full max-w-[500px] h-[300px] mx-auto bg-gray-200 animate-pulse rounded-3xl"></div>
        ) : (
          images[0]?.url && (
            <Image
              src={images[0].url}
              alt="rc image"
              width={500}
              height={300}
              className="w-full max-w-[500px] mx-auto rounded-3xl"
              loading="lazy"
            />
          )
        )}
      </div>
    </div>
  );
};

export default RegistrationImportance;
