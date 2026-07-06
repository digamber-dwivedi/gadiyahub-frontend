// page.tsx

/**
 * @file page.tsx
 * @description SERVER COMPONENT — entry point for the model variants page.
 */

import React from "react";
import { getVariantsPage } from "@/v2/server/newVehicle/getVariantsPage";
import ModelVariantsPageV2 from "@/v2/domains/newVehicle/pages/ModelVariantsPageV2";

type Props = {
  params: Promise<{ category: string; model: string }>;
};

export default async function Page({ params }: Props) {
  const { category, model: slug } = await params;

  const pageData = await getVariantsPage({ slug });

  return (
    <ModelVariantsPageV2
      pageData={pageData || null}
      modelSlug={slug}
      categoryName={category}
    />
  );
}
