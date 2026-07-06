import { formatPrice } from "@/shared/utils/FormatPrice";
import {
  EMPTY_PRICE_LABEL,
  MODEL_IMAGE_BASE_URL,
} from "./constants";

export const safeString = (value: unknown, fallback = ""): string => {
  return typeof value === "string" && value.trim().length > 0
    ? value.trim()
    : fallback;
};

export const safeNumber = (value: unknown): number | null => {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) && numberValue > 0 ? numberValue : null;
};

export const formatModelPrice = (value: number | null): string => {
  return value ? `Rs ${formatPrice(value)}` : EMPTY_PRICE_LABEL;
};

export const formatModelPriceRange = (
  min: number | null,
  max: number | null,
): string => {
  if (min && max) return `${formatModelPrice(min)} - ${formatModelPrice(max)}`;
  if (min) return formatModelPrice(min);
  if (max) return formatModelPrice(max);
  return EMPTY_PRICE_LABEL;
};

export const buildImageUrl = (
  imagePath: unknown,
  imageBaseUrl = MODEL_IMAGE_BASE_URL,
): string => {
  const path = safeString(imagePath);
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  if (path.startsWith("/")) return path;

  return `${imageBaseUrl.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
};

export const stripHtml = (value: unknown): string => {
  return safeString(value).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
};

export const parseAvailability = (value: string): boolean | null => {
  const normalized = value.trim().toLowerCase();
  if (normalized === "yes") return true;
  if (normalized === "no") return false;
  return null;
};

export const createStableId = (value: string, index: number): string => {
  const slug = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return slug || `item-${index + 1}`;
};
