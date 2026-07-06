// ─── Step 1 Types ───────────────────────────────────────────────────────────

export type ExperienceOption = {
  id: string;
  label: string;
};

export type OwnershipOption = {
  id: string;
  label: string;
};

export interface Step1Data {
  overallRating: number; // 1-5
  experience: string | null;
  ownershipDuration: string | null;
}

// ─── Step 2 Types ───────────────────────────────────────────────────────────

export type TechnicalRatingCategory = {
  id: string;
  label: string;
  subLabel: string;
};

export type StructuredFeedbackOption = {
  id: string;
  label: string;
  column: "left" | "right";
};

export interface Step2Data {
  technicalRatings: Record<string, number>;
  structuredFeedback: string[];
  writtenNarrative: string;
}

// ─── Combined Form State ─────────────────────────────────────────────────────

export interface ReviewFormState {
  currentStep: 1 | 2;
  step1: Step1Data;
  step2: Step2Data;
}