import React from "react";
import SimilarVehicles from "./SimilarVehicles";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const CommonVehicle = () => {
  return (
    <section
      id="similarcar"
      className="w-full max-w-[1280px] mx-auto px-4 xl:px-0 mt-[60px] md:mt-20"
    >
      <div className="p-[20px] bg-white rounded-xl drop-shadow-[0_4px_8px_rgba(0,0,0,0.2)] flex flex-col gap-6 xl:gap-8">
        <div className="flex justify-between items-center">
          <h3 className="text-xl md:text-2xl xl:text-[32px] font-semibold">
            Similar Cars
          </h3>
          {/* NAVIGATION BUTTONS */}
          <div className="flex items-center gap-3 md:gap-5 xl:gap-6">
            <button className="bg-primary rounded-full flex items-center justify-center w-6 h-6 lg:w-[30px] lg:h-[30px] cursor-pointer">
              <IoIosArrowBack className="w-4 h-4 lg:h-5 lg:w-5 text-white" />
            </button>

            <button className="bg-primary rounded-full flex items-center justify-center w-6 h-6 lg:w-[30px] lg:h-[30px] cursor-pointer">
              <IoIosArrowForward className="w-4 h-4 lg:h-5 lg:w-5 text-white" />
            </button>
          </div>
        </div>

        {/* GRID */}
        <SimilarVehicles />
      </div>
    </section>
  );
};

export default CommonVehicle;
