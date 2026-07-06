"use client";

import React from "react";
import type { ReviewFormState } from "./types/reviewTypes";

import { SuccessScreen } from "./SucessScreen";
import { ReviewStepTwo } from "./ReviewStepTwo";
import { ReviewStepOne } from "./ReviewStepOne";

const INITIAL_STATE: ReviewFormState = {
  currentStep: 1,
  step1: {
    overallRating: 0,
    experience: null,
    ownershipDuration: null,
  },
  step2: {
    technicalRatings: {},
    structuredFeedback: [],
    writtenNarrative: "",
  },
};

const TOTAL_STEPS = 6;

const StepperLine: React.FC<{ filledSteps: number }> = ({ filledSteps }) => {
  const percent = (filledSteps / TOTAL_STEPS) * 100;
  return (
    <div className="w-full bg-[#E2E7FF] rounded-tr-full rounded-tl-full  h-[6px">
      <div
        className="bg-primary h-[6px]  rounded-tl-full rounded-r-full transition-all duration-500"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
};

export const ReviewForm: React.FC = () => {
  const [state, setState] = React.useState<ReviewFormState>(INITIAL_STATE);
  const [submitted, setSubmitted] = React.useState(false);

  // step1 mein kitne fill hue
  const step1Filled =
    (state.step1.overallRating > 0 ? 1 : 0) +
    (state.step1.experience !== null ? 1 : 0) +
    (state.step1.ownershipDuration !== null ? 1 : 0);

  // step2 mein kitne fill hue
  const TECHNICAL_COUNT = 3; // TECHNICAL_RATING_CATEGORIES ki length
  const allTechRated =
    Object.values(state.step2.technicalRatings).filter((v) => v > 0).length >=
    TECHNICAL_COUNT;
  const hasFeedback = state.step2.structuredFeedback.length > 0;
  const hasNarrative = state.step2.writtenNarrative.trim().length > 0;

  const step2Filled =
    (allTechRated ? 1 : 0) + (hasFeedback ? 1 : 0) + (hasNarrative ? 1 : 0);

  const filledSteps = state.currentStep === 1 ? step1Filled : 3 + step2Filled;

  if (submitted) {
    return (
      <SuccessScreen
        onReset={() => {
          setState(INITIAL_STATE);
          setSubmitted(false);
        }}
      />
    );
  }

  if (state.currentStep === 1) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 w-full max-w-[768px]">
          <div>
            <StepperLine filledSteps={filledSteps} />
          </div>
          <ReviewStepOne
            data={state.step1}
            onChange={(step1) => setState((s) => ({ ...s, step1 }))}
            onContinue={() => setState((s) => ({ ...s, currentStep: 2 }))}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 w-full max-w-[768px]">
        <div className="rounded-tr-full">
          <StepperLine filledSteps={filledSteps} />
        </div>
        <ReviewStepTwo
          data={state.step2}
          onChange={(step2) => setState((s) => ({ ...s, step2 }))}
          onBack={() => setState((s) => ({ ...s, currentStep: 1 }))}
          onSubmit={() => setSubmitted(true)}
        />
      </div>
    </div>
  );
};
