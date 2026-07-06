import React from "react";
import DealerSectionHeader from "../common/DealerSectionHeader";
import { nearbyCities } from "../data/Dealersdata";
import type { Citynearby } from "../types/Dealerstype";

const ExplorNearCity: React.FC = () => {
  return (
    <section className="bg-[#E8EEF5] p-3 sm:p-4 md:p-5 xl:p-6 rounded-lg md:rounded-xl drop-shadow-lg">
      {/* Title */}
      <DealerSectionHeader
        title="Explore Nearby Cities"
        description="Find authorized Tata dealers in surrounding areas of New Delhi. Connect with trusted dealers in nearby cities for better availability, competitive pricing, and reliable local support—all just a short drive away."
      />

      {/* City List */}
      <ul
        className="
          grid 
          grid-cols-2 
          sm:grid-cols-3 
          md:grid-cols-4 
          lg:grid-cols-5 
          xl:grid-cols-6 
          gap-3 sm:gap-4 mt-4
        "
      >
        {nearbyCities.map((city: Citynearby) => (
          <li
            key={city.id}
            className="
              w-full 
              text-center 
              bg-white 
              text-xs sm:text-sm md:text-base 
              font-medium 
              rounded-md sm:rounded-lg 
              py-2 sm:py-3 
              px-2 sm:px-4 
              transition
              cursor-pointer
            "
          >
            {city.name}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ExplorNearCity;
