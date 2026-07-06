import { StepItem } from "../type";

export const documentsList: string[] = [
  "Original RC (Registration Certificate)",
  "Form 35 (2 copies signed by the bank/financier)",
  "Covering Letter issued by the Financier (NOC on official letterhead)",
  "Financier confirmation to RTO via email for Form 35 verification",
  "Valid Insurance Certificate",
  "Valid Pollution Under Control (PUC) Certificate",
  "Aadhaar Card / Passport / ID Proof",
  "Voter ID / Driving License (DL) / Electricity Bill",
  "Passport size photographs",
];

export const reasonsData: StepItem[] = [
  {
    title: "Collect Documents",
    description:
      "After clearing the loan, collect Form 35 and Loan Closure NOC from the bank/financier.",
  },
  {
    title: "Submit to RTO",
    description:
      "Submit RC, Insurance, and PUC along with the required forms to the RTO.",
  },
  {
    title: "RTO Record Update",
    description:
      "The RTO will update its records and remove the bank’s name from the RC.",
  },
  {
    title: "New RC Issued",
    description: "You will receive a new RC without Hypothecation.",
  },
  {
    title: "Fee Structure",
    description:
      "HP Cancellation fee varies across states (up to ₹1500). Payment can be made online or offline.",
  },
];

export const tipsArray: string[] = [
  "Collect Clearance + Form 35 immediately – As soon as the vehicle loan is cleared, collect the clearance letter and Form 35 from the bank/financier.",
  "15–20 Day Process – After loan closure, the bank or finance company issues the NOC and Form 35 within 15–20 days (if any penalty/overdue amount is cleared).",
  "Clear Pending EMI / Cheque Bounce – If any EMI is pending or a cheque has bounced, clear it immediately. Otherwise, it will negatively impact your CIBIL score.",
  "RTO Submission within Validity – After receiving the NOC from the bank, submit it to the RTO immediately, since the NOC validity is 3–6 months (depending on the bank’s policy). After expiry, it won’t be valid.",
  "Duplicate NOC – If the NOC expires, you can apply for and obtain a duplicate NOC again from the bank.",
  "Pre-Closure Option – If you want, you can clear the loan before the end of the tenure and request an NOC from the bank.",
];
