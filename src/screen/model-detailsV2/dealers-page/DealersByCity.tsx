"use client";

import { useState } from "react";
import Image from "next/image";
import { imageCities } from "./data/Dealersdata";
import DealerSectionHeader from "./common/DealerSectionHeader";

type Props = {
  onSelect?: (city: string) => void; //  made optional
};

export default function DealersByCity({ onSelect }: Props) {
  const INITIAL_COUNT = 10;

  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const handleToggle = () => {
    if (visibleCount >= imageCities.length) {
      setVisibleCount(INITIAL_COUNT);
    } else {
      setVisibleCount((prev) => prev + 5);
    }
  };

  const handleCityClick = (city: string) => {
    if (typeof onSelect === "function") {
      onSelect(city);
    } else {
      console.warn("onSelect is not provided");
    }
  };

  const visibleCities = imageCities.slice(0, visibleCount);

  return (
    <section className="bg-white p-[16px_12px] md:p-4 xl:p-5 rounded-lg md:rounded-xl drop-shadow-lg">
      <DealerSectionHeader
        title="Dealers in Major Cities"
        description="Find trusted dealers across top cities, offering quick access to products, better availability, and reliable local support—all close to you."
      />

      <div>
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-5 mt-4 sm:mt-6">
          {visibleCities.map((item, index) => (
            <div
              key={`${item.city}-${index}`}
              onClick={() => handleCityClick(item.city)}
              className="relative w-full md:h-[116px]  rounded-lg overflow-hidden cursor-pointer flex-shrink-0 group"
            >
              <Image
                src={item.img}
                alt={item.city}
                width={208}
                height={116}
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300 "
              />

              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {item.city}
                </span>
              </div>
            </div>
          ))}
        </div>
        {/* Load More / Less Button */}
        {imageCities.length > INITIAL_COUNT && (
          <button
            onClick={handleToggle}
            className="mx-auto bg-primary border border-primary text-white hover:text-primary px-4 py-2 rounded-md hover:bg-transparent transition duration-300 cursor-pointer font-medium max-sm:text-sm flex-shrink-0 mt-8 xl:mt-10 flex justify-center "
          >
            {visibleCount >= imageCities.length ? "Load less" : "Load more"}
          </button>
        )}
      </div>
    </section>
  );
}
