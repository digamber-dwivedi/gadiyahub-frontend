"use client";

import React from "react";
import { Formik, Form } from "formik";
import {
  useLazyModelByBrandCategory,
} from "@/redux/services/new_vehicle";
import DropdownField from "@/components/form/DropdownField";
import AddIconPlaceholder from "./AddIconPlaceholder";
import { variantApi } from "@/api-client/new-vehicle";
import { buildVariantLabel } from "@/screen/vehicle_details/components/emi_calculator/utils";

interface AddVehicleProps {
  index: number;
  categoryList?: any[];
  brandList?: any[];
  selectedCategoryId?: number | null;
  onCategoryChange?: () => void;
  setCategoryId?: (id: number) => void;
  onAdd: (index: number, modelId: number, variantSlug: string) => void;
  disabled?: boolean;
  showCategoryField?: boolean;
  brandLoading?: boolean;
  brandDisabled?: boolean;
}

const AddVehicleToCompare: React.FC<AddVehicleProps> = ({
  index,
  categoryList,
  brandList,
  brandLoading,
  selectedCategoryId,
  setCategoryId,
  showCategoryField = true,
  onCategoryChange,
  onAdd,
  disabled = false,
  brandDisabled,
}) => {
  const [triggerModels, { data: modelsData, isLoading: isModelsLoading }] =
    useLazyModelByBrandCategory();

  const [
    triggerVariants,
    { data: variantsData, isLoading: isVariantsLoading },
  ] = variantApi.listByModelIdLazy();

  const modelList = Array.isArray(modelsData?.data)
    ? modelsData.data
    : modelsData?.data
    ? [modelsData.data]
    : [];

  const variantList = Array.isArray(variantsData?.data)
    ? variantsData.data
    : variantsData?.data
    ? [variantsData.data]
    : [];

  return (
    <div
      className={`border-dashed border-2 w-full border-gray-400 flex-col rounded-xl sm:flex  items-center justify-center md:p-4 p-2 text-center bg-white  shadow-md ${
        index == 2 && "hidden "
      }`}
    >
      <AddIconPlaceholder />

      <Formik
        enableReinitialize
        initialValues={{
          category: selectedCategoryId || "",
          brand: "",
          model: "",
          variant: "",
        }}
        onSubmit={() => {}}
      >
        {({ values, setFieldValue }) => (
          <Form className="flex flex-col gap-2 w-full md:mt-4 mt-2">
            {showCategoryField && index === 0 && (
              <DropdownField
                name="category"
                value={values.category}
                options={
                  categoryList?.map((c) => ({
                    label: c.name,
                    value: c.id,
                  })) ?? []
                }
                disabled={disabled}
                onChange={(e) => {
                  const id = parseInt(e.target.value);
                  setFieldValue("category", id);
                  setFieldValue("brand", "");
                  setFieldValue("model", "");
                  setFieldValue("variant", "");
                  if (onCategoryChange) onCategoryChange();
                  if (setCategoryId) setCategoryId(id);
                }}
              />
            )}

            <DropdownField
              name="brand"
              value={values.brand}
              options={
                brandList?.map((b) => ({
                  label: b.name,
                  value: b.id,
                })) ?? []
              }
              disabled={brandDisabled}
              onChange={(e) => {
                const id = parseInt(e.target.value);
                setFieldValue("brand", id);
                setFieldValue("model", "");
                setFieldValue("variant", "");
                if (id && selectedCategoryId)
                  triggerModels({
                    brandId: id,
                    categoryIds: [selectedCategoryId],
                  });
              }}
              loading={brandLoading}
            />

            <DropdownField
              name="model"
              value={values.model}
              options={modelList.map((m) => ({
                label: m.name,
                value: m.id,
              }))}
              loading={isModelsLoading}
              disabled={!values.brand || disabled}
              onChange={(e) => {
                const id = e.target.value;
                setFieldValue("model", id);
                setFieldValue("variant", "");
                if (id) triggerVariants({ modelId: parseInt(id) });
              }}
            />

            <DropdownField
              name="variant"
              value={values.variant}
              options={variantList.map((v) => ({
                label: buildVariantLabel(v),
                value: v.slug,
              }))}
              loading={isVariantsLoading}
              disabled={!values.model || disabled}
              onChange={(e) => {
                const slug = e.target.value;
                setFieldValue("variant", slug);
                if (slug && values.model) {
                  onAdd(index, parseInt(values.model), slug);
                }
              }}
            />
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default AddVehicleToCompare;
