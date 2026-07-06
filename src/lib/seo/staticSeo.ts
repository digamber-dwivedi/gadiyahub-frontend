import { Metadata } from "next";

type StaticSeoConfig = {
  title: string;
  description: string;
  keywords?: string;
  url?: string;
};

const BASE_URL = "https://gadiyahub.com";
const SITE_NAME = "GadiyaHub – Multi Category Vehicles";

export function createStaticMetadata({
  title,
  description,
  keywords,
  url,
}: StaticSeoConfig): Metadata {
  return {
    title: title,
    description,
    keywords,
    metadataBase: new URL(BASE_URL),

    alternates: {
      canonical: url ? `${BASE_URL}${url}` : BASE_URL,
    },

    openGraph: {
      title: title,
      description,
      url: url ? `${BASE_URL}${url}` : BASE_URL,
      siteName: SITE_NAME,
      type: "website",
    },

    twitter: {
      card: "summary_large_image",
      title: title,
      description,
    },
  };
}
