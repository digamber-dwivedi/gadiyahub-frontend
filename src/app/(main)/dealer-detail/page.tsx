import ByBrands from "@/screen/model-detailsV2/dealers-page/ByBrands";
import AllDealersCard from "@/screen/model-detailsV2/dealers-page/dealersdetail-page/AllDealersCard";
import DealersLocation from "@/screen/model-detailsV2/dealers-page/dealersdetail-page/DealersLocation";
import ExplorNearCity from "@/screen/model-detailsV2/dealers-page/dealersdetail-page/ExplorNearCity";
import React from "react";

const page = () => {
  return (
    <section className="px-4 py-5 sm:py-6 flex flex-col gap-6 md:gap-8">
      <DealersLocation />
      <AllDealersCard />

      <ByBrands gridClassName="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 2xl:grid-cols-8 gap-4 mt-6" />

      <ExplorNearCity />
    </section>
  );
};

export default page;
