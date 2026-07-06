import type {
  ExperienceOption,
  OwnershipOption,
  StructuredFeedbackOption,
  TechnicalRatingCategory,
} from "../types/reviewTypes";

export const EXPERIENCE_OPTIONS: ExperienceOption[] = [
  { id: "use_this_website", label: "I use this website" },
  { id: "experienced", label: "Experienced" },
  { id: "would_not_recommend", label: "Would Not Recommend" },
];

export const OWNERSHIP_OPTIONS: OwnershipOption[] = [
  { id: "less_than_1_year", label: "Less than 1 year" },
  { id: "1_to_2_years", label: "1 to 2 years" },
  { id: "3_to_5_years", label: "3 to 5 years" },
  { id: "more_than_5_years", label: "More than 5 years" },
  { id: "6_months_to_1_year", label: "6 months to 1 year" },
  { id: "other_time_period", label: "Other time period" },
];

export const OVERALL_RATING_LABEL = "Overall Rating";
export const OVERALL_RATING_SUBLABEL =
  "An exceptional daily driver with minor compromises.";

export const TECHNICAL_RATING_CATEGORIES: TechnicalRatingCategory[] = [
  {
    id: "atmosphere_feel",
    label: "Atmosphere & Feel Complete",
    subLabel: "Evaluate their performance",
  },
  {
    id: "stay_comfort",
    label: "Stay Comfort & Amenities",
    subLabel: "How comfortable was your stay",
  },
  {
    id: "recommendation",
    label: "Recommendation Performance",
    subLabel: "Could you recommend",
  },
];

export const STRUCTURED_FEEDBACK_LEFT: StructuredFeedbackOption[] = [
  { id: "excellent_vibes", label: "Excellent vibes", column: "left" },
  { id: "value_for_money", label: "Value for money", column: "left" },
  { id: "would_return_again", label: "Would return again", column: "left" },
  { id: "satisfied_stay", label: "Satisfied stay", column: "left" },
];

export const STRUCTURED_FEEDBACK_RIGHT: StructuredFeedbackOption[] = [
  {
    id: "great_al_performance",
    label: "Great Al performance",
    column: "right",
  },
  { id: "excellent_quality", label: "Excellent quality", column: "right" },
  { id: "noisy_at_night", label: "Noisy at night (issues)", column: "right" },
  { id: "few_complaints", label: "Few complaints", column: "right" },
];

export const ALL_STRUCTURED_FEEDBACK: StructuredFeedbackOption[] = [
  ...STRUCTURED_FEEDBACK_LEFT,
  ...STRUCTURED_FEEDBACK_RIGHT,
];

export const WRITTEN_NARRATIVE_PLACEHOLDER =
  "Share the specific details of your journey. What surprised you the most about the venue's performance?";

export const STEP_CONFIG = {
  1: {
    title: "Share Your Perspective",
    subtitle: "Your opinion helps the community make informed decisions.",
    continueLabel: "Continue",
  },
  2: {
    title: "Finalizing Your Review",
    subtitle: "Your input helps the community make informed decisions.",
    submitLabel: "Submit Review",
    backLabel: "← Back",
  },
};
