import React from "react";
import { rtoPlateData } from "../data/OnRoadData";
import { GoLaw } from "react-icons/go";
import { FaArrowRight } from "react-icons/fa";
import Link from "next/link";

const RTAInfoPage = () => {
  return (
    <section className="p-[16px_8px] sm:p-[16px_12px] xl:p-[24px_16px] bg-white drop-shadow-sm rounded-lg sm:rounded-xl space-y-3 sm:space-y-4 xl:space-y-5">
      {/* title description */}
      <div className="">
        <h2 className="text-xl sm:text-2xl font-semibold leading-[140%]">
          {" "}
          <span className="text-primary">Hansi RTA (HR21)</span> Vehicle
          Registration, Number Series and Fancy Number Guide
        </h2>
        <p className="text-sm sm:text-base text-[#47464F] leading-[150%] w-full max-w-[950px] ">
          Navigate the official registration landscape of Hansi with precision.
          Our comprehensive guide simplifies the state-mandated RTA processes
          for every vehicle owner.
        </p>
      </div>

      {/* content */}
      <div className="flex max-md:flex-col gap-4 md:gap-6 pt-4 sm:pt-5">
        <div className="border border-[#E8EEF5] rounded-lg sm:rounded-xl  p-[16px_8px] w-full max-w-[850px] h-fit">
          <div>
            <p className="text-xs sm:text-sm uppercase font-medium tracking-[0.7px] text-primary pb-4">
              REGISTRATION AUTHORITY
            </p>

            <div>
              {" "}
              <h3 className="text-base sm:text-lg font-semibold leading-[140%]">
                What is Hansi RTA Code (HR 21)?
              </h3>
              <p className="text-[#47464F] text-sm sm:text-base leading-[150%]">
                Hansi Vehicle (Cars, Bikes & Scooters) Registration Code is{" "}
                <span className="font-semibold text-primary">HR21</span> only
                for Private vehicle (White number plate).
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mt-4 sm:mt-5">
            {rtoPlateData.map((item, index) => (
              <div
                key={index}
                className="border border-[#E8EEF5] rounded-lg p-3"
              >
                <h4 className="font-semibold">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
        {/* example content  */}
        <div className="space-y-4 sm:space-y-5 w-full max-w-[650px]">
          <div className="border border-[#070235]/10 rounded-lg sm:rounded-xl   p-[16px_8px] sm:p-[20px_16px] bg-[#070235]/5">
            <span className="p-[10px_12px] text-base sm:text-lg font-semibold tracking-[5px] bg-white rounded-lg border border-[#E8EEF5]">
              HR 21 A XXXX
            </span>
            <div className="pt-4">
              <h6 className="text-sm sm:text-base font-semibold leading-[140%]">
                Example Assignment
              </h6>
              <p className="text-[#47464F] text-sm sm:text-base leading-[150%]">
                Vehicle is registered in Hansi RTA under Haryana state, it
                belongs to series A and has been allotted unique vehicle number
                XXXX.
              </p>
            </div>
          </div>
          <div className="border border-[#070235]/10 rounded-lg sm:rounded-xl p-[16px_8px] sm:p-[20px_16px] bg-[#070235]/5">
            <h6 className="text-sm sm:text-base font-semibold leading-[140%]">
              If Private Vehicle Use for Commercial Purposes
            </h6>
            <p className="text-[#47464F] text-sm sm:text-base leading-[150%]">
              If you want to use your car, bike, or tractor for commercial work
              such as taxi or transport services, you must get a Commercial
              Registration (Yellow Number Plate) from the RTA. This registration
              is issued by the RTA of your home district, not the city where you
              currently live. For example, a private vehicle in Hansi may get an{" "}
              <span className="font-semibold">HR21</span> number, but a
              commercial vehicle from the same district (Hisar) will receive an{" "}
              <span className="font-semibold">HR39</span> number.
            </p>
          </div>
        </div>
      </div>

      {/* Legal Registration Rule */}
      <div className="p-[16px_8px] sm:p-[16px_12px]  bg-white drop-shadow-sm rounded-lg sm:rounded-xl space-y-3 sm:space-y-4 border-l-3 border-primary ">
        {/* title */}
        <div className="flex gap-2 sm:gap-3 items-center">
          {/* icon  */}
          <span className="bg-[#0051D5]/10 rounded-sm sm:rounded-lg flex items-center justify-center w-8 h-8 sm:w-12 sm:h-12">
            <GoLaw className="text-primary text-xl sm:text-2xl" />
          </span>
          <div>
            <h3 className="text-base sm:text-lg font-semibold leading-[140%]">
              Legal Registration Rule
            </h3>
            <p className="text-[#47464F] text-xs sm:text-sm leading-[150%]">
              Residency Compliance Requirement
            </p>
          </div>
        </div>
        {/* desc  */}
        <p className="text-sm sm:text-base text-[#47464F] leading-[150%] pb-4 ">
          If your Aadhar Card, Family ID, Voter ID, or address proof shows a
          Hansi address, your new vehicle registration{" "}
          <span className="font-semibold">(Car, Bike, or Scooty)</span>
          will be processed under HR 21, regardless of the dealership's
          location.
        </p>

        <div className="p-[16px_8px]  bg-[#E8EEF5] drop-shadow-sm border border-primary/10 rounded-lg">
          <div className="bg-primary rounded-full p-[4px_16px] w-fit text-white text-[10px] uppercase font-medium tracking-[0.7px] -mt-7 ml-2 z-10">
            SCENARIO
          </div>
          <p className="text-sm sm:text-base font-medium leading-[150%] italic ">
            "Purchasing from a Karnal dealer? If you live in Hansi, your vehicle
            will still be registered as HR21."
          </p>
        </div>
      </div>

      {/* btn  */}

      <Link href="/rta-information" className="flex justify-center mt-5">
        <button className="mx-auto bg-primary border border-primary text-white hover:text-primary px-8 xl:px-12 py-2 rounded-full hover:bg-transparent transition duration-300 cursor-pointer font-medium max-sm:text-sm inline-flex items-center gap-2 w-fit">
          View All RTA Details{" "}
          <span>
            <FaArrowRight className="text-white group-hover:text-primary text-base" />
          </span>
        </button>
      </Link>
    </section>
  );
};

export default RTAInfoPage;
