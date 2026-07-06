import { StepItem } from "../type";

export const documentsList: string[] = [
  "Original RC (Registration Certificate)",
  "Valid Insurance Certificate",
  "Valid PUC Certificate",
  "Loan Agreement copy (from Bank/Financier)",
  "Form 34 (for Hypothecation Entry)",
  "Owner’s ID Proof & Address Proof",
  "Road Tax / Challan clearance (if any)",
];

export const reasonsData: StepItem[] = [
  {
    title: "Submit Form 34",
    description: "Submit Form 34 at the RTO for Hypothecation Entry.",
  },
  {
    title: "Attach Documents",
    description:
      "Attach the required documents along with the Bank Loan Agreement.",
  },
  {
    title: "Pay Applicable Fee",
    description: "Pay the prescribed fee for the Hypothecation Entry.",
  },
  {
    title: "RTO Verification",
    description:
      "After verification, the RTO will endorse the Hypothecation Entry on your RC.",
  },
  {
    title: "Fee Structure",
    description: "HP Entry Fee: ₹500 – ₹1500 (varies from state to state).",
  },
];

export const tipsArray: string[] = [
  "Check the correct Bank/Financier’s name on the RC – When you clear the loan, if the financier details are incorrect, it can create issues during HP cancellation. Always verify the bank/financier’s name on the RC.",
  "Keep the complete set of documents (Loan Agreement, ID proof, Insurance, PUC) always updated.",
  "If you want to sell the vehicle, first complete the HP Removal process.",
  "Pay installments on time – This ensures your CIBIL score does not get affected and will help you get loan approvals easily in the future.",
];
