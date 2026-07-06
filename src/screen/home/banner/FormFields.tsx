"use client";

import React, { useEffect } from "react";
import {
  useUsedCategories,
  useModelByBrandCategory,
  useNewCategoryOrder,
  useElectricCategoryOrder,
  useBrandByCategoryOrder,
} from "@/redux/services/new_vehicle";

import { skipToken } from "@reduxjs/toolkit/query";

const FormFields = ({
  activeTab,
  values,
  setValues,
  onSelectionChange,
  initialCategory,
}: any) => {
  const categoryType =
    activeTab === "New Vehicle"
      ? "New"
      : activeTab === "Used Vehicle"
        ? "Used"
        : "EV";


  const usedCat = useUsedCategories(
    activeTab === "Used Vehicle" ? undefined : skipToken,
  );

  const electricCat = useElectricCategoryOrder(
    activeTab === "Electric Vehicle" ? undefined : skipToken,
  );

  let categories: any[] = [];

  if (activeTab === "New Vehicle") {
    categories = initialCategory;
  }

  if (activeTab === "Used Vehicle") {
    categories = usedCat.data?.data || [];
  }

  if (activeTab === "Electric Vehicle") {
    categories = electricCat.data?.data || [];
  }

  const selectedCategory = categories.find(
    (c) => c.id === Number(values.category),
  );

  // brand API
  const { data: brandData } = useBrandByCategoryOrder(
    values.category
      ? { Pageno: 1, Pagesize: 30, CategoryId: values.category }
      : skipToken,
  );

  const brands = brandData?.data || [];

  const selectedBrand = brands.find((b) => b.id === Number(values.brand));

  // model API
  const { data: modelData } = useModelByBrandCategory(
    values.brand
      ? {
          brandId: Number(values.brand),
          categoryIds: values.category,
        }
      : skipToken,
  );

  const models = modelData?.data || [];

  useEffect(() => {
    onSelectionChange?.({
      categoryName: selectedCategory?.name,
      brandName: selectedBrand?.name,
    });
  }, [selectedCategory?.name, selectedBrand?.name]);

  return (
    <div className="space-y-3">
      {/* CATEGORY */}
      <select
        className="w-full bg-white text-slate-700 text-sm
        border border-gray-200 rounded-md px-3 py-2
        focus:outline-none focus:border-slate-400
        hover:border-slate-300 shadow-sm"
        value={values.category}
        onChange={(e) =>
          setValues({
            category: e.target.value,
            brand: "",
            model: "",
          })
        }
      >
        <option value="">Select {categoryType} Category</option>

        {categories.map((cat: any) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>

      {/* BRAND */}
      <select
        className="w-full bg-white text-slate-700 text-sm
        border border-gray-200 rounded-md px-3 py-2
        focus:outline-none focus:border-slate-400
        hover:border-slate-300 shadow-sm"
        disabled={!values.category}
        value={values.brand}
        onChange={(e) =>
          setValues({
            ...values,
            brand: e.target.value,
            model: "",
          })
        }
      >
        <option value="">Select {categoryType} Brand</option>

        {brands.map((b: any) => (
          <option key={b.id} value={b.id}>
            {b.name}
          </option>
        ))}
      </select>

      {/* MODEL */}
      <select
        className="w-full bg-white text-slate-700 text-sm
        border border-gray-200 rounded-md px-3 py-2
        focus:outline-none focus:border-slate-400
        hover:border-slate-300 shadow-sm"
        disabled={!values.brand}
        value={values.model}
        onChange={(e) =>
          setValues({
            ...values,
            model: e.target.value,
          })
        }
      >
        <option value="">Select {categoryType} Model</option>

        {models.map((m: any) => (
          <option key={m.slug} value={m.slug}>
            {m.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FormFields;
