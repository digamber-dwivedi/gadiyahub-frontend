import { SectionWrapper } from "@/components/comman";
import React from "react";
import {
  FaFileAlt,
  FaShieldAlt,
  FaExclamationTriangle,
  FaClipboardCheck,
} from "react-icons/fa";
import { imagesProps } from "../type";

const DuplicateRCinfo: React.FC<imagesProps> = ({ images }) => {
  return (
    <SectionWrapper className="!bg-white !border-0">
      <div className="flex flex-col min-[930px]:flex-row items-center gap-8 lg:p-6">
        {/* Text Content */}
        <div className="flex-1">
          <div className="flex items-center mb-4">
            <div className="bg-blue-100 p-3 rounded-full mr-4">
              <FaFileAlt className="text-primary text-2xl" />
            </div>
            <h2 className="text-lg sm:text-xl lg:text-3xl font-bold text-primary">
              Duplicate RC (Registration Certificate)
            </h2>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-primary mb-2 flex items-center">
              <FaExclamationTriangle className="text-yellow-500 mr-2" />
              Introduction
            </h3>
            <p className="text-gray-700 max-lg:text-sm">
              Duplicate RC is an official copy issued by the RTO when the
              original RC is lost, stolen, damaged, or torn. The RC is proof of
              vehicle ownership and registration. Without a valid RC, it is
              illegal to drive the vehicle on the road. Therefore, obtaining a
              duplicate RC is necessary.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-primary">
              <div className="flex items-center mb-2">
                <FaShieldAlt className="text-primary mr-2" />
                <h4 className="font-semibold">Legal Requirement</h4>
              </div>
              <p className="text-sm text-gray-600">
                Mandatory document for all vehicle owners
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-green-500">
              <div className="flex items-center mb-2">
                <FaClipboardCheck className="text-green-500 mr-2" />
                <h4 className="font-semibold">Quick Process</h4>
              </div>
              <p className="text-sm text-gray-600">
                Simple application with minimal documentation
              </p>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="flex-1 max-[930px]:hidden">
          <div>
            {images[0]?.url && (
              <img
                src={images[0]?.url}
                alt="Duplicate RC Illustration"
                className="rounded-lg w-full transform hover:scale-105 transition-transform duration-300"
              />
            )}

            <div className="mt-4 bg-white p-4 rounded-lg shadow-sm bg-gradient-to-br from-blue-100 to-indigo-100">
              <p className="text-sm text-gray-600 text-center">
                Apply for your duplicate RC through our streamlined process
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default DuplicateRCinfo;
