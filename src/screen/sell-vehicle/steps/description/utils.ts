export type SuggestionKey =
  | "Very good condition"
  | "All original"
  | "New tyres"
  | "Like a new vehicle"
  | "No scratches"
  | "Single owner"
  | "Well maintained";

// 👉 all data
export const getAllSuggestionData = (): Record<SuggestionKey, string[]> => ({
  "Very good condition": [
    "Car overall excellent condition mein hai, koi major issue nahi hai.",
    "Vehicle achhi tarah maintain ki gayi hai aur smooth chalti hai.",
    "Engine, body aur interior sab sahi haal me hain.",
  ],
  "All original": [
    "This car is completely original from bumper to bumper.",
    "All parts are factory-fitted and never changed.",
    "Every component is genuine and company-installed.",
  ],
  "New tyres": [
    "Car mein naye tyres lage hain, condition fresh hai.",
    "Tyres recently replace hue hain, grip strong hai.",
    "New tyres se driving smooth aur safe hai.",
  ],
  "Like a new vehicle": [
    "Car bilkul new jaisi condition mein hai.",
    "Vehicle showroom jaisi feel deti hai.",
    "Interior aur exterior dono fresh hain.",
  ],
  "No scratches": [
    "Car body par koi scratch nahi hai.",
    "Exterior bilkul clean aur scratch-free hai.",
    "Paint surface smooth aur damage-free hai.",
  ],
  "Single owner": [
    "Car single owner dwara use ki gayi hai.",
    "Only one registered owner till date.",
    "First owner vehicle with clean history.",
  ],
  "Well maintained": [
    "Car regularly serviced aur well maintained hai.",
    "Timely maintenance ke saath achhi condition mein hai.",
    "Smooth running due to proper care.",
  ],
});

// 👉 random line
export const getRandomSuggestionLine = (suggestion: SuggestionKey) => {
  const list = getAllSuggestionData()[suggestion];
  return list[Math.floor(Math.random() * list.length)];
};

// 👉 remove lines
export const removeSuggestionLines = (
  text: string,
  suggestion: SuggestionKey,
) => {
  const lines = getAllSuggestionData()[suggestion];
  let updated = text;

  lines.forEach((line) => {
    updated = updated.replace(line, "");
  });

  return updated
    .replace(/\.\s*\./g, ".")
    .replace(/\s+/g, " ")
    .trim();
};
