// src/lib/seo.ts
import { Metadata } from "next";

type SeoResponse = {
  data?: {
    metaTitle?: string;
    metaDescription?: string;
    metaKeywords?: string;
    canonicalUrl?: string;
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: string;
    schemaJson?: string;
  };
};

export async function getSeoMetadata(
  type: number,
  slug: string,
): Promise<Metadata> {
  try {
    const baseUrl = process.env.NEXTAUTH_URL || "";
    const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/seo/web?type=${type}&slug=${slug}`;

    const res = await fetch(apiUrl, {
      method: "GET",

      // ✅ Next.js cache
      next: {
        revalidate: 86400, 
      },
    });

    if (!res.ok) {
      console.error("SEO API Failed:", res.status);
      return {};
    }

    const json: SeoResponse = await res.json();
    const seo = json?.data;

    if (!seo) return {};

    const canonical =
      seo.canonicalUrl &&
      (seo.canonicalUrl.startsWith("http")
        ? seo.canonicalUrl
        : `${baseUrl}${seo.canonicalUrl}`);

    const metadata: Metadata = {
      title: seo.metaTitle || undefined,
      description: seo.metaDescription || undefined,
      keywords: seo.metaKeywords || undefined,

      ...(canonical && {
        alternates: {
          canonical,
        },
      }),
    };

    if (seo.ogTitle || seo.ogDescription || seo.ogImage) {
      metadata.openGraph = {
        title: seo.ogTitle || seo.metaTitle,
        description: seo.ogDescription || seo.metaDescription,
        url: canonical || undefined,
        images: seo.ogImage
          ? [
              {
                url: seo.ogImage.startsWith("http")
                  ? seo.ogImage
                  : `https://gadiyadekho-media.s3.ap-south-1.amazonaws.com/Web-Media/Images/new-vehicle/${seo.ogImage}`,
              },
            ]
          : undefined,
      };
    }

    return metadata;
  } catch (err) {
    console.error("SEO API Error:", err);
    return {};
  }
}
