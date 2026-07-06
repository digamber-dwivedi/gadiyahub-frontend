
import { Metadata } from "next";
import React from "react";
import { createStaticMetadata } from "@/lib/seo/staticSeo";
import { staticPagesSeo } from "@/lib/seo/staticPagesSeoData";
import HelpCenter from "@/screen/help_center/HelpCenter";
export const metadata: Metadata = createStaticMetadata(
  staticPagesSeo.helpCenter
);
const page = () => {
  return (
    <React.Fragment>
      <HelpCenter />
    </React.Fragment>
  );
};

export default page;
