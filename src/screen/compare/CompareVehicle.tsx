"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaTimes } from "react-icons/fa";

import {
  useLazyBrandByCategories,
  useLazyGetOnRoadPrice,
} from "@/redux/services/new_vehicle";
import { compareModelApi, variantApi } from "@/api-client/new-vehicle";
import { SectionWrapper } from "@/components/comman";
import AddVehicleToCompare from "./components/AddVehicleToCompare";
import VehicleCardSkeleton from "./skeleton/VehicleCardSkeleton";
import VehicleCard from "./components/VehicleCard";
import VehicleSpecsAccordion from "./components/VehicleSpecsAccordion";
import GetOnRoadModal from "./components/GetOnRoadModal";
import DuplicateWarningModal from "./components/DuplicateWarningModal";
import SpecsAccordionSkeleton from "./skeleton/SpecsAccordionSkeleton";
import { APP_ROUTES } from "@/shared/constants";
import { parseVariantComparisonPath } from "@/shared/utils/seoPathGenerator";
import VehicleComparison from "../home/VehicleComparison";

const CompareVehicle: React.FC = () => {
  const params = useParams();
  const router = useRouter();
  const slugParam = params?.slug as string;
  const category = params?.category as string;

  // -----------------------------
  // SLUG PARSING
  // -----------------------------
  const parsedSlugs = parseVariantComparisonPath(slugParam);
  const paddedSlugs = [...parsedSlugs, null, null].slice(0, 3);
  const validVariantSlugs = paddedSlugs.filter(
    (s): s is string => typeof s === "string",
  );

  // -----------------------------
  // STATES
  // -----------------------------
  const [editingIndexes, setEditingIndexes] = useState<number[]>([]);
  const [pendingIndexes, setPendingIndexes] = useState<number[]>([]);
  const [showDuplicateModal, setShowDuplicateModal] = useState(false);

  const [modelVariantsMap, setModelVariantsMap] = useState<
    Record<string, any[]>
  >({});

  const [showPriceModal, setShowPriceModal] = useState(false);
  const [priceLoading, setPriceLoading] = useState(false);
  const [priceResults, setPriceResults] = useState<Record<number, any>>({});
  // -----------------------------
  // API
  // -----------------------------
  const { data: compareVariantsData, isLoading: isCompareLoading } =
    compareModelApi.compareVariants({
      variantSlugs: validVariantSlugs,
      stateId: 10,
    });

  const vehicles = compareVariantsData?.data?.vehicles ?? [];

  const [triggerBrands, { data: brandData }] = useLazyBrandByCategories();
  const [fetchPriceTrigger] = useLazyGetOnRoadPrice();

  //  LAZY VARIANT API
  const [fetchVariantsByModel] = variantApi.listByModelIdLazy();

  // -----------------------------
  // DERIVED
  // -----------------------------
  const brandList = Array.isArray(brandData?.data)
    ? brandData.data
    : brandData?.data
      ? [brandData.data]
      : [];

  const isInitialComparePending =
    isCompareLoading || compareVariantsData?.data?.vehicles === undefined;

  const isAnyPriceMissing = vehicles.some((v: any) => {
    const n = Number(v.price);
    return Number.isNaN(n) || n <= 0;
  });

  // -----------------------------
  // EFFECTS
  // -----------------------------
  useEffect(() => {
    if (vehicles[0]?.categoryId) {
      triggerBrands({ categoryIds: [vehicles[0].categoryId] });
    }
  }, [vehicles, triggerBrands]);

  useEffect(() => {
    const fetchVariants = async () => {
      for (const vehicle of vehicles) {
        const modelId = vehicle.modelId;
        if (!modelId || modelVariantsMap[modelId]) continue;

        const result = await fetchVariantsByModel({ modelId }, false);

        //  Type-safe narrowing
        if (!("data" in result)) continue;

        const response = result.data;
        if (!response || !Array.isArray(response.data)) continue;

        setModelVariantsMap((prev) => ({
          ...prev,
          [modelId]: response.data,
        }));
      }
    };

    if (vehicles.length) {
      fetchVariants();
    }
  }, [vehicles, fetchVariantsByModel, modelVariantsMap]);

  // -----------------------------
  // HELPERS
  // -----------------------------
  const updateUrlWithSlugs = (slugs: (string | null)[]) => {
    router.replace(APP_ROUTES.COMPARE(category, slugs));
  };

  // -----------------------------
  // HANDLERS
  // -----------------------------
  const handleAddVehicle = (index: number, _: number, variantSlug: string) => {
    if (parsedSlugs.includes(variantSlug)) {
      setShowDuplicateModal(true);
      return;
    }

    setPendingIndexes((p) => [...p, index]);

    const updated = [...paddedSlugs];
    updated[index] = variantSlug;
    updateUrlWithSlugs(updated);

    setEditingIndexes((p) => p.filter((i) => i !== index));
  };

  const handleRemoveVehicle = (index: number) => {
    const updated = paddedSlugs.filter((_, i) => i !== index);
    updateUrlWithSlugs([...updated, null].slice(0, 3));
  };

  const handleChangeVariant = (index: number, newSlug: string) => {
    if (parsedSlugs.includes(newSlug)) {
      setShowDuplicateModal(true);
      return;
    }

    setPendingIndexes((p) => [...p, index]);

    const updated = [...paddedSlugs];
    updated[index] = newSlug;
    updateUrlWithSlugs(updated);
  };

  const handleEditToggle = (index: number) => {
    setEditingIndexes((p) =>
      p.includes(index) ? p.filter((i) => i !== index) : [...p, index],
    );
  };

  const handleGetOnRoadForAll = async () => {
    if (!vehicles.length) return;

    setShowPriceModal(true);
    setPriceLoading(true);
    setPriceResults({});

    const results = await Promise.all(
      vehicles.map((v: any) =>
        fetchPriceTrigger({ id: v.variantId, stateid: 10 })
          .unwrap()
          .then((res) => ({ id: v.variantId, res }))
          .catch((err) => ({ id: v.variantId, err })),
      ),
    );

    const map: Record<number, any> = {};
    results.forEach((r) => {
      map[r.id] = "res" in r ? r.res : { error: r.err };
    });

    setPriceResults(map);
    setPriceLoading(false);
  };

  // -----------------------------
  // RENDER
  // -----------------------------
  return (
    <>
      <SectionWrapper>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-w-6xl mx-auto">
          {isInitialComparePending
            ? [0, 1, 2].map((i) => <VehicleCardSkeleton key={i} />)
            : paddedSlugs.map((slug, index) => {
                const vehicle = vehicles.find((v: any) => v.slug === slug);

                if (pendingIndexes.includes(index)) {
                  return <VehicleCardSkeleton key={index} />;
                }

                if (editingIndexes.includes(index)) {
                  return (
                    <div key={index} className="relative">
                      <button
                        onClick={() => handleEditToggle(index)}
                        className="absolute top-1 right-1 p-1 bg-white rounded-full"
                      >
                        <FaTimes size={12} />
                      </button>

                      <AddVehicleToCompare
                        index={index}
                        brandList={brandList}
                        selectedCategoryId={vehicles[0]?.categoryId}
                        showCategoryField={false}
                        onAdd={handleAddVehicle}
                      />
                    </div>
                  );
                }

                if (vehicle) {
                  return (
                    <VehicleCard
                      key={index}
                      vehicle={vehicle}
                      index={index}
                      variantSlugs={validVariantSlugs}
                      modelVariantsMap={modelVariantsMap}
                      showRemoveButton={validVariantSlugs.length === 3}
                      onVariantChange={handleChangeVariant}
                      onRemove={() => handleRemoveVehicle(index)}
                      onEdit={() => handleEditToggle(index)}
                      onGetOnRoad={handleGetOnRoadForAll}
                      isAnyPriceMissing={isAnyPriceMissing}
                    />
                  );
                }

                return (
                  <AddVehicleToCompare
                    key={index}
                    index={index}
                    brandList={brandList}
                    selectedCategoryId={vehicles[0]?.categoryId}
                    showCategoryField={false}
                    onAdd={handleAddVehicle}
                  />
                );
              })}
        </div>

        {validVariantSlugs.length >= 2 &&
          (isCompareLoading ? (
            <SpecsAccordionSkeleton />
          ) : (
            <VehicleSpecsAccordion
              compareData={compareVariantsData?.data}
              parsedIds={validVariantSlugs}
            />
          ))}

        <DuplicateWarningModal
          open={showDuplicateModal}
          onClose={() => setShowDuplicateModal(false)}
        />
      </SectionWrapper>

      <GetOnRoadModal
        open={showPriceModal}
        loading={priceLoading}
        prices={priceResults}
        vehicles={vehicles}
        onClose={() => setShowPriceModal(false)}
      />

      <VehicleComparison categoryId={vehicles[0]?.categoryId} />
    </>
  );
};

export default CompareVehicle;
