"use client";

import React, { useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setStep } from "@/redux/slices/sellVehicleSlice";
import { TbArrowBackUp } from "react-icons/tb";

const steps = [
  { label: "Category", key: "category" },
  { label: "RC Number", key: "rcNumber" },
  { label: "Vehicle Info", key: "brand" },
  { label: "KM Driven", key: "kmDriven" },
  { label: "Location", key: "homeStateId" },
  { label: "Price", key: "currentPrice" },
  { label: "Images & Video", key: "images" },
  { label: "Description", key: "description" },
  { label: "Success", key: "success" },
];

export default function Steps() {
  const dispatch = useDispatch();
  const { step, rcRaw, formFields, rcStatus, isSubmitSuccess } = useSelector(
    (state: any) => state.sellVehicle,
  );

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const el = tabRefs.current[step - 1];
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [step]);

  // ---------- Preview Text ----------
  const getStepPreview = (key: string) => {
    switch (key) {
      case "category":
        return formFields?.category?.name || "";

      case "rcNumber":
        return rcRaw?.rc_number || "";

      case "brand":
        return (
          formFields?.model?.name ||
          formFields?.brand?.name ||
          rcRaw?.maker_model ||
          ""
        );

      case "kmDriven":
        return formFields?.kmDriven ? `${formFields.kmDriven} km` : "";

      case "homeStateId":
        return formFields?.city?.name || "";

      case "currentPrice":
        return formFields?.currentPrice ? `₹${formFields.currentPrice}` : "";

      case "images":
        return formFields?.images?.length
          ? `${formFields.images.length} images`
          : "";

      case "description":
        return formFields?.description ? "Description" : "";

      default:
        return "";
    }
  };

  // ---------- Validation ----------
  const isStepAllowed = (index: number) => {
    for (let i = 0; i < index; i++) {
      const stepItem = steps[i];
      const key = stepItem.key as keyof typeof formFields | undefined;

      if (key === "category") {
        if (!formFields?.category?.id) return false;
      }

      if (key === "rcNumber") {
        if (!rcRaw?.rc_number) return false;
      }

      if (key === "brand") {
        if (rcStatus === "success") {
          if (
            !rcRaw?.maker_model ||
            !rcRaw?.fuel_type ||
            !rcRaw?.owner_number ||
            !rcRaw?.manufacturing_date_formatted
          )
            return false;
        } else {
          if (
            !formFields.brand ||
            !formFields.model ||
            !formFields.year ||
            !formFields.fuel ||
            !formFields.owner
          )
            return false;
        }
      }

      if (key === "kmDriven") {
        if (!formFields.kmDriven) return false;
      }

      if (key === "homeStateId") {
        if (
          !formFields.homeStateId ||
          !formFields.districtId ||
          !formFields.city?.id
        )
          return false;
      }

      if (key === "currentPrice") {
        if (!formFields.currentPrice) return false;
      }

      if (key === "images") {
        if (!formFields.images || formFields.images.length === 0) return false;
      }

      if (key === "description") {
        if (!formFields.description) return false;
      }
    }

    return true;
  };

  const handleStepClick = (index: number) => {
    if (isSubmitSuccess) return;

    if (steps[index].key === "success") return;

    if (!isStepAllowed(index)) return;

    dispatch(setStep(index + 1));
  };

  const handleBack = () => {
    if (isSubmitSuccess) return;
    if (step > 1) dispatch(setStep(step - 1));
  };

  return (
    <div className="max-w-7xl w-full sm:bg-gray-50 sm:border-2 sm:border-[#E1E8ED] sm:rounded-xl sm:py-2 sm:px-3  flex mx-auto items-center gap-4 sm:mt-6 mt-4">
      {/* Back Button */}
      <button
        onClick={handleBack}
        disabled={step === 1 || isSubmitSuccess}
        className={`rounded-md flex font-semibold justify-center items-center whitespace-nowrap
        transition-all duration-200 text-[12px] px-4 py-2 gap-1 max-sm:hidden
        ${
          step === 1 || isSubmitSuccess
            ? "cursor-not-allowed opacity-50"
            : "cursor-pointer hover:bg-primary hover:text-white bg-white border border-gray-200 text-primary"
        }`}
      >
        <TbArrowBackUp size={14} />
        Back
      </button>

      {/* Steps */}
      <div className="flex sm:gap-4 gap-3 overflow-x-auto no-scrollbar flex-1 sm:pl-3 sm:border-s sm:border-gray-300">
        {steps.map((item, index) => {
          const isActive = isSubmitSuccess
            ? index === steps.length - 1
            : index + 1 === step;

          // ❌ success kabhi auto complete nahi hoga
          const isCompleted =
            item.key === "success" ? false : isStepAllowed(index + 1);

          const isClickable = isSubmitSuccess
            ? index === steps.length - 1
            : item.key === "success"
              ? false
              : isStepAllowed(index);

          const preview = getStepPreview(item.key);

          return (
            <button
              key={index}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              disabled={!isClickable}
              onClick={() => handleStepClick(index)}
              className={`
                px-[22px] py-[8px] rounded-md font-semibold whitespace-nowrap text-[12px]
                duration-200 
                
                ${isActive && "bg-[#20569C] text-white shadow"}
                ${!isActive && isCompleted && "bg-[#20569C] text-white shadow"}
                ${!isActive && !isCompleted && "bg-white text-primary border border-[#E1E8ED]"}
                ${!isClickable && "cursor-not-allowed opacity-50"}
              `}
            >
              {preview || item.label}
            </button>
          );
        })}
      </div>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
