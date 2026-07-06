import { SectionWrapper } from "@/components/comman";
import React from "react";
import { imagesProps } from "../type";
import Image from "next/image";

const LicenseRenewalSection: React.FC<imagesProps> = ({
  images,
  isLoading,
}) => {
  return (
    <SectionWrapper className="!bg-white rounded-2xl overflow-hidden my-6 sm:my-10">
      <div className="flex flex-col lg:flex-row">
        <div className="lg:w-2/3 space-y-2 lg:space-y-4 pr-0 lg:pr-8">
          <h2 className="sm:text-xl text-lg lg:text-3xl font-bold text-transparent bg-clip-text text-start bg-gradient-to-r from-primary to-secondary">
            Why Renewing Your Driving License is Essential
          </h2>
          <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
            Driving licenses have limited validity periods and must be renewed
            to maintain your driving privileges legally.
          </p>

          <div className="sm:grid flex overflow-auto sm:grid-cols-3 gap-2 md:gap-4 mb-6 ">
            <div className="bg-indigo-50 p-2 md:p-4 max-sm:max-w-[160px] max-sm:flex-shrink-0 rounded-xl border border-indigo-100 text-center">
              <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">📅</span>
              </div>
              <h4 className="font-semibold max-sm:text-sm text-indigo-700 mb-1">
                Permanent License
              </h4>
              <p className="sm:text-sm text-xs text-gray-600">
                20 years or until age 50
              </p>
            </div>

            <div className="bg-purple-50 p-2 md:p-4 max-sm:max-w-[160px] max-sm:flex-shrink-0 rounded-xl border border-purple-100 text-center">
              <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🚛</span>
              </div>
              <h4 className="font-semibold max-sm:text-sm text-purple-700 mb-1">
                Commercial License
              </h4>
              <p className="sm:text-sm text-xs text-gray-600">
                Valid for 5 years
              </p>
            </div>

            <div className="bg-blue-50 p-2 md:p-4 max-sm:max-w-[160px] max-sm:flex-shrink-0 rounded-xl border border-blue-100 text-center">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🌎</span>
              </div>
              <h4 className="font-semibold max-sm:text-sm text-primary mb-1">
                International License
              </h4>
              <p className="sm:text-sm text-xs text-gray-600">
                Valid for 1 year
              </p>
            </div>
          </div>

          <div className="bg-red-50 border-l-4 border-red-500 p-2 md:p-4 rounded-r-lg mb-6">
            <p className="text-red-700 font-medium max-sm:text-sm">
              ⚠️ After expiration, it is illegal to drive. You must renew your
              license promptly.
            </p>
          </div>

          <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-800 mt-8 sm:mt-6 mb-4 flex items-center">
            <span className="bg-indigo-100 text-primary p-2 rounded-lg mr-3">
              ⚠️
            </span>
            Consequences of Driving with an Expired License
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-2 md:p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start mb-3">
                <div className="bg-red-100 p-2 rounded-lg mr-4">
                  <span className="text-red-600 text-xl">⚖️</span>
                </div>
                <h4 className="font-semibold text-gray-800">Legal Problems</h4>
              </div>
              <p className="text-gray-600 text-sm">
                Traffic police may fine you, issue challans, or even cancel your
                license entirely.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-2 md:p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start mb-3">
                <div className="bg-amber-100 p-2 rounded-lg mr-4">
                  <span className="text-amber-600 text-xl">💸</span>
                </div>
                <h4 className="font-semibold text-gray-800">
                  Financial Problems
                </h4>
              </div>
              <p className="text-gray-600 text-sm">
                Insurance claims may be rejected after accidents, leaving you
                personally liable for all damages.
              </p>
            </div>
          </div>
        </div>
        <div className="lg:w-1/3 mt-8 lg:mt-0 max-lg:hidden">
          {isLoading ? (
            <div className="w-full h-[300px] bg-gray-200 animate-pulse rounded-lg" />
          ) : (
            images[0]?.url && (
              <Image
                src={images[0].url}
                alt="document required"
                width={500}
                height={500}
                className="w-full h-auto rounded-lg"
                loading="lazy"
              />
            )
          )}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default LicenseRenewalSection;
