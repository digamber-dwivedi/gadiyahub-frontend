
import React from "react";
import { createStaticMetadata } from "@/lib/seo/staticSeo";
import { staticPagesSeo } from "@/lib/seo/staticPagesSeoData";
import { Metadata } from "next";
import VehicleLoan from "@/screen/vehicle_loan";
export const metadata: Metadata = createStaticMetadata(
  staticPagesSeo.vehicleLoan
);

const page = () => {
  return <VehicleLoan />;
};

export default page;
