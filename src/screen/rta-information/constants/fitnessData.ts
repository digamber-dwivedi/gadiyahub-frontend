export const documentsList: string[] = [
  "Registration Certificate (RC)",
  "Valid Insurance Copy",
  "Pollution Under Control (PUC) Certificate",
  "Road Tax Receipt / Vehicle Permit (for commercial vehicles)",
  "Aadhaar / ID Proof of Owner",
  "Chassis Number imprint",
  "Fitness Application Form (Form 20/22/38 as per RTO rules)",
];

export const validityData = {
  title: "Validity of Fitness Certificate",
  items: [
    { icon: "🆕", text: "New Vehicle: 2 years valid" },
    {
      icon: "🔄",
      text: "Renewal (Commercial Vehicles): Every 1 year mandatory",
    },
    { icon: "🚗", text: "Private Vehicles:" },
    { icon: "", text: "Petrol → 10 years valid, then every 5 years" },
    { icon: "", text: "Diesel → 15 years valid, then every 5 years" },
  ],
};

export const feeData = {
  title: "Fee Structure (Approx.)",
  items: [
    { icon: "💸", text: "Light Motor Vehicle (Car/Taxi): ₹600 – ₹1000" },
    { icon: "🚛", text: "Heavy Vehicles (Bus/Truck): ₹1000 – ₹1500" },
    { icon: "🧾", text: "Re-test Fee: ₹200 – ₹500 (if vehicle fails test)" },
    {
      icon: "⚠️",
      text: "Late Renewal Penalty: ₹50 – ₹100 per day (state-wise vary)",
    },
  ],
};

export const reasons = [
  {
    title: "Legal Requirement",
    description: "Driving without a fitness certificate is illegal.",
  },
  {
    title: "Safety Check",
    description:
      "Brakes, tyres, horn, lights, and suspension are all checked for safety.",
  },
  {
    title: "Pollution Control",
    description: "The vehicle’s emission is tested to protect the environment.",
  },
  {
    title: "Insurance Validity",
    description:
      "Insurance claims are only valid if the fitness certificate is up to date.",
  },
  {
    title: "Avoid Penalties",
    description:
      "Expired fitness certificates can lead to fines, challans, or vehicle seizure.",
  },
];
