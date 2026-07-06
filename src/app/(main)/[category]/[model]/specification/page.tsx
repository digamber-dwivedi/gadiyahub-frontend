/**
 * @file page.tsx
 * @description SERVER COMPONENT — entry point for the model specification page.
 *
 * Responsibilities:
 *  1. generateMetadata — builds Next.js Metadata from the API's `seo` block.
 *  2. Page             — fetches SSR data and renders ModelSpecificationPageV2.
 */

import React from "react";
import type { Metadata } from "next";
import { getSpecificationPage } from "@/v2/server/newVehicle/getSpecificationPage";
import ModelSpecificationPageV2 from "@/v2/domains/newVehicle/pages/ModelSpecificationPageV2";

type Props = {
  params: Promise<{ category: string; model: string }>;
};

/* ── generateMetadata ────────────────────────────────────────────────── */

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { model: slug } = await params;
  const pageData = await getSpecificationPage({ slug });

  const seo = pageData?.seo;
  const modelName = pageData?.modelName || "Vehicle";
  const baseUrl = process.env.NEXTAUTH_URL || "";

  const canonicalUrl =
    seo?.canonicalUrl &&
    (seo.canonicalUrl.startsWith("http")
      ? seo.canonicalUrl
      : `${baseUrl}${seo.canonicalUrl}`);

  return {
    title: seo?.metaTitle || `${modelName} Specifications & Features`,
    description: seo?.metaDescription || "",
    keywords: seo?.metaKeywords || undefined,

    ...(canonicalUrl && {
      alternates: { canonical: canonicalUrl },
    }),

    openGraph: {
      title: seo?.ogTitle || seo?.metaTitle || `${modelName} Specifications`,
      description: seo?.ogDescription || seo?.metaDescription || "",
      ...(seo?.ogImage && { images: [{ url: seo.ogImage }] }),
    },

    twitter: {
      card: "summary_large_image",
      title: seo?.ogTitle || seo?.metaTitle || `${modelName} Specifications`,
      description: seo?.ogDescription || seo?.metaDescription || "",
      ...(seo?.ogImage && { images: [seo.ogImage] }),
    },
  };
}

/* ── Page ────────────────────────────────────────────────────────────── */

export default async function Page({ params }: Props) {
  const { model: slug } = await params;
  const pageData = await getSpecificationPage({ slug });

  return <ModelSpecificationPageV2 pageData={pageData || null} />;
}
