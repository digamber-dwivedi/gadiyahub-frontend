
export const buildDealerPayload = (filters: any) => ({
  PageNumber: 1,
  PageSize: 10,
  ...(filters.categoryId && { CategoryId: filters.categoryId }),
  ...(filters.brandId && { BrandId: filters.brandId }),
  ...(filters.modelId && { ModelId: filters.modelId }),
  ...(filters.stateId && { StateId: filters.stateId }),
  ...(filters.districtId && { DistrictId: filters.districtId }),
  ...(filters.cityId && { CityId: filters.cityId }),
});
