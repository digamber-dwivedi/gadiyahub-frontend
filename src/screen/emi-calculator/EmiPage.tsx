"use client";
import React, { useState, useMemo, useEffect } from "react";
import VariantListWithCards, { Variants } from "./VariantListWithCards";
import EmiCalculatorPanel from "./EmiCalculatorPanel";
import InfoHeading from "@/components/ui/heading/InfoHeading";
import { useParams } from "next/navigation";
import { variantApi } from "@/api-client/new-vehicle";
import { skipToken } from "@reduxjs/toolkit/query";
import { mapDataToVariants } from "@/shared/utils/VehicleDetail";
import { useSelector } from "react-redux";

export default function EmiPage() {
  const params = useParams();
  const slug = Array.isArray(params.model)
    ? params.model.join("/")
    : params.model;
  const state = useSelector((state: any) => state.location.state);
  const actualStateId = state.id > 0 ? state.id : 10;
  const { data, isLoading } = variantApi.listWebBySlug(
    slug ? { slug, stateId: actualStateId } : skipToken,
  );
  const variants: Variants[] = useMemo(() => {
    if (!Array.isArray(data?.data)) return [];
    return mapDataToVariants(data.data);
  }, [data]);

  const [selectedVariant, setSelectedVariant] = useState<Variants | null>(null);
  useEffect(() => {
    if (!selectedVariant && variants.length > 0) {
      setSelectedVariant(variants[0]);
    }
  }, [variants, selectedVariant]);

  if (isLoading) return <p className="p-4">Loading variants...</p>;

  return (
    <div className="my-4 sm:px-3 px-1">
      <InfoHeading heading="EMI Calculator By Variant" />
      <div className="flex flex-col-reverse lg:flex-row gap-2 md:gap-6">
        <div className="w-full lg:w-2/5">
          <VariantListWithCards
            variants={variants}
            activeVariantId={selectedVariant?.id ?? 0}
            onSelect={setSelectedVariant}
          />
        </div>
        <div className="w-full lg:w-3/5">
          <EmiCalculatorPanel
            categoryId={variants[0].categoryId}
            onRoadPrice={selectedVariant?.price}
            vehicleName={selectedVariant?.variantName || ""}
          />
        </div>
      </div>
    </div>
  );
}
