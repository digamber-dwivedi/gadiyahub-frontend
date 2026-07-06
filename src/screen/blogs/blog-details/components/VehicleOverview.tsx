import { SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import React from "react";
import { FiCalendar, FiSettings, FiStar, FiTrendingUp } from "react-icons/fi";

const VehicleOverview = () => {
  return (
    <SectionWrapper className="!bg-white !border-0 lg:mt-16">
        <div id="blog-content"/>
        <SectionHeading title="Vehicle Overview" subtitle="Read Now" align="center" showUnderline />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-10 items-center my-8" >
        {/* Vehicle Image */}
        <div className="relative">
          <img
            src="/assets/ic_blog/demo-img.png"
            alt="BMW Two Wheeler"
            className="w-full rounded-2xl shadow-lg object-cover"
          />
          <span className="absolute top-4 left-4 bg-yellow-400 text-black px-3 py-1 text-xs font-semibold rounded-full">
            BMW Motorrad
          </span>
        </div>

        {/* Vehicle Info */}
        <div className=" space-y-2 lg:space-y-6">
          <div>
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-4xl font-bold text-gray-900">
              BMW G 310 R
            </h2>
            <p className="mt-2 lg:mt-3 text-gray-600 leading-relaxed max-sm:text-xs max-lg:text-sm">
              The BMW G 310 R is a premium street motorcycle designed for urban
              riders who demand style, performance, and agility. With its
              striking looks, advanced German engineering, and everyday comfort,
              the G 310 R perfectly balances power with practicality. This bike
              brings the heritage of BMW Motorrad into the entry-level
              performance segment, making it accessible yet aspirational.
            </p>
          </div>

          {/* Quick Specs */}
          <div className="grid grid-cols-2 gap-2 md:gap-6">
            <div className="flex items-center gap-3">
              <FiCalendar className="text-yellow-500 text-xl" />
              <div>
                <p className="sm:text-sm text-xs text-gray-500">Launch Year</p>
                <p className="font-semibold max-lg:text-sm max-sm:text-xs">2018</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <FiSettings className="text-yellow-500 text-xl" />
              <div>
                <p className="sm:text-sm text-xs text-gray-500">Engine</p>
                <p className="font-semibold max-lg:text-sm max-sm:text-xs">313cc, Single-Cylinder</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <FiTrendingUp className="text-yellow-500 text-xl" />
              <div>
                <p className="sm:text-sm text-xs text-gray-500">Power</p>
                <p className="font-semibold max-lg:text-sm max-sm:text-xs">34 HP @ 9,500 rpm</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <FiStar className="text-yellow-500 text-xl" />
              <div>
                <p className="sm:text-sm text-xs text-gray-500">Mileage</p>
                <p className="font-semibold max-lg:text-sm max-sm:text-xs">30 km/l (approx)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default VehicleOverview;
