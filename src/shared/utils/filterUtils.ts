import { usedFilterParams } from "@/types";

// Converts `usedFilterParams` to query string object
export const filterParamsToQuery = (params: Partial<usedFilterParams>) => {
  const query: Record<string, string> = {};
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      if (key !== "pageNo" && key !== "pageSize") {
        query[key] = String(value);
      }
    }
  });
  return query;
};

// Converts query string back to `usedFilterParams`
export const queryToFilterParams = (
  query: URLSearchParams
): usedFilterParams => {
  const getString = (key: string): string | undefined => {
    const val = query.get(key);
    return val && val.trim() !== "" ? val : undefined;
  };

  const getNumber = (key: string): number | undefined => {
    const val = query.get(key);
    return val && val.trim() !== "" ? Number(val) : undefined;
  };

  return {
    pageNo: 1,
    pageSize: 30,
    // Category: getString("Category"),
    // SubCategory: getString("SubCategory"),
    // Brand: getString("Brand"),
    // Model: getString("Model"),
    vehicleCategories: getString("vehicleCategories"),
    makerDescriptions: getString("makerDescriptions"),
    makerModels: getString("makerModels"),
    Color: getString("Color"),
    FuelType: getString("FuelType"),
    BodyType: getString("BodyType"),
    seatCapacity: getString("seatCapacity"),
    OwnerNumber: getString("OwnerNumber"),
    minPrice: getNumber("minPrice"),
    maxPrice: getNumber("maxPrice"),
    minOdometer: getNumber("minOdometer"),
    maxOdometer: getNumber("maxOdometer"),
    minManufactureYear: getNumber("minManufactureYear"),
    maxManufactureYear: getNumber("maxManufactureYear"),
  };
};

// Converts `usedFilterParams` to FilterSidebar selection format
export const filterParamsToSelected = (
  params: usedFilterParams
): Record<string, string[]> => {
  const selected: Record<string, string[]> = {};
  // if (params.Category) selected.Category = [params.Category];
  // if (params.SubCategory) selected["Sub Category"] = [params.SubCategory];
  // if (params.Brand) selected.Brand = [params.Brand];
  // if (params.Model) selected.Models = [params.Model];
  if (params.vehicleCategories)
    selected["Vehicle Categories"] = [params.vehicleCategories];
  if (params.makerDescriptions)
    selected["Maker Descriptions"] = [params.makerDescriptions];
  if (params.makerModels) selected["Maker Models"] = [params.makerModels];
  if (params.Color) selected.Color = [params.Color];
  if (params.FuelType) selected["Fuel Type"] = [params.FuelType];
  if (params.BodyType) selected["Body Type"] = [params.BodyType];
  if (params.seatCapacity) selected["Seat Capacity"] = [params.seatCapacity];
  if (params.OwnerNumber) selected["Owner Number"] = [params.OwnerNumber];
  if (params.minPrice !== undefined)
    selected.minPrice = [String(params.minPrice)];
  if (params.maxPrice !== undefined)
    selected.maxPrice = [String(params.maxPrice)];
  if (params.minOdometer !== undefined)
    selected.minOdometer = [String(params.minOdometer)];
  if (params.maxOdometer !== undefined)
    selected.maxOdometer = [String(params.maxOdometer)];
  if (params.minManufactureYear !== undefined)
    selected.minManufactureYear = [String(params.minManufactureYear)];
  if (params.maxManufactureYear !== undefined)
    selected.maxManufactureYear = [String(params.maxManufactureYear)];

  return selected;
};

// Utility to reset dependent dropdowns when parent changes
export const clearDependentFilters = (
  selected: Record<string, Set<string>>,
  changedKey: string
): Record<string, Set<string>> => {
  const keysToClear: Record<string, string[]> = {
    // Category: ["Sub Category", "Brand", "Models"],
    // "Sub Category": ["Brand", "Models"],
    // Brand: ["Models"],
  };

  const newSelected: Record<string, Set<string>> = {};

  for (const key in selected) {
    if (!keysToClear[changedKey]?.includes(key)) {
      newSelected[key] = new Set(selected[key]); // keep current values
    }
  }

  return newSelected;
};
