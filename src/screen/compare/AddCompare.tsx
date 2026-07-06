"use client";

import React, { useEffect, useState } from "react";
import { SectionWrapper } from "@/components/comman";
import {
  useLazyBrandByCategories,
  useLazyCompareModelByModelIds,
  useNewCategories,
} from "@/redux/services/new_vehicle";
import AddVehicleToCompare from "./components/AddVehicleToCompare";
import Link from "next/link";
import DuplicateWarningModal from "./components/DuplicateWarningModal";
import VehicleInfoCard from "./components/VehicleInfoCard";
import VehicleInfoCardSkeleton from "./skeleton/VehicleInfoCardSkeleton";
import { APP_ROUTES } from "@/shared/constants";

type VehicleSelection = {
  modelId: number | null;
  variantSlug: string | null;
};

const AddCompare = () => {
  const [categoryId, setCategoryId] = useState<number | null>(null);

  const [vehicleSelections, setVehicleSelections] = useState<
    VehicleSelection[]
  >(
    Array.from({ length: 3 }, () => ({
      modelId: null,
      variantSlug: null,
    }))
  );

  const [modelDetails, setModelDetails] = useState<any[]>([null, null, null]);
  const [isDuplicateModalOpen, setDuplicateModalOpen] = useState(false);

  const [triggerCompareModels, { data: compareModelsData }] =
    useLazyCompareModelByModelIds();

  useEffect(() => {
    if (!compareModelsData?.data) return;

    setModelDetails(
      vehicleSelections.map(
        (sel) =>
          compareModelsData.data.find((m: any) => m.id === sel.modelId) || null
      )
    );
  }, [compareModelsData, vehicleSelections]);

  const { data: categoriesData } = useNewCategories();
  const categoryList = categoriesData?.data ?? [];

  const [triggerBrands, { data: brandData, isLoading: brandLoading }] =
    useLazyBrandByCategories();

  const brandList = Array.isArray(brandData?.data)
    ? brandData.data
    : brandData?.data
    ? [brandData.data]
    : [];

  const handleAddVehicle = (
    index: number,
    modelId: number,
    variantSlug: string
  ) => {
    const isDuplicate = vehicleSelections.some(
      (sel, i) => sel.variantSlug === variantSlug && i !== index
    );

    if (isDuplicate) {
      setDuplicateModalOpen(true);
      return;
    }

    const updated = [...vehicleSelections];
    updated[index] = { modelId, variantSlug };
    setVehicleSelections(updated);

    const modelIds = updated
      .map((v) => v.modelId)
      .filter((id): id is number => id !== null);

    triggerCompareModels({ modelIds });
  };

  const handleRemoveVehicle = (index: number) => {
    const updated = [...vehicleSelections];
    updated[index] = { modelId: null, variantSlug: null };
    setVehicleSelections(updated);

    const updatedDetails = [...modelDetails];
    updatedDetails[index] = null;
    setModelDetails(updatedDetails);
  };

  useEffect(() => {
    if (categoryId) {
      triggerBrands({ categoryIds: [categoryId] });
    }
  }, [categoryId]);

  const selectedVariantSlugs = vehicleSelections
    .map((v) => v.variantSlug)
    .filter((slug): slug is string => Boolean(slug));

  const selectedCategoryName = categoryList.find(
    (v) => v.id === categoryId
  )?.name;

  return (
    <>
      <SectionWrapper>
        {/* -----------------------------------------
            ✨ SEO Heading & Sub-heading Section
        ------------------------------------------ */}
        <div className="text-center mb-10">
          <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
            Compare Any Vehicle Easily
          </h1>
          <p className="text-gray-600 mt-3 max-w-3xl mx-auto text-sm">
            Easily compare models across price, features, performance, mileage
            and safety — supporting cars, bikes, scooters, EVs and commercial
            vehicles.
          </p>
        </div>

        {/* -----------------------------------------
            ✨ CAR SELECTION SECTION 
        ------------------------------------------ */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-6xl mx-auto">
          {[0, 1, 2].map((index) => {
            const selection = vehicleSelections[index];
            const model = modelDetails[index];

            const isLoading =
              selection.modelId && selection.variantSlug && !model;

            if (isLoading) {
              return <VehicleInfoCardSkeleton key={index} />;
            }

            if (selection.modelId && selection.variantSlug && model) {
              return (
                <VehicleInfoCard
                  key={index}
                  model={model}
                  onRemove={() => handleRemoveVehicle(index)}
                />
              );
            }

            return (
              <AddVehicleToCompare
                key={index}
                index={index}
                categoryList={index === 0 ? categoryList : undefined}
                brandList={brandList}
                brandLoading={brandLoading}
                selectedCategoryId={categoryId}
                setCategoryId={index === 0 ? setCategoryId : undefined}
                onCategoryChange={() => {
                  setVehicleSelections(
                    Array.from({ length: 3 }, () => ({
                      modelId: null,
                      variantSlug: null,
                    }))
                  );
                  setModelDetails([null, null, null]);
                }}
                brandDisabled={
                  (index === 0 && !categoryId) ||
                  (index === 1 && !vehicleSelections[0].variantSlug) ||
                  (index === 2 && !vehicleSelections[1].variantSlug)
                }
                onAdd={handleAddVehicle}
              />
            );
          })}
        </div>

        {/* -----------------------------------------
            ✨ COMPARE BUTTON
        ------------------------------------------ */}
        {selectedVariantSlugs.length >= 2 ? (
          <div className="flex justify-center mt-4">
            <Link
              href={APP_ROUTES.COMPARE(
                selectedCategoryName || "",
                selectedVariantSlugs
              )}
              className="btn btn-primary w-3xs"
            >
              Compare Now
            </Link>
          </div>
        ) : (
          <div className="flex justify-center mt-4 text-yellow-700">
            Select at least two vehicles to compare
          </div>
        )}
      </SectionWrapper>

      <DuplicateWarningModal
        open={isDuplicateModalOpen}
        onClose={() => setDuplicateModalOpen(false)}
      />
    </>
  );
};

export default AddCompare;
