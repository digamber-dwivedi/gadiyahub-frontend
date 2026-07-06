"use client";
import React, { useState } from "react";
import { IoIosArrowUp } from "react-icons/io";
import { vehicleColorData } from "./data/HighlightsData";
import { IoColorPaletteOutline } from "react-icons/io5";

const ColorOptions = () => {
  const { vehicleAName, vehicleBName, colorsA, colorsB, includesA, includesB } =
    vehicleColorData;

  const [isOpen, setIsOpen] = useState(true);

  return (
    <section className="bg-[#E8EEF5] w-full p-4 lg:p-6 rounded-xl mt-6">
      {/* TITLE */}
      <div
        className="flex items-center justify-between cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-1 sm:gap-2">
          <span>
            <IoColorPaletteOutline className="text-lg sm:text-2xl" />
          </span>
          <h4 className="text-lg md:text-xl font-semibold">Colour options</h4>
        </div>

        <span
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-0" : "rotate-180"
          }`}
        >
          <IoIosArrowUp />
        </span>
      </div>

      {/* COLORS */}
      {isOpen && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Vehicle A */}
          <div>
            <h5 className="text-sm sm:text-base font-semibold text-[#B52619] mb-3">
              {vehicleAName} Colors
            </h5>
            <div className="flex flex-wrap gap-3">
              {colorsA.map((color, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-white px-3 py-[6px] sm:py-2 rounded-md "
                >
                  <span
                    className="w-4 h-4 rounded-full border"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="text-sm">{color.name}</span>
                </div>
              ))}
            </div>
            <p className="text-xs sm:text-sm text-[#75777A] mt-3 max-w-[440px]">
              Includes: {includesA.join(", ")}.
            </p>
          </div>

          {/* Vehicle B */}
          <div>
            <h5 className="text-sm sm:text-base font-semibold text-[#13677B] mb-3">
              {vehicleBName} Colors
            </h5>
            <div className="flex flex-wrap gap-3">
              {colorsB.map((color, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-white px-3 py-[6px] sm:py-2 rounded-md "
                >
                  <span
                    className="w-4 h-4 rounded-full border"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="text-sm">{color.name}</span>
                </div>
              ))}
            </div>
            <p className="text-xs sm:text-sm text-[#75777A] mt-3 max-w-[440px]">
              Includes: {includesB.join(", ")}.
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default ColorOptions;
