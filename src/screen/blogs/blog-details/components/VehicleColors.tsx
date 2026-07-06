"use client";
import React, { useState } from "react";
import { SectionWrapper } from "@/components/comman";

const colors = [
  {
    name: "Onyx Black",
    hex: "#000000",
    img: "/assets/ic_blog/demo-img.png",
  },
  {
    name: "Arctic White",
    hex: "#F5F5F5",
    img: "/assets/ic_blog/demo-img.png",
  },
  {
    name: "Deep Blue",
    hex: "#1E3A8A",
    img: "/assets/ic_blog/demo-img.png",
  },
  {
    name: "Victory Red",
    hex: "#DC2626",
    img: "/assets/ic_blog/demo-img.png",
  },
  {
    name: "Metallic Gray",
    hex: "#6B7280",
    img: "/assets/ic_blog/demo-img.png",
  },
];

const VehicleColors = () => {
  const [activeColor, setActiveColor] = useState(colors[0]);

  return (
    <SectionWrapper className="rounded-2xl lg:my-16">
      <div className="text-center mb-4 lg:mb-10">
        <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold">Available Colors</h2>
        <div className="w-20 h-1 bg-red-500 mx-auto mt-2 rounded"></div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Image */}
        <div className="flex justify-center order-2 lg:order-1">
          <img
            src={activeColor.img}
            alt={activeColor.name}
            className="rounded-xl shadow-lg transition-all duration-500 w-[90%] max-h-[400px] object-contain"
          />
        </div>

        {/* Right Content */}
        <div className=" order-1 lg:order-2">
          <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-3">Express Your Style</h3>
          <p className="text-gray-600 mb-4 sm:mb-6 max-lg:text-sm max-sm:text-xs">
            The BMW two-wheeler is available in a stunning range of colors that
            highlight its bold and sporty design. From classy shades to striking
            hues, there's an option to match every personality.
          </p>

          {/* Tabs (Colors) */}
          <div className="max-lg:w-[95vw] overflow-x-auto">
            <div className="flex flex-nowrap gap-3 py-1 min-w-max">
              {colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setActiveColor(color)}
                  className="flex flex-col items-center cursor-pointer transition-all duration-300 shrink-0"
                >
                  <span
                    className={`lg:w-12 lg:h-12 w-10 h-10 rounded-full border-2 lg:border-4 ${activeColor.name === color.name
                        ? "border-primary scale-110"
                        : "border-gray-200"
                      }`}
                    style={{ backgroundColor: color.hex }}
                  ></span>
                  <span
                    className={`mt-2 text-nowrap text-sm ${activeColor.name === color.name
                        ? "font-semibold text-primary"
                        : "text-gray-600"
                      }`}
                  >
                    {color.name}
                  </span>
                </button>
              ))}
            </div>
          </div>


        </div>
      </div>
    </SectionWrapper>
  );
};

export default VehicleColors;
