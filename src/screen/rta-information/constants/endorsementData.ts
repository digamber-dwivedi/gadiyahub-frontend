import { InfoCard, StepItem } from "../type";

export const reasonsData: StepItem[] = [
  {
    title: "Process to Apply",
    description: "Visit the nearest RTO office with the required documents.",
  },
  {
    title: "Submit Application",
    description:
      "Submit the application form along with Form 33 (for bank endorsement).",
  },
  {
    title: "Verification",
    description:
      "The RTO will verify the documents and add the endorsement entry to your RC.",
  },
  {
    title: "Updated RC Issued",
    description: "An updated RC (smart card / digital) will be issued.",
  },
  {
    title: "Fee Structure",
    description:
      "Endorsement entry fee varies from state to state (generally ₹300 – ₹600). Smart card / RC printing charges may be charged separately.",
  },
];

export const tipsArray: string[] = [
  "Check the correct bank/financier’s name on the RC. If there is an error, it may cause issues while canceling Hypothecation in the future.",
  "Pay your loan EMI on time to avoid a negative impact on your CIBIL score and to make future loan approvals easier.",
  "While submitting documents, always use the original Bank Letter & Form 34.",
  "If you have installed a CNG/LPG kit in your vehicle, ensure that its endorsement is updated in the RTO.",
];

export const validityData: InfoCard = {
  title: "Documents Required For Vehicle Related:",
  items: [
    { icon: "", text: "Original RC (Registration Certificate)" },
    { icon: "", text: "Valid Insurance copy" },
    { icon: "", text: "Pollution Under Control (PUC) certificate" },
    { icon: "", text: "Form 33 – Duly filled and signed" },
    { icon: "", text: "Aadhaar Card / Passport / ID proof" },
    { icon: "", text: "Voter ID, Driving License (DL), Electricity Bill" },
    { icon: "", text: "Passport-size photographs" },
    {
      icon: "👉",
      text: "You must provide valid proof for whichever detail needs correction. Only then will the RTO approve the correction/endorsement.",
    },
  ],
};

export const feeData: InfoCard = {
  title: "Documents Required For Personal Details:",
  items: [
    { icon: "", text: "Aadhaar Card / Passport / ID proof" },
    { icon: "", text: "Voter ID, Driving License (DL), Electricity Bill" },
    { icon: "", text: "Passport-size photographs" },
    {
      icon: "",
      text: "Manufacturer Certificate / Copy of Form 21-22 – If correction is required for engine number, chassis number, manufacturing year, model name, CC, etc., then a verification/certificate from the authorized manufacturer or dealer is required.",
    },
  ],
};
