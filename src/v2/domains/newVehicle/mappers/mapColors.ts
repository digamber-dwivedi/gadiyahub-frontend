/**
 * @file mapColors.ts
 * @description Maps API DTO → V2 special-feature data.
 *
 * Runs on: SERVER
 * Input:   WebsiteModelSpecialFeature[] (from WebsiteModelDetail.specialFeatures)
 * Output:  V2Feature[] — used by the SpecialFeatures component
 *
 * Note: "colors" in the filename refers to V2Feature colour-coded icons,
 * not colour images (those live in mapGallery.ts).
 */

import type { WebsiteModelDetail } from "@/api-client/new-vehicle/website-model/types";
import type { V2Feature, V2Image } from "../types/model.types";

const IMAGE_BASE =
  "https://gadiyadekho-media.s3.ap-south-1.amazonaws.com/Web-Media/Images/new-vehicle";

function buildUrl(path: string): string {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${IMAGE_BASE}/${path.replace(/^\//, "")}`;
}

function makeId(label: string, index: number): string {
  return (
    label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") ||
    `feature-${index}`
  );
}

/**
 * Maps special features (e.g. "8 inch Touchscreen", "Airbags") to V2Feature[].
 * Used by: SpecialFeatures component (feature grid with icons/images).
 *
 * @param dto       - Full WebsiteModelDetail
 * @param modelName - Used to generate alt text for feature images
 */
export function mapFeatures(
  dto: WebsiteModelDetail,
  modelName: string
): V2Feature[] {
  return (dto.specialFeatures || []).map((feat, index): V2Feature => {
    const title = feat.key?.trim() || "Feature";

    // Feature image — some features have associated icon images
    let image: V2Image | null = null;
    const rawPath = feat.imagePath?.trim();
    if (rawPath) {
      image = {
        src: buildUrl(rawPath),
        rawPath,
        alt: `${modelName} ${title}`,
      };
    }

    return {
      id: makeId(title, index),
      title,
      value: feat.value ?? null,
      image,
    };
  });
}
