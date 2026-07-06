import React from "react";

type Props = {
  currentStep: number;
  onStepClick: (stepIndex: number) => void;
  formData: any;
};

const steps = [
  { label: "RC Number", valueKey: "rc" },
  { label: "Vehicle Info" }, // Modal step (skip check)
  { label: "KM Driven", valueKey: "kilometers" },
  { label: "Yard details"},
  { label: "Price", valueKey: "price" },
  { label: "Media Upload", valueKey: "media" }, 
  { label: "Description", valueKey: "description" },
  { label: "Confirmation" },
];

// ✅ helper to check if step index is allowed
const isStepAllowed = (index: number, formData: any) => {
  const requiredKeys = [
    "rc",
    "kilometers",
    "Yard details",
    "price",
    "media",
    "description",
  ];
  for (let i = 0; i < index; i++) {
    const key = steps[i].valueKey;
    if (!key) continue;
    if (
      !formData[key] ||
      (key === "media" && formData.media?.images?.length === 0)
    ) {
      return false;
    }
  }
  return true;
};

const Steps: React.FC<Props> = ({ currentStep, onStepClick, formData }) => {
  return (
    <div className="overflow-x-auto mb-2 sm:px-2 py-1 sm:py-3">
      <div className="tabs tabs-boxed sm:bg-white overflow-auto no-scrollbar gap-1 flex-nowrap w-full justify-between mx-auto rounded-full sm:shadow-md sm:border border-gray-300 p-1">
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          const isClickable = isStepAllowed(index, formData);

          // dynamic label replacement
          let displayLabel = step.label;
          if (step.valueKey && formData?.[step.valueKey]) {
            if (step.valueKey === "location") {
              const loc = formData.location;
              displayLabel = `${loc?.city || ""}`;
            } else if (step.valueKey === "media") {
              displayLabel = `${formData.media?.images?.length || 0} Images`;
            } else {
              displayLabel = formData[step.valueKey];
            }
          }

          return (
            <button
              key={index}
              onClick={() => isClickable && onStepClick(index)}
              disabled={!isClickable}
              className={`tab text-nowrap px-2 sm:px-4 sm:py-2 py-1 transition-all sm:text-sm text-xs min-w-[120px] rounded-full hover:text-white duration-300
                ${isActive ? "tab-active bg-primary text-white font-semibold" : ""}
                ${isCompleted && !isActive ? "!bg-primary !text-white" : ""}
                ${!isClickable ? "!text-gray-500 cursor-not-allowed" : ""}
              `}
            >
              <div className="leading-tight">{displayLabel}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Steps;
