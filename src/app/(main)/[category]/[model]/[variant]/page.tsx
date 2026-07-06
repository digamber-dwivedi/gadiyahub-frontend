/**
 * @file page.tsx
 * @description SERVER COMPONENT — entry point for the variant detail page.
 *
 * Runs on: SERVER (Next.js App Router server component)
 *
 * Responsibilities:
 * 1. Resolve route params (category + model slug + variant slug)
 * 2. Fetch all page data via SSR using getVariantDetailPage() [V2 data orchestrator]
 * 3. Pass pre-fetched data as props to VariantDetailPageV2 (client component)
 *
 * Fallback behaviour:
 * - If getVariantDetailPage() returns null (API unreachable), renders old VariantDetails
 *   as a graceful fallback (client-side fetching still works)
 */

import { Metadata } from "next";
import { getSeoMetadata } from "@/lib/seo/seo";

// V2 client component — receives SSR props and renders existing UI
import VariantDetailPageV2 from "@/v2/domains/newVehicle/pages/VariantDetailPageV2";

// Fallback: old client-side component (used when SSR data fetch fails)
import VariantDetails from "@/screen/vehicle_details/variant/VariantDetails";
import { getVariantDetailPage } from "@/v2/server/newVehicle/getVariantDetailPage";

type Props = {
  params: Promise<{ category: string; model: string; variant: string }>;
};

/**
 * SEO metadata — resolved server-side before HTML is sent.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { variant } = await params;
  return getSeoMetadata(5, variant);
}

/**
 * Page server component.
 *
 * Fetches SSR data and renders V2 component.
 * Falls back to old VariantDetails if SSR fetch fails.
 */
export default async function Page({ params }: Props) {
  const { category, model: modelSlug, variant: variantSlug } = await params;

  // Fetch all variant detail page data via V2 SSR loader
  const pageData = await getVariantDetailPage({
    variantSlug,
    modelSlug,
    category,
    stateId: 10,
  });

  // Graceful fallback: if SSR fails, render old client component
  if (!pageData) {
    return (
      <div className="px-2">
        <VariantDetails />
      </div>
    );
  }

  // Happy path: render V2 component with pre-fetched SSR data
  return (
    <div className="px-2">
      <VariantDetailPageV2 pageData={pageData} />
    </div>
  );
}
