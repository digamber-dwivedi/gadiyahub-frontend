import AboutBrand from "@/screen/branddetailspage/components/AboutBrand";
import AllBrandVehicle from "@/screen/branddetailspage/components/AllBrandVehicle";
import Branddealers from "@/screen/branddetailspage/components/Branddealers";
import BrandFeature from "@/screen/branddetailspage/components/BrandFeature";
import BrandFeaturePrice from "@/screen/branddetailspage/components/BrandFeature";
import BrandModelExpertReview from "@/screen/branddetailspage/components/BrandModelExpertReview";
import BrandPopularVehicle from "@/screen/branddetailspage/components/BrandPopularVehicle";
import BrandPrices from "@/screen/branddetailspage/components/BrandPrices";
import BrandsTopSelling from "@/screen/branddetailspage/components/BrandsTopSelling";
import BrandvehicleImages from "@/screen/branddetailspage/components/BrandvehicleImages";
import BrandHeroSection from "@/screen/branddetailspage/components/common/BrandHeroSection";
import BrandOtherCatgory from "@/screen/branddetailspage/components/common/BrandOtherCatgory";
import BrandTabs from "@/screen/branddetailspage/components/common/Brandtabs";
import RivaleBrand from "@/screen/branddetailspage/components/common/RivaleBrand";
import ResaleVehicles from "@/screen/branddetailspage/components/ResaleVehicles";
import WhoBuyThis from "@/screen/branddetailspage/components/WhoBuyThis";
import {
  brandTabs,
  hyundaiBrandData,
} from "@/screen/branddetailspage/data/brandData";
import UsersReviewSection from "@/screen/model-detailsV2/review-section/model-user-review/UsersReviewSection";
import { Bandage } from "lucide-react";
import React from "react";

const page = () => {
  return (
    <>
      <BrandHeroSection data={hyundaiBrandData} />
      <BrandPopularVehicle />

      <BrandTabs brandTabs={brandTabs} />

      <div className="relative grid grid-cols-1 gap-8 xl:gap-4 px-1 mb-4 sm:mb-8  xl:grid-cols-[69%_29%]">
        {/* Main Content */}
        <div className="space-y-6 xl:space-y-10 min-w-0">
          <AllBrandVehicle />
          <BrandsTopSelling />
          <BrandModelExpertReview />
        </div>

        {/* Sidebar */}
        <aside className="xl:sticky xl:top-14 self-start h-fit space-y-6 ">
          <BrandOtherCatgory />
          <div className="flex flex-col lg:flex-row xl:flex-col gap-6 ">
            <RivaleBrand />
            <ResaleVehicles />
          </div>
        </aside>
      </div>
      <div className="space-y-10 md:space-y-[60px]">
        <BrandFeature />
        <BrandPrices />
        <AboutBrand />
        <WhoBuyThis />
        <BrandvehicleImages />
        <Branddealers />
        <UsersReviewSection />
      </div>
    </>
  );
};

export default page;
