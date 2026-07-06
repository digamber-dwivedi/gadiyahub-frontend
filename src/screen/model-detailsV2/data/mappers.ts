
import type {
  WebsiteCompareModelItem,
  WebsiteModelDetail,
  WebsiteModelImage,
  WebsiteRecommendedModel,
  WebsiteSimilarModel,
} from "@/api-client/new-vehicle/website-model/types";
import type {
  ColorOption,
  VehicleData,
} from "@/types";
import type {
  ModelColorImage,
  ModelCompareItem,
  ModelDetailMappingContext,
  ModelDetailUIModel,
  ModelFeature,
  ModelImage,
  ModelPricing,
  ModelSpecificationItem,
} from "./types";
import {
  buildImageUrl,
  createStableId,
  formatModelPrice,
  formatModelPriceRange,
  parseAvailability,
  safeNumber,
  safeString,
  stripHtml,
} from "./helpers";

const mapPricing = (minPrice: unknown, maxPrice: unknown): ModelPricing => {
  const min = safeNumber(minPrice);
  const max = safeNumber(maxPrice);

  return {
    min,
    max,
    formattedMin: formatModelPrice(min),
    formattedMax: formatModelPrice(max),
    formattedRange: formatModelPriceRange(min, max),
    hasPrice: !!(min || max),
  };
};

const mapImage = (
  image: WebsiteModelImage | string | null | undefined,
  fallbackAlt: string,
  context: ModelDetailMappingContext,
): ModelImage | null => {
  const rawPath =
    typeof image === "string" ? image : safeString(image?.imagePath);
  if (!rawPath) return null;

  const altText =
    typeof image === "string" ? fallbackAlt : safeString(image?.altText, fallbackAlt);

  return {
    src: buildImageUrl(rawPath, context.imageBaseUrl),
    rawPath,
    alt: altText,
  };
};

const mapFeature = (
  feature: WebsiteModelDetail["specialFeatures"][number],
  index: number,
  modelName: string,
  context: ModelDetailMappingContext,
): ModelFeature => {
  const title = safeString(feature.key, "Feature");

  return {
    id: createStableId(title, index),
    title,
    value: feature.value ?? null,
    image: mapImage(feature.imagePath, `${modelName} ${title}`, context),
  };
};

const mapSpecificationItem = (
  item: { key?: string | null; value?: string | null },
  index: number,
): ModelSpecificationItem => {
  const label = safeString(item.key, "Specification");
  const value = safeString(item.value, "N/A");

  return {
    key: createStableId(label, index),
    label,
    value,
    isAvailable: parseAvailability(value),
  };
};

const mapCompareItem = (
  item: WebsiteCompareModelItem | WebsiteRecommendedModel,
  modelName: string,
  context: ModelDetailMappingContext,
): ModelCompareItem => ({
  id: Number(item.id) || 0,
  name: safeString(item.name, modelName),
  slug: safeString(item.slug),
  variantSlug: safeString(item.variantSlug),
  image: mapImage(item.imagePath, safeString(item.name, modelName), context),
  pricing: mapPricing(item.minPrice, item.maxPrice),
  emiStart: safeNumber(item.emiStart),
  formattedEmiStart: safeNumber(item.emiStart)
    ? `EMI : ${Math.round(Number(item.emiStart)).toLocaleString("en-IN")}/M`
    : "EMI : N/A",
});

const mapSimilarModel = (
  model: WebsiteSimilarModel,
  context: ModelDetailMappingContext,
) => ({
  id: Number(model.id) || 0,
  name: safeString(model.name),
  slug: safeString(model.slug),
  image: mapImage(model.imagePath, safeString(model.name, "Vehicle"), context),
  pricing: mapPricing(model.minPrice, model.maxPrice),
  transmissions: Array.isArray(model.transmissions) ? model.transmissions : [],
  fuelTypes: Array.isArray(model.fuelTypes) ? model.fuelTypes : [],
  keyFeatures: Array.isArray(model.keyFeatures)
    ? model.keyFeatures.map(mapSpecificationItem)
    : [],
});

