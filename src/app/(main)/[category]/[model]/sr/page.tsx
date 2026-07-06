import { Metadata } from "next";
import { getSeoMetadata } from "@/lib/seo/seo";
import ModelDetailServer from "@/screen/vehicle_details/model/ModelDetailServer";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; model: string }>;
}): Promise<Metadata> {
  const { model } = await params;
  return getSeoMetadata(4, model);
}

async function fetchAllData(slug: string) {
  const base = "https://api.gadiyadekhe.com/api/panel";

  const [detail, variants, features, similar, specifications] =
    await Promise.all([
      fetch(`${base}/web-model/detail-by-slug?slug=${slug}`, {
        next: { revalidate: 300 },
      }).then((res) => res.json()),

      fetch(`${base}/vehicle-variant/list-by/model/slug/${slug}`, {
        next: { revalidate: 300 },
      }).then((res) => res.json()),

      fetch(`${base}/model-feature/model/slug/${slug}`, {
        next: { revalidate: 300 },
        headers: {
          "Content-Type": "application/json",
        },
       method: "POST",
      }).then((res) => res.json()),

      fetch(`${base}/web-model/similer-by-slug?slug=${slug}`, {
        next: { revalidate: 300 },
      }).then((res) => res.json()),

      fetch(
        `${base}/vehicle-variant/specifications/by-model-slug?modelSlug=${slug}`,
        { next: { revalidate: 300 } },
      ).then((res) => res.json()),
    ]);

  return { detail, variants, features, similar, specifications };
}

export default async function Page({
  params,
}: {
  params: Promise<{ category: string; model: string }>;
}) {
  const { category, model } = await params;
  const data = await fetchAllData(model);

  return (
    <ModelDetailServer
      category={category}
      slug={model}
      modelDetail={data.detail}
      variantListByModel={data.variants}
      modelFeature={data.features}
      similerVehicleData={data.similar}
      vehicleSpecifications={data.specifications}
    />
  );
}
