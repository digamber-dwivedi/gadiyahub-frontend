import EMICalculator from "@/screen/emi-calculator/EmiCalculatorPanel";
import CommonVehicle from "@/screen/used-veh-detailpage/CommonVehicle";
import OverviewSection from "@/screen/used-veh-detailpage/OverviewSection";
import OverViewTab from "@/screen/used-veh-detailpage/OverViewTab";

import PerfectChoice from "@/screen/used-veh-detailpage/PerfectChoice";
import UsedVehDetail from "@/screen/used-veh-detailpage/UsedVehDetail";
import UsedVehicleImage from "@/screen/used-veh-detailpage/UsedVehicleImage";
import VehicleGallery from "@/screen/used-veh-detailpage/VehicleGallery";
import WhyChoose from "@/screen/used-veh-detailpage/WhyChoose";

import React from "react";

const page = () => {
  return (
    <>
      <div className="w-full max-w-[1280px] mx-auto px-4 2xl:px-0 py-6 xl:py-10">
        <div className="flex flex-col  xl:flex-row gap-6 xl:gap-10">
          {/* LEFT CONTENT */}
          <div className="w-full flex-1 justify-center">
            <UsedVehicleImage />

            {/*  xl se pehle (mobile + tablet) yahin show hoga */}
            <div className="xl:hidden my-6 flex justify-center">
              <UsedVehDetail />
            </div>

            <OverViewTab />

            <div className="py-5 xl:py-6 flex justify-center">
              <OverviewSection />
            </div>
          </div>

          {/* RIGHT SIDEBAR (only xl and above) */}
          <div className="hidden xl:block w-full ">
            <div className="sticky top-6">
              <UsedVehDetail />
            </div>
          </div>
        </div>
      </div>

      <VehicleGallery />
      <CommonVehicle />
      <PerfectChoice />
      <WhyChoose />
    </>
  );
};

export default page;
