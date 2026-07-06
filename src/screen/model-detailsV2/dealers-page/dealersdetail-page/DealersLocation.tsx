import React from "react";
import Link from "next/link";
import { showrooms } from "../data/Dealersdata";
import ShowroomCard from "./ShowRoomCard";
import DealerSectionHeader from "../common/DealerSectionHeader";

const DealersLocation = () => {
  return (
    <section className="bg-[#E8EEF5] p-[16px_12px] md:p-4 xl:p-5 rounded-lg md:rounded-xl drop-shadow-lg">
      {/* Header */}
      <div className="flex items-end lg:items-center lg:justify-between max-lg:flex-col">
        <DealerSectionHeader
          title="32 Car Dealer Network In New Delhi"
          description="Find trusted car dealers across New Delhi with easy access to contact details, locations, and services."
        />

        <Link href="#all-dealers">
          <button className="lg:mx-auto bg-primary border border-primary text-white hover:text-primary px-4 py-2 rounded-md hover:bg-transparent transition duration-300 mt-6">
            View All Dealers
          </button>
        </Link>
      </div>

      {/* Content */}
      <div className="flex max-lg:flex-col gap-6 2xl:gap-10 mt-6 w-full">
        {/* LEFT: Cards */}
        <div className="w-full">
          {showrooms.map((item) => (
            <ShowroomCard key={item.id} showroom={item} />
          ))}
        </div>

        {/* RIGHT: Map */}
        <div className="w-full bg-white p-3 lg:w-[60%] h-[400px] rounded-xl overflow-hidden">
          <iframe
            className="rounded-xl"
            src="https://www.google.com/maps?q=New+Delhi&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default DealersLocation;
