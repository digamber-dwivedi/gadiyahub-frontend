import React from "react";
import { SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";

const VehicleExterior = () => {
  return (
    <>
      {/* Exterior Section */}
      <SectionWrapper className="rounded-2xl lg:my-16">
        <SectionHeading
          title="Exterior Design"
          subtitle="Read Now"
          align="center"
          showUnderline
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mt-8">
          {/* Content Section */}
          <div className=" space-y-2 sm:space-y-5">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-4xl font-bold text-gray-900">
              Bold & Aggressive Exterior Design
            </h2>
            <p className="text-gray-600 leading-relaxed  max-sm:text-xs max-lg:text-sm">
              The <span className="font-semibold">BMW G 310 R</span> stands out
              with its sharp, aggressive streetfighter styling inspired by its
              elder siblings in the BMW Motorrad family. The sculpted fuel tank,
              dynamic lines, and aerodynamic bodywork give it a sporty stance
              that commands attention on the road. Its muscular design emphasizes
              both strength and agility, making it ideal for urban as well as
              highway rides.
            </p>
            <p className="text-gray-600 leading-relaxed  max-sm:text-xs max-lg:text-sm">
              Premium touches like the{" "}
              <span className="font-semibold">LED headlamp with DRLs</span>,
              golden USD front forks, and crisp tail section highlight BMW’s
              attention to detail. The exposed frame and striking alloy wheels
              further enhance its aggressive street character while maintaining a
              sleek and modern aesthetic.
            </p>
            <p className="text-gray-600 leading-relaxed  max-sm:text-xs max-lg:text-sm">
              Every element of the exterior has been engineered not just for
              looks but also for aerodynamics and riding comfort — giving riders
              a perfect blend of performance and style.
            </p>
          </div>

          {/* Image Section */}
          <div className="relative">
            <img
              src="/assets/ic_blog/demo-img.png"
              alt="BMW G 310 R Exterior"
              className="w-full rounded-2xl shadow-lg object-cover"
            />
            <span className="absolute top-4 left-4 bg-yellow-400 text-black px-3 py-1 text-xs font-semibold rounded-full">
              Exterior Design
            </span>
          </div>
        </div>
      </SectionWrapper>

      {/* Interior Section */}
      <SectionWrapper className="!bg-white !border-0">
        <SectionHeading
          title="Interior Design"
          subtitle="Read Now"
          align="center"
          showUnderline
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mt-8">
          {/* Image Section */}
          <div className="relative order-2 lg:order-1">
            <img
              src="/assets/ic_blog/demo-img.png"
              alt="BMW G 310 R Interior"
              className="w-full rounded-2xl shadow-lg object-cover"
            />
            <span className="absolute top-4 left-4 bg-yellow-400 text-black px-3 py-1 text-xs font-semibold rounded-full">
              Interior Design
            </span>
          </div>

          {/* Content Section */}
          <div className=" space-y-2 sm:space-y-5 order-1 lg:order-2">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-4xl font-bold text-gray-900">
              Comfort & Rider-Centric Interior
            </h2>
            <p className="text-gray-600 leading-relaxed  max-sm:text-xs max-lg:text-sm">
              While motorcycles don’t have traditional interiors, the{" "}
              <span className="font-semibold">BMW G 310 R</span> ensures the
              rider’s cockpit is modern, comfortable, and highly functional. The
              ergonomics have been finely tuned to provide a natural and upright
              seating position, ensuring comfort during both city commutes and
              long-distance rides.
            </p>
            <p className="text-gray-600 leading-relaxed  max-sm:text-xs max-lg:text-sm">
              The digital LCD instrument cluster delivers clear information such
              as speed, RPM, fuel level, gear indicator, and trip details — all
              designed to keep the rider fully informed without distractions.
            </p>
            <p className="text-gray-600 leading-relaxed  max-sm:text-xs max-lg:text-sm">
              Wide handlebars, comfortable seat padding, and precise switchgear
              layout create an intuitive and premium rider experience. BMW has
              focused on ensuring that every control is within easy reach,
              highlighting their rider-first philosophy.
            </p>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
};

export default VehicleExterior;
