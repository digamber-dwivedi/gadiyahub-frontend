// utils.ts
import { formatPrice } from "@/shared/utils/FormatPrice";
import { VariantOption } from "./types";

export const SNAP_STEP = 5000;

export const snapToNearestStep = (value: number, step = SNAP_STEP) =>
  Math.round(value / step) * step;

export const clamp = (v: number, a: number, b: number) =>
  Math.max(a, Math.min(v, b));

export const buildVariantLabel = (v: VariantOption) => {
  const fuel = v.fuelType ? v.fuelType : "";

  // Manual aayega to hide (case-insensitive)
  const rawTransmission = v.transmission ?? "";
  const transmission =
    rawTransmission.toLowerCase() === "manual" ? "" : rawTransmission;

  const meta =
    fuel && transmission
      ? `(${fuel}, ${transmission})`
      : fuel
      ? `(${fuel})`
      : transmission
      ? `(${transmission})`
      : "";

  const priceLabel = formatPrice(v.price);

  return `${v.name || v.variantName || ""} ${meta ? meta + " " : ""}${
    "₹" + priceLabel
  }`;
};
