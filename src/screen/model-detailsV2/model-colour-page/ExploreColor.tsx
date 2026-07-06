import type { ColourAlternativeItem } from "@/v2/domains/newVehicle/types/colours.types";
import Image from "next/image";
import React from "react";

type Props = {
  modelName?: string;
  vehicles?: ColourAlternativeItem[];
};

const ExploreColor: React.FC<Props> = ({ modelName = "", vehicles = [] }) => {
  if (!vehicles.length) return null;

  return (
    <section className="w-full bg-white rounded-lg md:rounded-xl drop-shadow-lg flex flex-col gap-5 md:gap-6 p-[20px_12px] sm:p-[24px_16px] xl:p-[40px_24px]">
      <h2 className="sm:text-2xl text-lg font-semibold mb-3">
        Explore Colours Options for {""}
        <span className="text-primary">{modelName}</span> Alternatives
      </h2>

      {/*  Scroll Container */}
      <div className="flex gap-4 overflow-x-scroll whitespace-nowrap no-scrollbar">
        {vehicles.map((vehicle) => (
          <div
            key={vehicle.id}
            className="flex-shrink-0 min-w-[280px] sm:min-w-[420px] border border-[#E8EEF5] rounded-lg md:rounded-xl p-[12px_8px] md:p-[16px_12px] flex max-md:flex-col gap-4 md:gap-5 items-center"
          >
            {/* image */}
            <Image
              src={vehicle.image}
              alt={vehicle.name}
              width={250}
              height={136}
              className="rounded-lg"
            />

            {/* line */}
            <div className="w-[2px] h-[196px] bg-[#E8EEF5] max-md:hidden"></div>

            {/* content */}
            <div className="flex flex-col gap-3 md:gap-4 w-full">
              {/* title and price */}
              <div>
                <h4 className="text-sm sm:text-base font-semibold leading-[150%]">
                  {vehicle.name}
                </h4>
                <h3 className="text-primary text-base sm:text-lg font-semibold">
                  {vehicle.priceRange}
                </h3>
              </div>

              {/* color section */}
              <div className="flex flex-col gap-2">
                <p className="text-[#808080] text-sm">
                  Available colour shades
                </p>

                <ul className="flex gap-3 items-center flex-wrap">
                  {vehicle.colors.map((color, index) => {
                    const gradient = color.includes("gradient");
                    return (
                      <li
                        key={`${vehicle.id}-${index}`}
                        className="h-6 w-6 rounded-full border border-[#D1D5DC]"
                        style={
                          gradient
                            ? { backgroundImage: color }
                            : { backgroundColor: color }
                        }
                      />
                    );
                  })}
                </ul>
              </div>

              {/* button */}
              <button className="text-primary max-sm:text-sm border border-primary rounded-[6px] w-full text-center px-3 py-[5px] cursor-pointer">
                {vehicle.name} Colours
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExploreColor;
