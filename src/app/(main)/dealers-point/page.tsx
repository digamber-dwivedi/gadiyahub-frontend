import NewFaq from "@/screen/faq/NewFaq";
import ByBrands from "@/screen/model-detailsV2/dealers-page/ByBrands";
import Bycatgory from "@/screen/model-detailsV2/dealers-page/Bycatgory";
import DealersHeroSection from "@/screen/model-detailsV2/dealers-page/common/DealersHeroSection";
import DealersByCity from "@/screen/model-detailsV2/dealers-page/DealersByCity";
import DealersContentSection from "@/screen/model-detailsV2/dealers-page/DealersContentSection";
import TrendingVehicles from "@/screen/model-detailsV2/model-price-page/TrendingVehicles";
import React from "react";

const page = () => {
  return (
    <>
      {/* hero section and search bar  */}
      <DealersHeroSection />

      {/* content section and dealers by city section  */}
      <div className="mt-[180px] sm:mt-[100px] pb-[60px] sm:pb-[100px] px-4  flex max-lg:flex-col gap-10 lg:gap-5 xl:gap-10 lg:justify-between relative ">
        <div className="flex flex-col gap-5 sm:gap-6 xl:gap-8 ">
          <DealersContentSection />
          <Bycatgory />
          <ByBrands gridClassName="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4 mt-6" />
          <DealersByCity />
        </div>

        {/* side bar  */}
        <div className="max-lg:overflow-hidden">
          <aside className="flex flex-col gap-10 lg:gap-5 sticky top-10 self-start h-fit">
            <TrendingVehicles />
          </aside>
        </div>
      </div>
    </>
  );
};

export default page;
