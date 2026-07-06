import { newFilterParams } from "@/types";

// 🔑 Map between UI filter keys and query param keys
const keyMap: Record<string, string> = {
  Category: "Category",
  "Sub Category": "SubCategory",
  Brand: "Brand",
  // Models: "Model",
  "Fuel Type": "FuelType",
  Transmission: "Transmission",
  "Seat Capacity": "seatCapacity",
  minPrice: "minPrice",
  maxPrice: "maxPrice",
};

// Reverse map for params -> UI
const reverseKeyMap = Object.fromEntries(
  Object.entries(keyMap).map(([uiKey, paramKey]) => [paramKey, uiKey])
);

// Converts `newFilterParams` to query string object
export const newFilterParamsToQuery = (params: Partial<newFilterParams>) => {
  const query: Record<string, string> = {};
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      if (key !== "pageNo" && key !== "pageSize") {
        query[key] = String(value).trim();
      }
    }
  });
  return query;
};

// Converts query string back to `newFilterParams`
export const queryToNewFilterParams = (
  query: URLSearchParams
): newFilterParams => {
  const getString = (key: string): string | undefined => {
    const val = query.get(key);
    return val && val.trim() !== "" ? val.trim() : undefined;
  };

  const getNumber = (key: string): number | undefined => {
    const val = query.get(key);
    return val && val.trim() !== "" ? Number(val) : undefined;
  };

  return {
    pageNo: 1,
    pageSize: 15,
    Category: getString("Category"),
    SubCategory: getString("SubCategory"),
    Brand: getString("Brand"),
    // Model: getString("Model"),
    FuelType: getString("FuelType"),
    Transmission: getString("Transmission"),
    seatCapacity: getString("seatCapacity"),
    minPrice: getNumber("minPrice"),
    maxPrice: getNumber("maxPrice"),
  };
};

// Converts `newFilterParams` to FilterSidebar selection format (for UI)
export const newFilterParamsToSelected = (
  params: newFilterParams
): Record<string, string[]> => {
  const selected: Record<string, string[]> = {};
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      const uiKey = reverseKeyMap[key] || key;
      selected[uiKey] = [String(value).trim()];
    }
  });
  return selected;
};

// Utility to reset dependent dropdowns when parent changes
export const clearDependentFilters = (
  selected: Record<string, Set<string>>,
  changedKey: string
): Record<string, Set<string>> => {
  const dependencyTree: Record<string, string[]> = {
    Category: ["Sub Category", "Brand", "Models"],
    "Sub Category": ["Brand", "Models"],
    Brand: ["Models"],
  };

  const newSelected: Record<string, Set<string>> = {};
  for (const key in selected) {
    if (!dependencyTree[changedKey]?.includes(key)) {
      newSelected[key] = new Set(selected[key]);
    }
  }

  return newSelected;
};

// 🆕 Helper to map UI selection -> query params
export const selectionToParams = (
  sel: Record<string, string[]>,
  filterParams: Partial<newFilterParams>,
  pageNo = 1,
  pageSize = 15
) => {
  return {
    ...filterParams,
    pageNo,
    pageSize,
    ...Object.fromEntries(
      Object.entries(sel).map(([k, v]) => [keyMap[k] || k, v[0].trim()])
    ),
  };
};
