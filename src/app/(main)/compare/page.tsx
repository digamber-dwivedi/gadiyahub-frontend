
import React from "react";
import { createStaticMetadata } from "@/lib/seo/staticSeo";
import { staticPagesSeo } from "@/lib/seo/staticPagesSeoData";
import { Metadata } from "next";
import AddCompare from "@/screen/compare/AddCompare";

export const metadata: Metadata = createStaticMetadata(staticPagesSeo.compare);
const page = () => {
  return (
    <>
      <AddCompare />
    </>
  );
};

export default page;
