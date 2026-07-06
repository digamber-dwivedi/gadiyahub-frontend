import Faqs from "@/screen/faq/Faqs";
import React from "react";
import { createStaticMetadata } from "@/lib/seo/staticSeo";
import { staticPagesSeo } from "@/lib/seo/staticPagesSeoData";
import { Metadata } from "next";
export const metadata: Metadata = createStaticMetadata(staticPagesSeo.faqs);

const page = () => {
  return (
    <>
      <Faqs />
    </>
  );
};

export default page;
