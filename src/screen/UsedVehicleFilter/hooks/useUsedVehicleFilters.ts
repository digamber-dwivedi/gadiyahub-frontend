import { useEffect, useState } from "react";
import {
  useUsedCategories,
  useSubcategoryByCategory,
  useBrandBySubcategory,
  useModelByBrand,
} from "@/redux/services/new_vehicle";
import { useFilterTab } from "@/redux/services/used_vehicle";
import { skipToken } from "@reduxjs/toolkit/query";
import { Filter } from "@/types";

const initialFilters: Filter[] = [
  // { label: "Category", options: [] },
  // { label: "Sub Category", options: [] },
  // { label: "Brand", options: [] },
  // { label: "Models", options: [] },
  { label: "Vehicle Categories", options: [] },
  { label: "Maker Descriptions", options: [] },
  { label: "Maker Models", options: [] },
  { label: "Color", options: [] },
  { label: "Fuel Type", options: [] },
  { label: "Body Type", options: [] },
  { label: "Seat Capacity", options: [] },
  { label: "Owner Number", options: [] },
];

export default function useUsedVehicleFilters(filterParams: any) {
  const [filters, setFilters] = useState<Filter[]>(initialFilters);
  const [priceRangeLimits, setPriceRangeLimits] = useState<[number, number]>([
    1000, 50000000,
  ]);
  const [kmRangeLimits, setKmRangeLimits] = useState<[number, number]>([
    0, 200000,
  ]);
  const [yearRangeLimits, setYearRangeLimits] = useState<[number, number]>([
    2000, 2025,
  ]);

  const { data: filterTabData } = useFilterTab();
  // const { data: categoryData } = useUsedCategories();
  // const { data: subcategoryData } = useSubcategoryByCategory({
  //   id:
  //     categoryData?.data.find((c) => c.name === filterParams.Category)?.id || 0,
  // });
  // const { data: brandData } = useBrandBySubcategory(
  //   filterParams.SubCategory
  //     ? {
  //         id:
  //           subcategoryData?.data.find(
  //             (s) => s.name === filterParams.SubCategory
  //           )?.id || 0,
  //       }
  //     : skipToken
  // );
  // const { data: modelData } = useModelByBrand(
  //   filterParams.Brand
  //     ? {
  //         id:
  //           brandData?.data.find((b) => b.name === filterParams.Brand)?.id || 0,
  //         categoryId:
  //           categoryData?.data.find((c) => c.name === filterParams.Category)
  //             ?.id || 0,
  //       }
  //     : skipToken
  // );

  const updateOptions = (label: string, options: string[]) => {
    setFilters((prev) =>
      prev.map((filter) =>
        filter.label === label ? { ...filter, options } : filter
      )
    );
  };

  // useEffect(() => {
  //   if (categoryData?.data) {
  //     updateOptions(
  //       "Category",
  //       categoryData.data.map((c) => c.name)
  //     );
  //   }
  // }, [categoryData]);

  // useEffect(() => {
  //   if (subcategoryData?.data) {
  //     updateOptions(
  //       "Sub Category",
  //       subcategoryData.data.map((s) => s.name)
  //     );
  //   }
  // }, [subcategoryData]);

  // useEffect(() => {
  //   if (brandData?.data) {
  //     updateOptions(
  //       "Brand",
  //       brandData.data.map((b) => b.name)
  //     );
  //   }
  // }, [brandData]);

  // useEffect(() => {
  //   if (modelData?.data) {
  //     updateOptions(
  //       "Models",
  //       modelData.data.map((m) => m.name)
  //     );
  //   }
  // }, [modelData]);

  useEffect(() => {
    if (!filterTabData?.data) return;

    const data = filterTabData.data;
    updateOptions("Vehicle Categories", data.vehicleCategories || []);
    updateOptions("Maker Descriptions", data.makerDescriptions || []);
    updateOptions("Maker Models", data.makerModels || []);
    updateOptions("Color", data.colors || []);
    updateOptions("Fuel Type", data.fuelTypes || []);
    updateOptions("Body Type", data.bodyTypes || []);
    updateOptions("Seat Capacity", data.seatCapacities || []);
    updateOptions("Owner Number", data.ownerNumbers || []);
    // Ranges
    setPriceRangeLimits([data.minPrice ?? 1000, data.maxPrice ?? 50000]);
    setKmRangeLimits([data.minOdometer ?? 0, data.maxOdometer ?? 200000]);
    setYearRangeLimits([
      data.minManufactureYear ?? 2000,
      data.maxManufactureYear ?? 2025,
    ]);
  }, [filterTabData]);

  return {
    filters,
    priceRangeLimits,
    kmRangeLimits,
    yearRangeLimits,
  };
}
