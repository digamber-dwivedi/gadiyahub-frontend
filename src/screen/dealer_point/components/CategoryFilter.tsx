import { useEffect } from "react";
import {
  useBrandByCategories,
  useModelByBrand,
  useNewCategories,
} from "@/redux/services/new_vehicle";

const CategoryFilter = ({ filters, setFilters }: any) => {
  const { data: categoriesData } = useNewCategories();

  const { data: brandData } = useBrandByCategories(
    { categoryIds: [Number(filters.categoryId)] },
    { skip: !filters.categoryId || filters.categoryId === 0 }
  );

  const { data: modelData } = useModelByBrand(
    { id: filters.brandId || 0, categoryId: filters.categoryId || 0 },
    {
      skip:
        !filters.brandId ||
        filters.brandId === 0 ||
        !filters.categoryId ||
        filters.categoryId === 0,
    }
  );

  // ✅ Sync ID → Name when data is loaded
  useEffect(() => {
    if (filters.categoryId && categoriesData?.data) {
      const category = categoriesData.data.find(
        (c) => c.id === filters.categoryId
      );
      if (category && category.name !== filters.category) {
        setFilters((prev: any) => ({ ...prev, category: category.name }));
      }
    }
  }, [filters.categoryId, categoriesData]);

  useEffect(() => {
    if (filters.brandId && brandData?.data) {
      const brand = brandData.data.find((b) => b.id === filters.brandId);
      if (brand && brand.name !== filters.brand) {
        setFilters((prev: any) => ({ ...prev, brand: brand.name }));
      }
    }
  }, [filters.brandId, brandData]);

  useEffect(() => {
    if (filters.modelId && modelData?.data) {
      const model = modelData.data.find((m) => m.id === filters.modelId);
      if (model && model.name !== filters.model) {
        setFilters((prev: any) => ({ ...prev, model: model.name }));
      }
    }
  }, [filters.modelId, modelData]);

  return (
    <div className="space-y-3">
      {/* Category */}
      <select
        value={filters.category}
        onChange={(e) => {
          const name = e.target.value;
          const item = categoriesData?.data?.find((c) => c.name === name);
          setFilters((prev: any) => ({
            ...prev,
            category: name,
            categoryId: item?.id ?? 0,
            brand: "",
            brandId: null,
            model: "",
            modelId: null,
          }));
        }}
        className="select w-full font-semibold focus:outline-0 focus:border-primary text-primary shadow"
      >
        <option value="">Select Category</option>
        {categoriesData?.data?.map((item) => (
          <option key={item.id} value={item.name}>
            {item.name}
          </option>
        ))}
      </select>

      {/* Brand */}
      <select
        value={filters.brand}
        disabled={!filters.categoryId || filters.categoryId === 0}
        onChange={(e) => {
          const name = e.target.value;
          const item = brandData?.data?.find((b) => b.name === name);
          setFilters((prev: any) => ({
            ...prev,
            brand: name,
            brandId: item?.id ?? 0,
            model: "",
            modelId: null,
          }));
        }}
        className="select w-full font-semibold focus:outline-0 focus:border-primary text-primary shadow"
      >
        <option value="">Select Brand</option>
        {brandData?.data?.map((item) => (
          <option key={item.id} value={item.name}>
            {item.name}
          </option>
        ))}
      </select>

      {/* Model */}
      <select
        value={filters.model}
        disabled={!filters.brandId || filters.brandId === 0}
        onChange={(e) => {
          const name = e.target.value;
          const item = modelData?.data?.find((m) => m.name === name);
          setFilters((prev: any) => ({
            ...prev,
            model: name,
            modelId: item?.id ?? 0,
          }));
        }}
        className="select w-full font-semibold focus:outline-0 focus:border-primary text-primary shadow"
      >
        <option value="">Select Model</option>
        {modelData?.data?.map((item) => (
          <option key={item.id} value={item.name}>
            {item.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategoryFilter;
