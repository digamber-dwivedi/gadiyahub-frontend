import React from "react";

import CommonHeadCard from "@/screen/model-detailsV2/common/CommonHeadCard";
import VariantList from "@/screen/Variant-list/VariantList";
import NewFaq from "@/screen/faq/NewFaq";
import type { V2VariantsPageData } from "../types/variants.types";
import HybridVehicles from "@/screen/home/HybridVehicles";
import OnRoadPriceByCity from "@/screen/model-detailsV2/model-price-page/OnRoadPriceByCity";

type Props = {
  pageData: V2VariantsPageData | null; // pageData can be null if API fetch fails, we handle this case in the component
  modelSlug: string;
  categoryName: string;
};

const ModelVariantsPageV2 = ({ pageData, modelSlug, categoryName }: Props) => {
  if (!pageData) {
    return (
      <div className="text-center py-10 text-gray-500">
        Unable to load variants. Please try again later.
      </div>
    );
  }

  const { header, modelName, description, fuelTypes, variants, faqs } =
    pageData;

  return (
    <div className="sm:px-3">
      {/* Header Section */}
      <CommonHeadCard
        title={`${modelName} Variants`}
        description={description}
        header={header}
      />

      <div className="flex flex-col gap-4 xl:gap-6 py-5 md:py-10">
        <div className="grid grid-cols-1 xl:grid-cols-[69%_29%] sm:mb-8 gap-4 mb-4 px-1">
 {/* Variant List */}
        <VariantList
          variants={variants}
          fuelTypes={fuelTypes}
          modelSlug={modelSlug}
          categoryName={categoryName}
        />
        <OnRoadPriceByCity />
        </div>
       

        {/* show similar varients  */}
        <HybridVehicles />
        {/* ── Model Compare section ─────────────────────────────────── */}
        {/* {model && <ModelCompareSection data={model} />} */}

        {/* FAQ Section */}
        <NewFaq
          faqs={
            faqs?.map((faq) => ({
              question: faq.question,
              answerHtml: faq.answer,
            })) || []
          }
          modelName={modelName}
        />
      </div>
    </div>
  );
};

export default ModelVariantsPageV2;
