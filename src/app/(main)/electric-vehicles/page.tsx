import SearchVehicle from "@/screen/search_vehicle";
import React from "react";
import { createStaticMetadata } from "@/lib/seo/staticSeo";
import { staticPagesSeo } from "@/lib/seo/staticPagesSeoData";
import { Metadata } from "next";

export const metadata: Metadata = createStaticMetadata(
  staticPagesSeo.electricVehicles
);
const page = () => {
  return (
    <>
      <SearchVehicle />
    </>
  );
};

export default page;
