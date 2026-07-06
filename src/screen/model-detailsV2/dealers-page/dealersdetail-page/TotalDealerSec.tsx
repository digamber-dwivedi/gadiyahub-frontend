import React from "react";
import DealerSectionHeader from "../common/DealerSectionHeader";
import SearchSection from "../common/SearchSection";
import ByBrands from "../ByBrands";
import Bycatgory from "../Bycatgory";
import ExplorNearCity from "./ExplorNearCity";
import AllDealersCard from "./AllDealersCard";

const TotalDealerSec = () => {
  return (
    <section className="flex flex-col gap-6 sm:gap-8">
      <div className="bg-white p-[16px_12px] md:p-4 xl:p-5 rounded-lg md:rounded-xl drop-shadow-lg">
        <DealerSectionHeader
          title="Tata cars dealers and showrooms in New Delhi"
          description="Locate 32 Tata Showrooms in New Delhi. CarDekho connects you with authorized Tata Showrooms and dealers in New Delhi with their address and complete contact info. For more information on Tata Cars Price, Offers, EMI options and test drive contact the below mentioned dealers in New Delhi. "
        />
      </div>
      {/* number of dealers section will come here */}

      <div className="py-3 md:py-4 flex max-sm:flex-col sm:items-center gap-[6px] sm:gap-4 border-b border-[#E1E8ED]">
        <h3 className="text-sm sm:text-base font-semibold leading-[120%]">
          32 Dealers Found
        </h3>
        <div className="bg-[#E2BFB0] sm:w-[2px] h-[16px] max-sm:hidden"></div>
        <p className="text-sm sm:text-base text-[#5A4136]">
          Applied:{" "}
          <span className="text-primary font-semibold">
            All Dealers, New Delhi
          </span>
        </p>
      </div>

      <SearchSection bgColor="white" width="1354px" backdropBlur="20px" />
      <AllDealersCard />

      <ByBrands gridClassName="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 2xl:grid-cols-8 gap-4 mt-6" />
      <Bycatgory />

      <ExplorNearCity />
    </section>
  );
};

export default TotalDealerSec;
