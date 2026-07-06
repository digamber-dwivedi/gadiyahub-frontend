// /app/brands/[slug]/page.tsx

import { getSeoMetadata } from "@/lib/seo/seo";
import BrandsPage from "@/screen/brand";
import { Metadata } from "next";

type Props = {
  params: Promise<{ category: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params; // ✅ very important
  return getSeoMetadata(1, category);
}

export default function Page() {
  return <BrandsPage />;
}
