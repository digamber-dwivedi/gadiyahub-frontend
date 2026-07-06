"use client";

import React from "react";
import type { Step1Data } from "./types/reviewTypes";
import {
  EXPERIENCE_OPTIONS,
  OVERALL_RATING_LABEL,
  OVERALL_RATING_SUBLABEL,
  OWNERSHIP_OPTIONS,
  STEP_CONFIG,
} from "./reviewData.tsx/reviewData";
import { StarRating } from "./StarRating";

interface Step1Props {
  data: Step1Data;
  onChange: (data: Step1Data) => void;
  onContinue: () => void;
}

export const ReviewStepOne: React.FC<Step1Props> = ({
  data,
  onChange,
  onContinue,
}) => {
  const config = STEP_CONFIG[1];

  //  Continue condition
  const canContinue =
    data.overallRating > 0 &&
    data.experience !== null &&
    data.ownershipDuration !== null;

  //  Reset data when Back clicked
  const handleBack = () => {
    onChange({
      overallRating: 0,
      experience: null,
      ownershipDuration: null,
    });
  };

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-gray-100">
        <h2 className="text-xl md:text-2xl font-semibold">{config.title}</h2>
      </div>

      <div className="px-3 sm:px-6 py-5 space-y-6 sm:space-y-8">
        {/* Section 1: Overall Rating */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary text-white text-xs font-bold">
              1
            </span>
            <span className="text-base sm:text-lg xl:text-xl font-semibold text-gray-800">
              {OVERALL_RATING_LABEL}
            </span>
          </div>

          <div className="flex flex-col items-center py-4 sm:py-6 xl:py-8 gap-2 bg-gray-50 rounded-lg">
            <StarRating
              value={data.overallRating}
              onChange={(rating) => {
                //  lock once selected (step-by-step)
                if (data.overallRating === 0) {
                  onChange({ ...data, overallRating: rating });
                }
              }}
              size="lg"
            />
            <p className="text-sm md:text-base font-medium text-black/80 text-center mt-1">
              <q>{OVERALL_RATING_SUBLABEL}</q>
            </p>
          </div>
        </div>

        {/* Section 2: Experience */}
        <div className="space-y-4 sm:space-y-5">
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary text-white text-xs font-bold">
              2
            </span>
            <span className="text-base sm:text-lg xl:text-xl font-semibold text-gray-800">
              Your experience
            </span>
          </div>

          <div className="space-y-2 sm:space-y-3 lg:space-y-4">
            {EXPERIENCE_OPTIONS.map((opt) => (
              <label
                key={opt.id}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg border cursor-pointer transition-all duration-150 ${
                  data.experience === opt.id
                    ? "border-primary bg-blue-50"
                    : "border-[#F2F3FF] bg-[#F2F3FF] hover:border-gray-200"
                }`}
              >
                <input
                  type="radio"
                  name="experience"
                  value={opt.id}
                  checked={data.experience === opt.id}
                  onChange={() => {
                    // ✅ allow only if not already selected AND step 1 completed
                    if (data.overallRating > 0 && data.experience === null) {
                      onChange({ ...data, experience: opt.id });
                    }
                  }}
                  className="w-4 h-4 accent-primary"
                />
                <span className="text-sm md:text-base font-medium text-gray-700">
                  {opt.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Section 3: Ownership */}
        <div className="space-y-4 sm:space-y-5">
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary text-white text-xs font-bold">
              3
            </span>
            <span className="text-base sm:text-lg xl:text-xl font-semibold text-gray-800">
              How long have you owned it?
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            {OWNERSHIP_OPTIONS.map((opt) => (
              <label
                key={opt.id}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg border cursor-pointer transition-all duration-150 ${
                  data.ownershipDuration === opt.id
                    ? "border-primary bg-blue-50"
                    : "border-[#F2F3FF] bg-[#F2F3FF] hover:border-gray-200"
                }`}
              >
                <input
                  type="radio"
                  name="ownershipDuration"
                  value={opt.id}
                  checked={data.ownershipDuration === opt.id}
                  onChange={() => {
                    //  allow only if previous step done & not already selected
                    if (
                      data.experience !== null &&
                      data.ownershipDuration === null
                    ) {
                      onChange({
                        ...data,
                        ownershipDuration: opt.id,
                      });
                    }
                  }}
                  className="w-4 h-4 accent-primary"
                />
                <span className="text-sm md:text-base font-medium text-gray-700">
                  {opt.label}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 pb-6 pt-2 space-y-4">
        <div className="flex items-center justify-between">
          {/* ✅ Back Button Working */}
          <button
            type="button"
            onClick={handleBack}
            className="text-base text-primary hover:text-primary/80 transition-colors font-medium"
          >
            Back
          </button>

          <button
            type="button"
            onClick={onContinue}
            disabled={!canContinue}
            className={`px-6 py-2.5 rounded-lg text-sm sm:text-base font-medium transition-all duration-300 ${
              canContinue
                ? "bg-primary text-white hover:text-primary hover:bg-transparent shadow-sm hover:shadow-md cursor-pointer border border-primary"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {config.continueLabel}
          </button>
        </div>
      </div>
    </>
  );
};
