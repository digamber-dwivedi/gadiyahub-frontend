/**
 * @file page.tsx
 * @description SERVER COMPONENT — entry point for the model colours page.
 *
 * Responsibilities:
 *  1. generateMetadata — builds Next.js Metadata from the API's `seo` block.
 *  2. Page — fetches SSR data and renders ModelColoursPageV2.
 *
 * Both functions call getModelColoursPage independently.
 * Next.js deduplicates the underlying fetch via its built-in request memoisation
 * (same URL + same revalidate period within the same request lifecycle).
 */

import React from "react";
import type { Metadata } from "next";
import { getModelColoursPage } from "@/v2/server/newVehicle/getModelColoursPage";
import ModelColoursPageV2 from "@/v2/domains/newVehicle/pages/ModelColoursPageV2";

type Props = {
  params: Promise<{ category: string; model: string }>;
};

/* ── SEO / generateMetadata ──────────────────────────────────────────── */

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { model: slug } = await params;
  const pageData = await getModelColoursPage({ slug });

  const seo = pageData?.seo;
  const modelName = pageData?.modelName || "Vehicle";

  const baseUrl = process.env.NEXTAUTH_URL || "";

  const canonicalUrl =
    seo?.canonicalUrl &&
    (seo.canonicalUrl.startsWith("http")
      ? seo.canonicalUrl
      : `${baseUrl}${seo.canonicalUrl}`);

  return {
    title: seo?.metaTitle || `${modelName} Colours`,
    description: seo?.metaDescription || "",
    keywords: seo?.metaKeywords || undefined,

    ...(canonicalUrl && {
      alternates: { canonical: canonicalUrl },
    }),

    openGraph: {
      title: seo?.ogTitle || seo?.metaTitle || `${modelName} Colours`,
      description:
        seo?.ogDescription || seo?.metaDescription || "",
      ...(seo?.ogImage && { images: [{ url: seo.ogImage }] }),
    },

    twitter: {
      card: "summary_large_image",
      title: seo?.ogTitle || seo?.metaTitle || `${modelName} Colours`,
      description: seo?.ogDescription || seo?.metaDescription || "",
      ...(seo?.ogImage && { images: [seo.ogImage] }),
    },
  };
}

/* ── Page ────────────────────────────────────────────────────────────── */

export default async function Page({ params }: Props) {
  const { model: slug } = await params;
  const pageData = await getModelColoursPage({ slug });

  return <ModelColoursPageV2 pageData={pageData || null} />;
}
