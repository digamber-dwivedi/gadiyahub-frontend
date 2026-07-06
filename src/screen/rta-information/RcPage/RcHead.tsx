import { SectionWrapper } from "@/components/comman";
import React from "react";
import { FaIdCard } from "react-icons/fa";
import Image from "next/image";
import { imagesProps } from "../type";

const RcHead: React.FC<imagesProps> = ({ images, isLoading }) => {
  return (
    <SectionWrapper className="p-2 space-y-10 md:space-y-16">
      <div className="flex flex-col justify-between md:flex-row items-center gap-4 lg:gap-10 lg:bg-white rounded-2xl lg:p-10 transition-all ">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2 sm:mb-5">
            <div className="bg-blue-100 p-3 rounded-full">
              <FaIdCard className="text-primary text-xl" />
            </div>
            <h2 className="sm:text-2xl text-lg lg:text-3xl font-bold text-primary">
              What is Vehicle Registration (RC)?
            </h2>
          </div>
          <p className="text-gray-700 text-xs sm:text-sm lg:text-lg mb-4 sm:mb-6 leading-relaxed">
            According to Section 39 of the Motor Vehicles Act, 1988, it is
            compulsory to register your vehicle at the RTO/RTA/DTO. An RC is an
            official document that contains the vehicle number, owner's name,
            engine and chassis number, fuel type, and registration validity.
          </p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <div className="bg-blue-100 p-1 rounded-full mt-1">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
              </div>
              <span className="text-gray-700 max-sm:text-xs max-lg:text-sm">
                Vehicle registration is an official process where you register
                your vehicle with the Regional Transport Authority (RTA)
                records.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="bg-blue-100 p-1 rounded-full mt-1">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
              </div>
              <span className="text-gray-700 max-sm:text-xs max-lg:text-sm">
                After this process, the vehicle gets a unique registration
                number (number plate) which is its identity.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="bg-blue-100 p-1 rounded-full mt-1">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
              </div>
              <span className="text-gray-700 max-sm:text-xs max-lg:text-sm">
                This is a legal requirement and driving a vehicle on public
                roads without registration is not allowed.
              </span>
            </li>
          </ul>
        </div>
        <div className="flex-1 max-md:hidden">
          {isLoading ? (
            <div className="w-full max-w-[500px] h-[300px] mx-auto bg-gray-200 animate-pulse rounded-xl"></div>
          ) : (
            images[0]?.url && (
              <Image
                src={images[0].url}
                alt="rc image"
                width={500}
                height={300}
                className="w-full max-w-[500px] mx-auto rounded-xl"
                loading="lazy"
              />
            )
          )}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default RcHead;
