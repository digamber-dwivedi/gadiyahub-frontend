"use client";

import React from "react";
import type { Step2Data } from "./types/reviewTypes";
import {
  STEP_CONFIG,
  STRUCTURED_FEEDBACK_LEFT,
  STRUCTURED_FEEDBACK_RIGHT,
  TECHNICAL_RATING_CATEGORIES,
  WRITTEN_NARRATIVE_PLACEHOLDER,
} from "./reviewData.tsx/reviewData";
import { StarRating } from "./StarRating";

interface Step2Props {
  data: Step2Data;
  onChange: (data: Step2Data) => void;
  onBack: () => void;
  onSubmit: () => void;
}

export const ReviewStepTwo: React.FC<Step2Props> = ({
  data,
  onChange,
  onBack,
  onSubmit,
}) => {
  const config = STEP_CONFIG[2];

  const toggleFeedback = (id: string) => {
    const updated = data.structuredFeedback.includes(id)
      ? data.structuredFeedback.filter((f) => f !== id)
      : [...data.structuredFeedback, id];
    onChange({ ...data, structuredFeedback: updated });
  };

  const setTechRating = (categoryId: string, rating: number) => {
    onChange({
      ...data,
      technicalRatings: { ...data.technicalRatings, [categoryId]: rating },
    });
  };

  // ✅ STEP CONDITIONS
  const allRated = TECHNICAL_RATING_CATEGORIES.every(
    (cat) => (data.technicalRatings[cat.id] || 0) > 0,
  );

  const hasFeedback = data.structuredFeedback.length > 0;

  const hasNarrative = data.writtenNarrative.trim().length > 0;

  const canSubmit = allRated && hasFeedback && hasNarrative;

  return (
    <>
      {/* Header */}
      <div className="px-6 pt-6 pb-4 border-b border-gray-100">
        <h2 className="text-xl md:text-2xl font-semibold">{config.title}</h2>
      </div>

      <div className=" px-3 sm:px-6 py-5 space-y-6">
        {/* Section 4: Technical Ratings */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary text-white text-xs font-bold">
              4
            </span>
            <span className="text-base sm:text-lg xl:text-xl font-semibold text-gray-800">
              Technical Ratings
            </span>
          </div>
          <div className="space-y-3">
            {TECHNICAL_RATING_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="flex items-start justify-between gap-4"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm sm:text-base font-medium text-gray-800">
                    {cat.label}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
                    {cat.subLabel}
                  </p>
                </div>
                <div className="shrink-0">
                  <StarRating
                    value={data.technicalRatings[cat.id] || 0}
                    onChange={(r) => setTechRating(cat.id, r)}
                    size="md"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-100" />

        {/* Section 5: Structured Feedback */}
        <div
          className={`space-y-4 ${
            !allRated ? "opacity-50 pointer-events-none" : ""
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary text-white text-xs font-bold">
              5
            </span>
            <span className="text-base sm:text-lg xl:text-xl font-semibold text-gray-800">
              Structured Feedback
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-4 sm:gap-y-2">
            <div className="space-y-2">
              <h3 className="text-xs sm:text-sm font-medium text-primary uppercase tracking-[1.4px] ">
                What did you like?
              </h3>
              {STRUCTURED_FEEDBACK_LEFT.map((opt) => (
                <label
                  key={opt.id}
                  className="flex items-center gap-2 cursor-pointer group "
                >
                  <input
                    type="checkbox"
                    checked={data.structuredFeedback.includes(opt.id)}
                    onChange={() => toggleFeedback(opt.id)}
                    className="w-4 h-4 sm:w-5 sm:h-5 rounded accent-primary sm:text-sm font-medium cursor-pointer"
                  />
                  <span className="text-xs text-gray-700 group-hover:text-primary sm:text-sm font-medium transition-colors">
                    {opt.label}
                  </span>
                </label>
              ))}
            </div>
            <div className="space-y-2">
              <h3 className="text-xs sm:text-sm font-medium text-[#BA1A1A] uppercase tracking-[1.4px] ">
                What issues did you face?
              </h3>
              {STRUCTURED_FEEDBACK_RIGHT.map((opt) => (
                <label
                  key={opt.id}
                  className="flex items-center gap-2 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={data.structuredFeedback.includes(opt.id)}
                    onChange={() => toggleFeedback(opt.id)}
                    className="w-4 h-4 sm:w-5 sm:h-5 rounded accent-primary sm:text-sm font-medium cursor-pointer"
                  />
                  <span className="text-xs text-gray-700 group-hover:text-primary sm:text-sm font-medium transition-colors">
                    {opt.label}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100" />

        {/* Section 6: Written Narrative */}
        <div
          className={`space-y-3 ${
            !hasFeedback ? "opacity-50 pointer-events-none" : ""
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary text-white text-xs font-bold">
              6
            </span>
            <span className="text-base sm:text-lg xl:text-xl font-semibold text-gray-800">
              Written Narrative
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-500">
            Share some words about your journey experience
          </p>
          <textarea
            value={data.writtenNarrative}
            onChange={(e) =>
              onChange({ ...data, writtenNarrative: e.target.value })
            }
            placeholder={WRITTEN_NARRATIVE_PLACEHOLDER}
            rows={4}
            className="w-full px-4 py-3 text-sm text-gray-700 placeholder:text-gray-400 bg-blue-50 border border-blue-100 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-150"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 pb-6 pt-2 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="text-base text-primary hover:text-primary/80 transition-colors font-medium cursor-pointer"
        >
          {config.backLabel}
        </button>
        <button
          type="button"
          onClick={onSubmit}
          disabled={!canSubmit}
          className={`px-6 py-2.5  rounded-lg text-sm sm:text-base font-medium transition-all duration-300 ${
            canSubmit
              ? "bg-primary text-white hover:text-primary hover:bg-transparent shadow-sm hover:shadow-md cursor-pointer border border-primary "
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          {config.submitLabel}
        </button>
      </div>
    </>
  );
};
