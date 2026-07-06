// EMICalculator.tsx
"use client";

import React, { useEffect, useState } from "react";

import { FORM_DEFINITION_IDS } from "@/shared/constants/contentId";
import showToast from "@/shared/utils/toast";
import { useUserFormSubmition } from "@/redux/services/content";
import { skipToken } from "@reduxjs/toolkit/query";

import { EMICalculatorProps, VariantOption } from "./types";
import { SNAP_STEP, snapToNearestStep, clamp } from "./utils";
import VehicleInfoCard from "./VehicleInfoCard";
import EmiSummaryCard from "./EmiSummaryCard";
import CollapsibleControls from "./CollapsibleControls";
import ExpandCollapseButton from "./ExpandCollapseButton";
import { variantApi } from "@/api-client/new-vehicle";
import { useSelector } from "react-redux";

const EMICalculator: React.FC<EMICalculatorProps> = ({
  modelSlug,
  variantSlug,
  categoryId,
  vehicleName,
  onGetOffer,
}) => {
  const state = useSelector((state: any) => state.location.state);
  const actualStateId = state.id > 0 ? state.id : 10;
  const defaultInterestRate = 9.5;
  const defaultDuration = categoryId == 1 ? 36 : 60;
  

  const {
    data: VariantListWebData,
    isLoading: isVariantListWebLoading,
    isFetching: isVariantListWebFetching,
  } = variantApi.listWebBySlug(
    modelSlug && modelSlug.length > 0
      ? { slug: modelSlug, stateId: actualStateId }
      : (skipToken as any),
  );

  const {
    data: priceData,
    isLoading: isPriceLoading,
    error: priceError,
  } = variantApi.onRoadPrice(
    variantSlug && variantSlug.length > 0
      ? {
          slug: variantSlug,
          stateid: actualStateId,
        }
      : (skipToken as any),
  );

  const [variants, setVariants] = useState<VariantOption[]>([]);
  const [selectedVariantSlug, setSelectedVariantSlug] = useState<string | null>(
    variantSlug ?? null,
  );
  const [rawVehiclePrice, setRawVehiclePrice] = useState<number>(0);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(10);
  const [sliderTouched, setSliderTouched] = useState<boolean>(false);
  const [interestRate, setInterestRate] = useState<number>(defaultInterestRate);
  const [duration, setDuration] = useState<number>(defaultDuration);
  const [showAllDurations, setShowAllDurations] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState<boolean>(false);

  const [submitUserForm] = useUserFormSubmition();

  useEffect(() => {
    const arr = VariantListWebData?.data ?? VariantListWebData ?? [];
    if (Array.isArray(arr) && arr.length > 0) {
      const mapped: VariantOption[] = arr
        .map((v: any) => ({
          slug: String(v.slug ?? ""),
          name: String(v.variantName ?? v.name ?? ""),
          price: Number(v.price) || 0,
          fuelType: v.fuelType ?? null,
          transmission: v.transmission ?? null,
        }))
        .sort((a, b) => (a.price || 0) - (b.price || 0));

      setVariants(mapped);
      if (
        typeof variantSlug === "string" &&
        variantSlug.length > 0 &&
        mapped.some((m) => m.slug === variantSlug)
      ) {
        setSelectedVariantSlug(variantSlug);
      } else {
        if (
          !selectedVariantSlug ||
          !mapped.some((m) => m.slug === selectedVariantSlug)
        ) {
          setSelectedVariantSlug(mapped[0].slug);
        }
      }
    } else {
      setVariants([]);
      if (!variantSlug) {
        setSelectedVariantSlug(null);
      }
    }
  }, [VariantListWebData, variantSlug]);
  useEffect(() => {
    if (selectedVariantSlug == null) {
      setRawVehiclePrice(0);
      return;
    }
    const selected = variants.find((v) => v.slug === selectedVariantSlug);
    if (selected) {
      setRawVehiclePrice(selected.price || 0);
    } else if (!variantSlug || selectedVariantSlug !== variantSlug) {
      setRawVehiclePrice(0);
    }
    setDownPaymentPercent(10);
    setInterestRate(defaultInterestRate);
    setDuration(defaultDuration);
    setSliderTouched(false);
  }, [
    selectedVariantSlug,
    variants,
    defaultDuration,
    defaultInterestRate,
    variantSlug,
  ]);

  useEffect(() => {
    const resp = priceData?.data;
    const onRoad = resp?.onRoadPrice ?? null;

    if (typeof onRoad === "number" && !isNaN(onRoad) && onRoad > 0) {
      setRawVehiclePrice(onRoad);
      setDownPaymentPercent((prev) => {
        if (
          typeof prev === "number" &&
          !isNaN(prev) &&
          prev >= 0 &&
          prev <= 100
        )
          return prev;
        return 10;
      });
      setSliderTouched(false);
    } else if (
      resp &&
      typeof resp === "object" &&
      typeof resp.onRoadPrice === "number"
    ) {
      setRawVehiclePrice(resp.onRoadPrice);
      setDownPaymentPercent((prev) => {
        if (
          typeof prev === "number" &&
          !isNaN(prev) &&
          prev >= 0 &&
          prev <= 100
        )
          return prev;
        return 10;
      });
      setSliderTouched(false);
    }
  }, [priceData]);

  const computeDownPaymentAmountFromPercent = (
    percent: number,
    snap: boolean,
  ) => {
    const intended = (rawVehiclePrice * percent) / 100;
    if (!snap) {
      return clamp(intended, 0, rawVehiclePrice);
    }
    const snapped = clamp(
      snapToNearestStep(intended, SNAP_STEP),
      0,
      rawVehiclePrice,
    );

    if (snapped >= rawVehiclePrice - SNAP_STEP / 2) {
      return rawVehiclePrice;
    }
    return snapped;
  };

  const downPaymentAmount = computeDownPaymentAmountFromPercent(
    downPaymentPercent,
    sliderTouched,
  );

  const displayedDownPaymentPercent = (() => {
    if (rawVehiclePrice <= 0) return 0;
    if (downPaymentAmount >= rawVehiclePrice - 1e-6) return 100;
    const pct = (downPaymentAmount / rawVehiclePrice) * 100;
    return Number(pct.toFixed(2));
  })();

  const onDownPaymentSliderChange = (valueStr: string) => {
    const rawPct = Number(valueStr || 0);
    if (rawVehiclePrice <= 0) {
      setDownPaymentPercent(rawPct);
      setSliderTouched(true);
      return;
    }

    setSliderTouched(true);
    const snappedAmount = computeDownPaymentAmountFromPercent(rawPct, true);
    const derivedPct =
      snappedAmount >= rawVehiclePrice - 1e-6
        ? 100
        : Number(((snappedAmount / rawVehiclePrice) * 100).toFixed(2));

    setDownPaymentPercent(derivedPct);
  };

  // --- EMI Calculation ---
  const loanAmount = Math.max(rawVehiclePrice - downPaymentAmount, 0);
  const monthlyInterestRate = interestRate / 12 / 100;
  const safeDuration = Math.max(1, Math.floor(duration) || 1);
  const isZeroInterest = Math.abs(monthlyInterestRate) < 1e-12;

  const emiRaw =
    loanAmount <= 0
      ? 0
      : isZeroInterest
        ? loanAmount / safeDuration
        : (loanAmount *
            monthlyInterestRate *
            Math.pow(1 + monthlyInterestRate, safeDuration)) /
          (Math.pow(1 + monthlyInterestRate, safeDuration) - 1);

  const emi = Math.trunc(Number(emiRaw.toFixed(2)));
  const totalPayment = emi * safeDuration;
  const interestAmount = Math.max(0, totalPayment - loanAmount);

  // --- Form Submit handler (modal) ---
  const handleFormSubmit = async (values: any) => {
    const payload = {
      formDefinitionId: FORM_DEFINITION_IDS.EMI_CALCULATOR,
      submittedDataJson: JSON.stringify({
        name: values.fullName,
        email: values.email,
        address: values.address,
        vehicleName: vehicleName,
        variantId: selectedVariantSlug,
        emiAmount: emi,
        loanAmount: loanAmount,
        downPayment: downPaymentAmount,
        downPaymentPercent: displayedDownPaymentPercent,
        interestRate: interestRate,
        duration: duration,
      }),
      phoneNumber: values.phone,
      description: `EMI: ₹${Math.round(emi).toLocaleString(
        "en-IN",
      )}, Loan: ₹${Math.round(loanAmount).toLocaleString("en-IN")}`,
    };

    try {
      const response = await submitUserForm(payload);
      if (response?.data?.succeeded) {
        showToast.success(
          response?.data?.message?.[0] ||
            "Form submitted successfully! Our team will contact you soon.",
        );
        return true;
      } else {
        showToast.error("Failed to submit form. Please try again.");
        return false;
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      showToast.error("Something went wrong. Please try again.");
      return false;
    }
  };

  const isAnyPriceLoading =
    isVariantListWebLoading || isPriceLoading || isVariantListWebFetching;

  return (
    <div className="bg-white sm:shadow-sm rounded-xl w-full p-1 max-sm:py-2 sm:p-2 border border-gray-200">
      {/* Header - Compact */}
      <div className="flex items-center gap-1.5 mb-3">
        <div className="w-0.5 h-6 bg-gradient-to-b from-primary to-secondary rounded-full"></div>
        <h3 className="text-lg sm:text-xl font-bold text-gray-800">
          EMI Calculator
        </h3>
      </div>

      {/* Vehicle Info Card */}
      <VehicleInfoCard
        vehicleName={vehicleName}
        rawVehiclePrice={rawVehiclePrice}
        isAnyPriceLoading={isAnyPriceLoading}
        priceError={priceError}
        variantSlug={variantSlug}
        variants={variants}
        selectedVariantSlug={selectedVariantSlug}
        onVariantChange={setSelectedVariantSlug}
      />

      {/* EMI Display Card */}
      <EmiSummaryCard
        emi={emi}
        displayedDownPaymentPercent={displayedDownPaymentPercent}
        interestRate={interestRate}
        duration={duration}
        loanAmount={loanAmount}
        interestAmount={interestAmount}
      />

      {/* Controls & Modal */}
      <CollapsibleControls
        isOpen={isDetailsOpen}
        rawVehiclePrice={rawVehiclePrice}
        downPaymentPercent={downPaymentPercent}
        displayedDownPaymentPercent={displayedDownPaymentPercent}
        downPaymentAmount={downPaymentAmount}
        onDownPaymentSliderChange={onDownPaymentSliderChange}
        interestRate={interestRate}
        onInterestRateChange={setInterestRate}
        duration={duration}
        onDurationChange={setDuration}
        showAllDurations={showAllDurations}
        onShowAllDurationsChange={setShowAllDurations}
        onGetOffer={onGetOffer}
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        handleFormSubmit={handleFormSubmit}
      />

      {/* Expand / Collapse Button */}
      <ExpandCollapseButton
        isOpen={isDetailsOpen}
        onToggle={() => setIsDetailsOpen((s) => !s)}
      />
    </div>
  );
};

export default EMICalculator;
