import { usedVehicles } from "@/components/mapping/Helper";
import Link from "next/link";
import React from "react";
import { FaRegHeart } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { RiShareFill } from "react-icons/ri";

const UsedVehDetail = () => {
  return (
    <>
      {usedVehicles.map((vehicle) => (
        <section
          key={vehicle.id}
          className="w-full lg:max-w-[480px] h-fit flex flex-col gap-5 md:gap-6 border border-[#E8EEF5] rounded-xl p-[20px_14px] sm:p-[20px_16px] md:p-[24px_28px]"
        >
          {/* mgf date  */}
          <div className="flex justify-between items-center">
            <span className="w-fit bg-[#E8EEF5] rounded p-[6px_12px] sm:p-[6px_16px] text-xs">
              Mfg Yr: {vehicle.year}
            </span>

            {/* like share btn  */}
            <div className="flex items-center gap-[6px]">
              <span className="cursor-pointer">
                <FaRegHeart />
              </span>
              <span className="cursor-pointer">
                <RiShareFill className="text-base" />
              </span>
            </div>
          </div>

          {/* model name and price section  */}
          <div className="flex flex-col gap-3 md:gap-4">
            {/* heading  */}
            <div className="flex flex-col gap-[6px] md:gap-2">
              <h3 className="text-xl md:text-2xl font-semibold leading-[24px]">
                {vehicle.name}
              </h3>

              <p className="text-[#6C6354] text-sm leading-normal ">
                {vehicle.description}{" "}
                <span className="underline font-medium cursor-pointer">
                  more
                </span>
              </p>
            </div>

            {/* vehicles details */}
            <div className="flex items-center gap-[10px] md:gap-[14px] ">
              <span className="w-fit bg-[#F5F5F5] text-[10px] sm:text-xs p-[3px_6px] rounded-[2px] ">
                {vehicle.reg}
              </span>
              <span className="w-fit bg-[#F5F5F5] text-[10px] sm:text-xs p-[3px_6px] rounded-[2px] ">
                {vehicle.owner}
              </span>
              <span className="w-fit bg-[#F5F5F5] text-[10px] sm:text-xs p-[3px_6px] rounded-[2px] ">
                {vehicle.fuel}
              </span>
              <span className="w-fit bg-[#F5F5F5] text-[10px] sm:text-xs p-[3px_6px] rounded-[2px] ">
                {vehicle.kms}
              </span>
            </div>

            {/* price  */}
            <div className="flex flex-col gap-1">
              <span className="text-[#6C6354] text-sm">Price</span>
              <div>
                <h4 className="text-lg md:text-xl text-primary font-bold leading-[18px] ">
                  {vehicle.price}
                </h4>
                <Link href="#" className="underline text-xs cursor-pointer">
                  EMI starts @ {vehicle.emi} /mo
                </Link>
              </div>
            </div>

            {/* location and contact btn  */}
            <div className="flex flex-col gap-5 md:gap-6 items-end">
              <div className="flex items-center gap-2">
                <span>
                  <FaLocationDot className="text-primary" />
                </span>
                <p className="text-xs">{vehicle.location}</p>
              </div>

              {/* divide line  */}
              <div className="bg-primary w-full h-[1px]"></div>

              {/* contact btn  */}
              <Link href="#" className="w-full">
                <button className="w-full bg-primary text-white text-base md:text-lg font-medium p-[8px_32px] border border-primary rounded-[10px] hover:bg-transparent hover:text-primary duration-300 cursor-pointer">
                  Contact Seller
                </button>
              </Link>
            </div>
          </div>
        </section>
      ))}
    </>
  );
};

export default UsedVehDetail;
