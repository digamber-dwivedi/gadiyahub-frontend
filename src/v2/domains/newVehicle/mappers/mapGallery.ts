/**
 * @file mapGallery.ts
 * @description Maps API DTOs → V2 image/gallery data.
 *
 * Runs on: SERVER
 */

import type {
  WebsiteModelColorImage,
  WebsiteModelDetail,
  WebsiteModelImage,
} from "@/api-client/new-vehicle/website-model/types";

import type { VehicleImages, VehicleSimilarVehicleImage } from "@/api-client/new-vehicle/models/types";
import type { V2ColorImage, V2Image, V2ModelImages } from "../types/model.types";
import type { ColourSwatchItem } from "../types/colours.types";

/** S3 base URL */
const IMAGE_BASE =
  "https://gadiyadekho-media.s3.ap-south-1.amazonaws.com/Web-Media/Images/new-vehicle";

function buildUrl(path: string): string {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${IMAGE_BASE}/${path.replace(/^\//, "")}`;
}

/* ────────────────────────────────────────────────────────────────
   IMAGES PAGE DTO
──────────────────────────────────────────────────────────────── */

/** Mapped similar vehicle image card used in the Similar Vehicles section */
export interface V2SimilarVehicleImageCard {
  id: number;
  name: string;
  slug: string;
  /** Absolute URL of the thumbnail image */
  thumbnailImage: string;
  /** Absolute URL of an exterior preview image */
  exteriorImage: string;
  /** Absolute URL of an interior preview image */
  interiorImage: string;
  totalImages: number;
}

/**
 * A pre-built comparison row for VehicleComparison's `initialComparisons` prop.
 * Shape matches what ModelCompareSection's useMemo produces.
 */
export interface V2ImageCompareRow {
  modelId: number;
  modelName: string;
  modelMinPrice: number | undefined;
  modelMaxPrice: number | undefined;
  modelImage: string | undefined;
  variantId: string;
  variantSlug: string;
  categoryName: null;
  emi_StartFrom: number;

  compareModelId: number;
  compareModelName: string;
  compareModelMinPrice: number | undefined;
  compareModelMaxPrice: number | undefined;
  compareModelImage: string | undefined;
  compareVariantId: string;
  compareVariantSlug: string;
  compareCategoryName: null;
  compareModel_Emi_StartFrom: number;
}

export interface V2ImagesPageData {
  swatches: ColourSwatchItem[];
  header: {
    id: number;
    modelName: string;
    priceRange: string;
    rating: number;
    reviewCount: number;
    thumbnail: string;
    description: string;
    emiStart: string;
  };

  exterior: Array<{ imagePath: string; alt: string }>;
  interior: Array<{ imagePath: string; alt: string }>;

  colors: Array<{
    imagePath: string;
    color: string;
    colorCode: string;
    alt: string;
  }>;

  threeSixty: Array<{
    color: string;
    colorCode: string;
    images: string[];
  }>;

  specialFeatures: Array<{
    imagePath: string;
    key: string;
    alt: string;
  }>;

  /** Similar vehicle image cards mapped from the API's similarVehicleImages */
  similarVehicleImages: V2SimilarVehicleImageCard[];

  /** Pre-built compare rows for VehicleComparison's initialComparisons prop */
  compareRows: V2ImageCompareRow[];
}

/* ────────────────────────────────────────────────────────────────
   MAP IMAGES API → UI DTO
──────────────────────────────────────────────────────────────── */

export function mapImagesV2ApiResponse(dto: VehicleImages): V2ImagesPageData {
  const header = {
    id: dto.header?.id || 0,
    modelName: dto.header?.modelName?.trim() || "Vehicle",
    priceRange: dto.header?.priceRange?.trim() || "",
    rating: dto.header?.rating || 0,
    reviewCount: dto.header?.reviewCount || 0,
    thumbnail: buildUrl(dto.header?.thumbnail || ""),
    description: dto.header?.description?.trim() || "",
    emiStart: dto.header?.emi_Start || "",
  };

  const modelName = header.modelName;

  const exterior = (dto.exterior || []).map((img) => ({
    imagePath: buildUrl(img.imagePath),
    alt: img.altText?.trim() || `${modelName} exterior`,
  }));

  const interior = (dto.interior || []).map((img) => ({
    imagePath: buildUrl(img.imagePath),
    alt: img.altText?.trim() || `${modelName} interior`,
  }));

  const colors = (dto.color || []).map((c) => ({
    imagePath: buildUrl(c.imagePath),
    color: c.color,
    colorCode: c.colorCode,
    alt: `${modelName} ${c.color} color`,
  }));

  const threeSixty = (dto.threeSixty || []).map((item) => ({
    color: item.color,
    colorCode: item.colorCode,
    images: (item.images || []).map(buildUrl),
  }));

  const specialFeatures = (dto.specialFeatures || [])
    .filter((f) => !!f.imagePath)
    .map((f) => ({
      imagePath: buildUrl(f.imagePath),
      key: f.key?.trim() || "Feature",
      alt: `${modelName} ${f.key?.trim() || "feature"}`,
    }));

  // Derive swatches from color[] — API no longer returns a separate swatches field
  const swatches: ColourSwatchItem[] =
    dto.swatches && dto.swatches.length > 0
      ? dto.swatches
      : colors.map((c) => ({
          name: c.color,
          hex: c.colorCode,
          image: c.imagePath,
          alt: c.alt,
        }));

  // Map similarVehicleImages from API response
  const similarVehicleImages: V2SimilarVehicleImageCard[] = (
    dto.similarVehicleImages || []
  ).map((item: VehicleSimilarVehicleImage) => ({
    id: item.id,
    name: item.name?.trim() || "Vehicle",
    slug: item.slug?.trim() || "",
    thumbnailImage: buildUrl(item.thumbnailImage || ""),
    exteriorImage: buildUrl(item.exteriorImage || ""),
    interiorImage: buildUrl(item.interiorImage || ""),
    totalImages: Number(item.totalImages) || 0,
  }));

  // Map compareSection → pre-built compare rows for VehicleComparison
  const baseModel = dto.compareSection?.baseModel;
  const compareRows: V2ImageCompareRow[] =
    baseModel && dto.compareSection?.compareModels?.length
      ? dto.compareSection.compareModels.map((comp) => ({
          modelId: baseModel.id,
          modelName: baseModel.name?.trim() || "Vehicle",
          modelMinPrice: baseModel.minPrice || undefined,
          modelMaxPrice: baseModel.maxPrice || undefined,
          modelImage: buildUrl(baseModel.imagePath || ""),
          variantId: baseModel.variantSlug,
          variantSlug: baseModel.variantSlug,
          categoryName: null,
          emi_StartFrom: baseModel.emiStart || 0,

          compareModelId: comp.id,
          compareModelName: comp.name?.trim() || "Vehicle",
          compareModelMinPrice: comp.minPrice || undefined,
          compareModelMaxPrice: comp.maxPrice || undefined,
          compareModelImage: buildUrl(comp.imagePath || ""),
          compareVariantId: comp.variantSlug,
          compareVariantSlug: comp.variantSlug,
          compareCategoryName: null,
          compareModel_Emi_StartFrom: comp.emiStart || 0,
        }))
      : [];

  return {
    swatches,
    header,
    exterior,
    interior,
    colors,
    threeSixty,
    specialFeatures,
    similarVehicleImages,
    compareRows,
  };
}

/* ────────────────────────────────────────────────────────────────
   MODEL DETAIL PAGE (unchanged, just cleaned)
──────────────────────────────────────────────────────────────── */

function mapImage(image: WebsiteModelImage, fallbackAlt: string): V2Image | null {
  const path = image?.imagePath?.trim();
  if (!path) return null;

  return {
    src: buildUrl(path),
    rawPath: path,
    alt: image.altText?.trim() || fallbackAlt,
  };
}

function mapColorImage(
  image: WebsiteModelColorImage,
  modelName: string
): V2ColorImage | null {
  const base = mapImage(image, `${modelName} ${image.colorName || "color"}`);
  if (!base) return null;

  return {
    ...base,
    colorName: image.colorName?.trim() || "Color",
    colorCode: image.colorCode?.trim() || "#ffffff",
  };
}

export function mapGallery(
  dto: WebsiteModelDetail,
  modelName: string
): V2ModelImages {
  const exterior: V2Image[] = (dto.images?.exteriorImages || [])
    .map((img) => mapImage(img, `${modelName} exterior`))
    .filter((x): x is V2Image => x !== null);

  const interior: V2Image[] = (dto.images?.interiorImages || [])
    .map((img) => mapImage(img, `${modelName} interior`))
    .filter((x): x is V2Image => x !== null);

  const colors: V2ColorImage[] = (dto.images?.colorImages || [])
    .map((img) => mapColorImage(img, modelName))
    .filter((x): x is V2ColorImage => x !== null);

  const primary = exterior[0] ?? interior[0] ?? colors[0] ?? null;

  return {
    primary,
    exterior,
    interior,
    colors,
    threeSixty: [],
    hasExterior: exterior.length > 0,
    hasInterior: interior.length > 0,
    hasColors: colors.length > 0,
    hasThreeSixty: dto.isThreeSixtyAvailable === true,
  };
}



// /**
//  * @file mapGallery.ts
//  * @description Maps API DTOs → V2 image/gallery data.
//  *
//  * Runs on: SERVER
//  *
//  * Exports:
//  *   mapGallery            — WebsiteModelDetail → V2ModelImages (model detail page)
//  *   mapImagesV2ApiResponse — VehicleImages     → V2ImagesPageData (images page)
//  *
//  * Image paths from the API may be relative (e.g. "images/VehicleModel/...").
//  * buildUrl prepends the S3 base URL so the UI always receives fully-qualified URLs.
//  */

// import type {
//   WebsiteModelColorImage,
//   WebsiteModelDetail,
//   WebsiteModelImage,
// } from "@/api-client/new-vehicle/website-model/types";
// import type { VehicleImages } from "@/api-client/new-vehicle/models/types";
// import type { V2ColorImage, V2Image, V2ModelImages } from "../types/model.types";

// /** S3 base URL for all new-vehicle media assets */
// const IMAGE_BASE =
//   "https://gadiyadekho-media.s3.ap-south-1.amazonaws.com/Web-Media/Images/new-vehicle";

// function buildUrl(path: string): string {
//   if (!path) return "";
//   if (path.startsWith("http://") || path.startsWith("https://")) return path;
//   return `${IMAGE_BASE}/${path.replace(/^\//, "")}`;
// }

// /* ─────────────────────────────────────────────────────────────────
//    IMAGES PAGE — /[category]/[model]/images
//    Source: GET /api/panel/model-image/{slug}/all-images-by-slug-v2
//    (VehicleImages DTO — has actual 360° frame arrays, thumbnail, priceRange)
// ───────────────────────────────────────────────────────────────── */

// /** Flat data payload consumed by ModelImagesPageV2 */
// export interface V2ImagesPageData {
//   modelName: string;
//   thumbnail: string;
//   description: string;
//   priceRange: string;
//   exterior: Array<{ imagePath: string; alt: string }>;
//   interior: Array<{ imagePath: string; alt: string }>;
//   colors: Array<{ imagePath: string; color: string; colorCode: string; alt: string }>;
//   threeSixty: Array<{ color: string; colorCode: string; images: string[] }>;
//   specialFeatures: Array<{ imagePath: string; key: string; alt: string }>;
// }

// /**
//  * Maps the VehicleImages API response → V2ImagesPageData.
//  *
//  * Alt-text rules (per spec):
//  *   exterior / interior → use API altText directly, fall back to "{name} exterior/interior"
//  *   colors              → "{modelName} {color} color"
//  *   360°                → passed as raw frame arrays; alt is set at render time
//  *   specialFeatures     → "{modelName} {feature.key}"
//  */
// export function mapImagesV2ApiResponse(dto: VehicleImages): V2ImagesPageData {
//   const modelName = dto.modelName?.trim() || "Vehicle";

//   const exterior = (dto.exterior || []).map((img) => ({
//     imagePath: img.imagePath,
//     alt: img.altText?.trim() || `${modelName} exterior`,
//   }));

//   const interior = (dto.interior || []).map((img) => ({
//     imagePath: img.imagePath,
//     alt: img.altText?.trim() || `${modelName} interior`,
//   }));

//   const colors = (dto.color || []).map((c) => ({
//     imagePath: c.imagePath,
//     color: c.color,
//     colorCode: c.colorCode,
//     alt: `${modelName} ${c.color} color`,
//   }));

//   // Pass 360° entries as-is — images[] contains the raw frame URLs
//   const threeSixty = dto.threeSixty || [];

//   const specialFeatures = (dto.specialFeatures || [])
//     .filter((f) => !!f.imagePath)
//     .map((f) => ({
//       imagePath: f.imagePath,
//       key: f.key?.trim() || "Feature",
//       alt: `${modelName} ${f.key?.trim() || "feature"}`,
//     }));

//   return {
//     modelName,
//     thumbnail: dto.thumbnail?.trim() || "",
//     description: dto.description?.trim() || "",
//     priceRange: dto.priceRange?.trim() || "",
//     exterior,
//     interior,
//     colors,
//     threeSixty,
//     specialFeatures,
//   };
// }

// /* ─────────────────────────────────────────────────────────────────
//    MODEL DETAIL PAGE — /[category]/[model]
//    Source: WebsiteModelDetail (model-detail aggregate endpoint)
//    Used by: VehicleImageGallery, VehicleImage, ColorImages components
// ───────────────────────────────────────────────────────────────── */

// function mapImage(image: WebsiteModelImage, fallbackAlt: string): V2Image | null {
//   const path = image?.imagePath?.trim();
//   if (!path) return null;
//   return {
//     src: buildUrl(path),
//     rawPath: path,
//     alt: image.altText?.trim() || fallbackAlt,
//   };
// }

// function mapColorImage(image: WebsiteModelColorImage, modelName: string): V2ColorImage | null {
//   const base = mapImage(image, `${modelName} ${image.colorName || "color"}`);
//   if (!base) return null;
//   return {
//     ...base,
//     colorName: image.colorName?.trim() || "Color",
//     colorCode: image.colorCode?.trim() || "#ffffff",
//   };
// }

// /**
//  * Maps all image arrays from WebsiteModelDetail into a V2ModelImages object.
//  * Used by: VehicleImageGallery, VehicleImage, ColorImages on the model detail page.
//  *
//  * NOTE: The model-detail API only exposes `isThreeSixtyAvailable` (a boolean flag).
//  * Actual 360° frame arrays are only available via the imagesv2 endpoint — see mapImagesV2ApiResponse.
//  */
// export function mapGallery(dto: WebsiteModelDetail, modelName: string): V2ModelImages {
//   const exterior: V2Image[] = (dto.images?.exteriorImages || [])
//     .map((img) => mapImage(img, `${modelName} exterior`))
//     .filter((x): x is V2Image => x !== null);

//   const interior: V2Image[] = (dto.images?.interiorImages || [])
//     .map((img) => mapImage(img, `${modelName} interior`))
//     .filter((x): x is V2Image => x !== null);

//   const colors: V2ColorImage[] = (dto.images?.colorImages || [])
//     .map((img) => mapColorImage(img, modelName))
//     .filter((x): x is V2ColorImage => x !== null);

//   const primary = exterior[0] ?? interior[0] ?? colors[0] ?? null;

//   return {
//     primary,
//     exterior,
//     interior,
//     colors,
//     threeSixty: [],
//     hasExterior: exterior.length > 0,
//     hasInterior: interior.length > 0,
//     hasColors: colors.length > 0,
//     hasThreeSixty: dto.isThreeSixtyAvailable === true,
//   };
// }
