/**
 * @file page.tsx
 * @description SERVER COMPONENT — entry point for the model images page.
 *
 * SSR is the single source of truth.
 * If the API is unreachable, shows an error state — no fallback, no mock data.
 */

import { getModelImagesPage } from "@/v2/server/newVehicle/getModelImagesPage";
import ModelImagesPageV2 from "@/v2/domains/newVehicle/pages/ModelImagesPageV2";

type Props = {
  params: Promise<{ category: string; model: string }>;
};

export default async function Page({ params }: Props) {
  const { model: slug } = await params;
  console.log("Model Images Page - slug:", slug);
  const pageData = await getModelImagesPage({ slug });
  console.log("Model Images Page - pageData:", pageData);
  if (!pageData) {
    return (
      <div className="text-center py-10 text-gray-500">
        Unable to load images. Please try again later.
      </div>
    );
  }

  return <ModelImagesPageV2 data={pageData} />;
}
