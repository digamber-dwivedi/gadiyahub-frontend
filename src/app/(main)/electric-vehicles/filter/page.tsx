import NewVehicleFilter from "@/screen/new-vehicle-filters";
import React from "react";
import { createStaticMetadata } from "@/lib/seo/staticSeo";
import { staticPagesSeo } from "@/lib/seo/staticPagesSeoData";
import { Metadata } from "next";

export const metadata: Metadata = createStaticMetadata(
  staticPagesSeo.electricVehiclesFilter
);
const page = () => {
  return (
    <>
      <NewVehicleFilter />
    </>
  );
};

export default page;