export const mapWebsiteModelDetail = (
  dto: WebsiteModelDetail,
  context: ModelDetailMappingContext,
): ModelDetailUIModel => {
  const modelName = safeString(dto?.name, "Vehicle");
  const exterior = (dto?.images?.exteriorImages || [])
    .map((image) => mapImage(image, `${modelName} exterior`, context))
    .filter(Boolean) as ModelImage[];
  const interior = (dto?.images?.interiorImages || [])
    .map((image) => mapImage(image, `${modelName} interior`, context))
    .filter(Boolean) as ModelImage[];
  const colors = (dto?.images?.colorImages || [])
    .map((image) => {
      const mapped = mapImage(image, `${modelName} color`, context);
      if (!mapped) return null;

      return {
        ...mapped,
        colorName: safeString(image.colorName, "Color"),
        colorCode: safeString(image.colorCode, "#ffffff"),
      };
    })
    .filter(Boolean) as ModelColorImage[];

  const primary = exterior[0] || interior[0] || colors[0] || null;
  const features = (dto?.specialFeatures || []).map((feature, index) =>
    mapFeature(feature, index, modelName, context),
  );
  const specifications = (dto?.keySpecifications || []).map(
    (section, index) => ({
      id: createStableId(section.attributeName, index),
      title: safeString(section.attributeName, "Specifications"),
      count: Number(section.itemCount) || section.items?.length || 0,
      items: (section.items || []).map(mapSpecificationItem),
    }),
  );
  const variantItems = (dto?.variants?.variants || []).map((variant) => {
    const price = safeNumber(variant.price);

    return {
      id: Number(variant.id) || 0,
      slug: safeString(variant.slug),
      name: safeString(variant.variantName, "Variant"),
      fuelType: safeString(variant.fuelType),
      transmission: safeString(variant.transmission),
      price,
      formattedPrice: formatModelPrice(price),
      hasPrice: !!price,
    };
  });
  const similarModels = (dto?.similarModels || []).map((model) =>
    mapSimilarModel(model, context),
  );
  const compareBase = dto?.compareSection?.baseModel;
  const compareCompetitors = dto?.compareSection?.compareModels || [];
  const compareItems = compareBase
    ? compareCompetitors.map((competitor) => ({
        current: mapCompareItem(compareBase, modelName, context),
        competitor: mapCompareItem(competitor, "Vehicle", context),
      }))
    : [];
  const recommendedModels = (dto?.recommendedModels || []).map((model) =>
    mapCompareItem(model, "Vehicle", context),
  );
  const hasImages = exterior.length > 0 || interior.length > 0 || colors.length > 0;

  return {
    basicInfo: {
      id: Number(dto?.id) || 0,
      name: modelName,
      slug: safeString(dto?.slug),
      brandId: Number(dto?.brandId) || 0,
      brandName: null,
      categoryId: Number(dto?.categoryId) || 0,
      categoryName: null,
      categorySlug: safeString(context.categorySlug),
      subCategoryId: Number(dto?.subCategoryId) || 0,
      bodyType: safeString(dto?.bodyType),
    },
    content: {
      descriptionHtml: safeString(dto?.description),
      descriptionText: stripHtml(dto?.description),
    },
    pricing: mapPricing(dto?.minPrice, dto?.maxPrice),
    images: {
      primary,
      exterior,
      interior,
      colors,
      threeSixty: [],
      hasExterior: exterior.length > 0,
      hasInterior: interior.length > 0,
      hasColors: colors.length > 0,
      hasThreeSixty: !!dto?.isThreeSixtyAvailable,
    },
    features,
    specifications,
    variants: {
      fuelOptions: Array.isArray(dto?.variants?.fuelOptions) ? dto.variants.fuelOptions : [],
      transmissions: Array.isArray(dto?.variants?.transmissions) ? dto.variants.transmissions : [],
      items: variantItems,
      total: Number(dto?.totalVariants) || variantItems.length,
      hasVariants: variantItems.length > 0,
    },
    similarModels,
    compareData: {
      items: compareItems,
      hasCompareData: compareItems.length > 0,
    },
    recommendedModels,
    faqs: (dto?.faqs || []).map((faq) => ({
      question: faq.question || "",
      answerHtml: faq.answer || "",
    })),
    meta: {
      seo: {
        title: safeString(dto?.seoDetails?.metaTitle, modelName),
        description: safeString(dto?.seoDetails?.metaDescription),
        keywords: safeString(dto?.seoDetails?.metaKeywords),
        robots: Number(dto?.seoDetails?.metaRobots) || 0,
        canonicalUrl: dto?.seoDetails?.canonicalUrl ?? null,
        ogTitle: dto?.seoDetails?.ogTitle ?? null,
        ogDescription: dto?.seoDetails?.ogDescription ?? null,
        ogImage: dto?.seoDetails?.ogImage
          ? buildImageUrl(dto.seoDetails.ogImage, context.imageBaseUrl)
          : null,
        schemaJson: dto?.seoDetails?.schemaJson ?? null,
      },
      flags: {
        isThreeSixtyAvailable: !!dto?.isThreeSixtyAvailable,
        isWishlisted: false,
        hasImages,
        hasFeatures: features.length > 0,
        hasSpecifications: specifications.length > 0,
        hasFaqs: Array.isArray(dto?.faqs) && dto.faqs.length > 0,
      },
      rawIds: {
        modelId: Number(dto?.id) || 0,
        brandId: Number(dto?.brandId) || 0,
        categoryId: Number(dto?.categoryId) || 0,
        subCategoryId: Number(dto?.subCategoryId) || 0,
      },
    },
  };
};

