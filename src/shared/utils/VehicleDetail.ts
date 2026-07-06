import { Variants } from "@/screen/emi-calculator/VariantListWithCards";
import {
  ColorOption,
  RawVariant,
  SpecialFeature,
  SpecificationItem,
  Variant,
} from "@/types";

export const mapToSpecialFeatures = (input: any[]): SpecialFeature[] => {
  if (!Array.isArray(input)) return [];

  return input.map((item, index) => ({
    key: item.key ?? `Feature ${index + 1}`,
    value: item.value ?? "",
    imagePath: item.imagePath ?? null,
  }));
};

export const isColorOptionArray = (arr: any[]): arr is ColorOption[] => {
  return arr.every(
    (item) =>
      typeof item.color === "string" &&
      typeof item.colorCode === "string" &&
      typeof item.imagePath === "string"
  );
};

export const getColorOptions = (data: any): ColorOption[] => {
  return Array.isArray(data?.colorImages) &&
    isColorOptionArray(data.colorImages)
    ? data.colorImages
    : [];
};

export const groupSpecifications = (
  specs: SpecificationItem[]
): Record<string, SpecificationItem[]> => {
  return specs.reduce(
    (acc, spec) => {
      const group = spec.attributeName.trim();
      if (!acc[group]) {
        acc[group] = [];
      }
      acc[group].push({
        attributeName: spec.attributeName,
        subAttributeName: spec.subAttributeName,
        value: spec.value,
      });
      return acc;
    },
    {} as Record<string, SpecificationItem[]>
  );
};

export const mapRawDataToVariants = (rawData: RawVariant[]): Variant[] => {
  return rawData.map((item) => ({
    id: item.id,
    name: item.variantName,
    price: item.price?.toString() ?? "0",
    fuelType: item.fuelType,
    cc: "998",
    mileage: "24.39",
    transmission: item.transmission,
    viewCount: item.viewCount,
    features:
      item.variantFeatures?.map((feature) => ({
        name: feature.key || "Feature",
        image: feature.imagePath || "https://via.placeholder.com/50",
      })) || [],
  }));
};

export const mapDataToVariants = (rawData: any[]): Variants[] => {
  return rawData.map((item) => ({
    id: item.id,
    variantName: item.variantName,
    fuelType: item.fuelType,
    categoryId:item.categoryId,
    transmission: item.transmission,
    viewCount: item.viewCount?.toString() ?? "0",
    price: item.price,
  }));
};
