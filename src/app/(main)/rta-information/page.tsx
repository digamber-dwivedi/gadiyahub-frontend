
import React from "react";
import { createStaticMetadata } from "@/lib/seo/staticSeo";
import { staticPagesSeo } from "@/lib/seo/staticPagesSeoData";
import { Metadata } from "next";
import Rta from "@/screen/rta-information/Rta";
export const metadata: Metadata = createStaticMetadata(
  staticPagesSeo.rtaInformation
);

const page = () => {
  return <Rta />;
};

export default page;