export const mapToModelDetailsCardData = (
  model: ModelDetailUIModel,
): VehicleData => ({
  id: model.basicInfo.id,
  name: model.basicInfo.name,
  slug: model.basicInfo.slug,
  category: model.basicInfo.categorySlug,
  description: model.content.descriptionHtml,
  minimumPrice: model.pricing.min || undefined,
  maximumPrice: model.pricing.max || undefined,
  bodyType: model.basicInfo.bodyType,
  totalVariants: model.variants.total,
  isWishList: model.meta.flags.isWishlisted,
});

export const mapToVehicleGalleryData = (model: ModelDetailUIModel) => ({
  exteriorImages: model.images.exterior.map((image) => ({
    imagePath: image.src,
    altText: image.alt || null,
  })),


  interiorImages: model.images.interior.map((image) => ({
    imagePath: image.src,
    altText: image.alt || null,
  })),

  colorImages: mapToColorOptions(model), // unchanged ✅
});
export const mapToColorOptions = (model: ModelDetailUIModel): ColorOption[] =>
  model.images.colors.map((color) => ({
    color: color.colorName,
    colorCode: color.colorCode,
    imagePath: color.src,
  }));

export const mapToSpecificationTabs = (model: ModelDetailUIModel) => {
  const sections = model?.specifications || [];

  const result: Record<string, any[]> = {};

  sections.forEach((section) => {
    if (!section?.title || !section?.items?.length) return;

    result[section.title] = section.items.map((item) => ({
      subAttributeName: item.label || item.key,
      value: item.value || "",
    }));
  });

  return result;
};

export const mapToVariantListItems = (model: ModelDetailUIModel) =>
  model.variants.items.map((variant) => ({
    id: variant.id,
    slug: variant.slug,
    variantName: variant.name,
    imagePath: null,
    vehicleModelId: model.basicInfo.id,
    brandId: model.basicInfo.brandId,
    categoryId: model.basicInfo.categoryId,
    subCategoryId: model.basicInfo.subCategoryId,
    fuelType: variant.fuelType,
    transmission: variant.transmission,
    price: variant.price || 0,
  }));

export const mapToSimilarModalVehicles = (model: ModelDetailUIModel) =>
  model.similarModels.map((vehicle) => ({
    shortDescription: null,
    id: vehicle.id,
    slug: vehicle.slug,
    name: vehicle.name,
    categoryName: model.basicInfo.categorySlug,
    imagePath: vehicle.image?.src || "",
    minPrice: vehicle.pricing.min || 0,
  }));

export const mapToRecommendedVehicles = (model: ModelDetailUIModel) =>
  model.recommendedModels.map((vehicle) => ({
    id: vehicle.id,
    slug: vehicle.slug,
    name: vehicle.name,
    categoryName: model.basicInfo.categorySlug,
    imagePath: vehicle.image?.src || "",
    minPrice: vehicle.pricing.min || 0,
    maxPrice: vehicle.pricing.max || 0,
    emi_StartFrom: vehicle.emiStart || 0,
  }));


