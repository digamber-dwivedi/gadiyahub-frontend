// SpecificationUtils.ts

export type SpecItem = {
  subAttributeName: string;
  value: any;
};

export type StructuredSpecs = {
  [key: string]: SpecItem[];
};

/**
 * Returns only categories that contain valid specifications
 */
export const getValidCategories = (specifications?: StructuredSpecs) => {
  if (!specifications) return [];
  return Object.keys(specifications).filter((category) =>
    specifications[category]?.some(({ value }) => isValidValue(value))
  );
};

/**
 * Checks if a value is non-empty and usable
 */
export const isValidValue = (value: any): boolean =>
  value !== null && value !== undefined && value.toString().trim() !== "";

/**
 * Filter out invalid values inside a category
 */
export const filterValidSpecs = (specs?: SpecItem[]) =>
  (specs || []).filter(({ value }) => isValidValue(value));
