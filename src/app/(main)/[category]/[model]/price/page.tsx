/**
 * @file page.tsx
 * @description SERVER COMPONENT — entry point for the model price page.
 *
 * Responsibilities:
 *  1. generateMetadata — builds Next.js Metadata from the API's `seo` block.
 *  2. Page             — fetches SSR data and renders ModelPricePageV2.
 *
 * Next.js request memoisation deduplicates the underlying fetch call
 * so both functions share the same network response within one request.
 */

import React from "react";
import type { Metadata } from "next";
import { getPricePage } from "@/v2/server/newVehicle/getPricePage";
import ModelPricePageV2 from "@/v2/domains/newVehicle/pages/ModelPricePageV2";

type Props = {
  params: Promise<{ category: string; model: string }>;
};

/* ── generateMetadata ────────────────────────────────────────────────── */

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, model: slug } = await params;
  const pageData = await getPricePage({ slug, category });

  const seo = pageData?.seo;
  const modelName = pageData?.modelName || "Vehicle";
  const baseUrl = process.env.NEXTAUTH_URL || "";

  const canonicalUrl =
    seo?.canonicalUrl &&
    (seo.canonicalUrl.startsWith("http")
      ? seo.canonicalUrl
      : `${baseUrl}${seo.canonicalUrl}`);

  return {
    title: seo?.metaTitle || `${modelName} Price in India`,
    description: seo?.metaDescription || "",
    keywords: seo?.metaKeywords || undefined,

    ...(canonicalUrl && {
      alternates: { canonical: canonicalUrl },
    }),

    openGraph: {
      title: seo?.ogTitle || seo?.metaTitle || `${modelName} Price`,
      description: seo?.ogDescription || seo?.metaDescription || "",
      ...(seo?.ogImage && { images: [{ url: seo.ogImage }] }),
    },

    twitter: {
      card: "summary_large_image",
      title: seo?.ogTitle || seo?.metaTitle || `${modelName} Price`,
      description: seo?.ogDescription || seo?.metaDescription || "",
      ...(seo?.ogImage && { images: [seo.ogImage] }),
    },
  };
}

/* ── Page ────────────────────────────────────────────────────────────── */

export default async function Page({ params }: Props) {
  const { category, model: slug } = await params;
  const pageData = await getPricePage({ slug, category });

  return <ModelPricePageV2 pageData={pageData || null} />;
}
