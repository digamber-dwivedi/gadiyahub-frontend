/**
 * @file page.tsx
 * @description SERVER COMPONENT — entry point for the model detail page.
 *
 * Runs on: SERVER (Next.js App Router server component)
 *
 * Responsibilities:
 * 1. Resolve route params (category + model slug)
 * 2. Fetch all page data via SSR using getModelPage() [V2 data orchestrator]
 * 3. Pass pre-fetched data as props to ModelDetailPageV2 (client component)
 *
 * Why SSR here?
 * - Above-the-fold content (name, image, price) renders without client JS
 * - Proper SEO: crawlers see real HTML, not loading spinners
 * - No Redux/RTK Query needed on the server
 *
 * Fallback behaviour:
 * - If getModelPage() returns null (API unreachable), renders old ModelDetails
 *   as a graceful fallback (client-side fetching still works)
 */

import { Metadata } from "next";
import { getSeoMetadata } from "@/lib/seo/seo";

// V2 client component — receives SSR props and renders existing UI
import ModelDetailPageV2 from "@/v2/domains/newVehicle/pages/ModelDetailPageV2";

// Fallback: old client-side component (used when SSR data fetch fails)
import ModelDetails from "@/screen/vehicle_details/model/ModelDetails";
import { getModelPage } from "@/v2/server/newVehicle/getModelPage";

type Props = {
  params: Promise<{ category: string; model: string }>;
};

/**
 * SEO metadata — resolved server-side before HTML is sent.
 * Uses existing getSeoMetadata utility (unchanged).
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { model } = await params;
  return getSeoMetadata(4, model);
}

/**
 * Page server component.
 *
 * Fetches SSR data and renders V2 component.
 * Falls back to old ModelDetails if SSR fetch fails — ensures zero downtime
 * even if the newVehicle microservice is temporarily unavailable.
 */
export default async function Page({ params }: Props) {
  const { category, model: slug } = await params;

  // Fetch all model page data in parallel (model + blog) via V2 SSR loader
  const pageData = await getModelPage({ slug, category });
  // Graceful fallback: if SSR fails, render old client component which fetches its own data
  if (!pageData) {
    return <ModelDetails />;
  }

  // Happy path: render V2 component with pre-fetched SSR data (no client-side fetching needed)
  return <ModelDetailPageV2 pageData={pageData} />;
}
