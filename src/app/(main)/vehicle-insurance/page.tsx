
import React from "react";
import { createStaticMetadata } from "@/lib/seo/staticSeo";
import { staticPagesSeo } from "@/lib/seo/staticPagesSeoData";
import { Metadata } from "next";
import VehicleInsurance from "@/screen/vehicleinsurance/VehicleInsurance";
export const metadata: Metadata = createStaticMetadata(
  staticPagesSeo.vehicleInsurance
);

const page = () => {
  return (
    <React.Fragment>
      <VehicleInsurance />
    </React.Fragment>
  );
};

export default page;
