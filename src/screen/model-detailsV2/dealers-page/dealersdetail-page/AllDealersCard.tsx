import React from "react";
import DealerSectionHeader from "../common/DealerSectionHeader";
import { MdOutlineCall, MdOutlineEmail } from "react-icons/md";
import { FaRegMap } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import Link from "next/link";
import { dealers } from "../data/Dealersdata";

const AllDealersCard = () => {
  return (
    <section
      id="all-dealers"
      className="bg-white p-[16px_12px] md:p-4 xl:p-5 rounded-lg md:rounded-xl drop-shadow-sm"
    >
      <div>
        <DealerSectionHeader
          title={`${dealers.length} Car Dealers in New Delhi`}
          description=""
        />

        {/* mapped cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5 mt-5 ">
          {dealers.map((dealer) => (
            <div
              key={dealer.id}
              className="bg-white p-[16px_12px] md:p-4 xl:p-5 rounded-lg md:rounded-xl drop-shadow-lg flex flex-col gap-3 md:gap-4"
            >
              <h3 className="text-base sm:text-lg md:text-xl font-medium leading-[120%]">
                {dealer.name}
              </h3>

              <ul className="flex flex-col gap-2">
                {/* Phone */}
                <Link href={`tel:${dealer.phone}`}>
                  <li className="text-[#566166] text-sm md:text-base font-medium flex items-center gap-2">
                    <MdOutlineCall className="text-base" />
                    {dealer.phone}
                  </li>
                </Link>

                {/* Email */}
                <Link href={`mailto:${dealer.email}`}>
                  <li className="text-[#566166] text-sm md:text-base font-medium flex items-center gap-2">
                    <MdOutlineEmail className="text-base" />
                    {dealer.email}
                  </li>
                </Link>

                {/* Address */}
                <li className="text-[#566166] text-sm md:text-base font-medium flex items-center gap-2">
                  <IoLocationOutline className="text-base" />
                  {dealer.address}
                </li>
              </ul>

              {/* line */}
              <div className="bg-[#E8EEF5] w-full h-[2px]"></div>

              {/* buttons */}
              <div className="flex items-center gap-3 md:gap-4">
                <Link href={dealer.detailsUrl} className="w-full">
                  <button className="w-full max-w-[336px] text-sm md:text-base font-medium bg-[#E8EEF5] py-2  rounded-lg text-center cursor-pointer">
                    View Details
                  </button>
                </Link>

                <Link href={dealer.mapUrl} target="_blank">
                  <button className="h-8 w-8 md:w-[42px] md:h-[42px] rounded-lg bg-[#E8EEF5] flex items-center justify-center cursor-pointer">
                    <FaRegMap />
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AllDealersCard;
