import { SectionWrapper } from "@/components/comman";
import React from "react";
import { FaIdCard, FaExclamationTriangle } from "react-icons/fa";
import Image from "next/image";
import { imagesProps } from "../type";

const DrivingLicenseInfo: React.FC<imagesProps> = ({ images, isLoading }) => {
  return (
    <SectionWrapper className="overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 transform transition-all duration-300 !border-0 !bg-white">
      {/* Text Content Section */}
      <div className="flex flex-col justify-center space-y-4 lg:space-y-6">
        <div className="flex items-center mb-4">
          <div className="bg-blue-100 p-3 rounded-full mr-4">
            <FaIdCard className="text-primary text-2xl" />
          </div>
          <h1 className="sm:text-xl text-lg lg:text-3xl font-bold text-primary">
            What is a Driving License and Why is it Important?
          </h1>
        </div>

        <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
          A driving license is a legal document that allows you to drive a
          vehicle on public roads.
        </p>

        <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-primary">
          <p className="text-gray-700 max-sm:text-xs max-lg:text-sm">
            It is an official document issued by the RTO (Regional Transport
            Office). It not only gives you permission but also proves that you
            have the proper driving skills. Driving without a license is
            illegal.
          </p>
        </div>

        <div className="bg-blue-50 p-4 border-l-4 border-primary rounded-xl">
          <div className="flex items-center mb-2">
            <FaExclamationTriangle className="text-yellow-500 mr-2" />
            <h2 className="lg:text-xl text-sm sm:text-lg font-semibold text-primary">
              According to Motor Vehicle Act, 1988:
            </h2>
          </div>
          <ul className="space-y-2 sm:space-y-4">
            <li className="flex items-start">
              <div className="w-3 h-3 bg-primary rounded-full mt-2 mr-4 flex-shrink-0"></div>
              <div>
                <h4 className="font-semibold text-primary mb-1 max-sm:text-sm">
                  Section 3(1):
                </h4>
                <p className="text-gray-700 max-sm:text-xs max-lg:text-sm">
                  No person can drive a vehicle on the road without a valid
                  driving license.
                </p>
              </div>
            </li>

            <li className="flex items-start">
              <div className="w-3 h-3 bg-primary rounded-full mt-2 mr-4 flex-shrink-0"></div>
              <div>
                <h4 className="font-semibold text-primary mb-1 max-sm:text-sm">
                  Section 4:
                </h4>
                <p className="text-gray-700 max-sm:text-xs max-lg:text-sm">
                  The minimum age to get a license is 18 years.
                </p>
              </div>
            </li>

            <li className="flex items-start">
              <div className="w-3 h-3 bg-primary rounded-full mt-2 mr-4 flex-shrink-0"></div>
              <div>
                <h4 className="font-semibold text-primary mb-1 max-sm:text-sm">
                  18 years:
                </h4>
                <p className="text-gray-700 max-sm:text-xs max-lg:text-sm">
                  You can drive motorcycles with gear and cars (LMV).
                </p>
              </div>
            </li>

            <li className="flex items-start">
              <div className="w-3 h-3 bg-primary rounded-full mt-2 mr-4 flex-shrink-0"></div>
              <div>
                <h4 className="font-semibold text-primary mb-1 max-sm:text-sm">
                  20 years:
                </h4>
                <p className="text-gray-700 max-sm:text-xs max-lg:text-sm">
                  You can drive commercial vehicles like taxis, buses, and
                  trucks.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
      {/* Image Section */}
      <div className="relative flex flex-col items-center justify-center max-md:hidden">
        <div className="relative w-full max-w-md">
          {isLoading ? (
            <div className="w-full h-[600px] bg-gray-200 animate-pulse rounded-xl"></div>
          ) : (
            images[0]?.url && (
              <Image
                src={images[0].url}
                alt="Driving License"
                width={500}
                height={300}
                className="relative w-full rounded-xl"
                loading="lazy"
              />
            )
          )}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default DrivingLicenseInfo;
