import { skipToken } from "@reduxjs/toolkit/query";
import { useVehicleFilter } from "@/redux/services/used_vehicle";
import {
  useUsedCategories,
  useSubcategoryByCategory,
  useBrandBySubcategory,
  useModelByBrand,
} from "@/redux/services/new_vehicle";
import { filterParamsToSelected } from "@/shared/utils/filterUtils";
import { usedFilterParams, Filter } from "@/types";
import { mapToCarCardProps } from "../components/mapToCarCardProps";
import { useMemo } from "react";

const useUsedVehicleData = (
  filterParams: usedFilterParams,
  filters: Filter[]
) => {
  // const { data: categoryData } = useUsedCategories();
  // const { data: subcategoryData } = useSubcategoryByCategory({
  //   id: categoryData?.data.find((c) => c.name === filterParams.Category)?.id || 0,
  // });

  // const { data: brandData } = useBrandBySubcategory(
  //   filterParams.SubCategory
  //     ? {
  //         id: subcategoryData?.data.find((s) => s.name === filterParams.SubCategory)?.id || 0,
  //       }
  //     : skipToken
  // );

  // const { data: modelData } = useModelByBrand(
  //   filterParams.Brand
  //     ? {
  //         id: brandData?.data.find((b) => b.name === filterParams.Brand)?.id || 0,
  //         categoryId: categoryData?.data.find((c) => c.name === filterParams.Category)?.id || 0,
  //       }
  //     : skipToken
  // );

  // const categoryId = categoryData?.data.find((c) => c.name === filterParams.Category)?.id;
  // const subCategoryId = subcategoryData?.data.find((s) => s.name === filterParams.SubCategory)?.id;
  // const brandId = brandData?.data.find((b) => b.name === filterParams.Brand)?.id;
  // const modelId = modelData?.data.find((m) => m.name === filterParams.Model)?.id;

  const { data, isLoading } = useVehicleFilter({
    ...filterParams,
    // CategoryId: categoryId,
    // SubCategoryId: subCategoryId,
    // BrandId: brandId,
    // modelId: modelId,
  });

  // ✅ Memoize filterData so reference doesn’t change on every render
  const filterData = useMemo(() => {
    return data?.data?.map(mapToCarCardProps) || [];
  }, [data?.data]);

  const defaultSelected = useMemo(
    () => filterParamsToSelected(filterParams),
    [filterParams]
  );

  return {
    defaultSelected,
    filterData,
    isLoading,
    totalPages: data?.totalpages ?? 0,
    currentPage: data?.pageNo ?? 1,
  };
};

export default useUsedVehicleData;
