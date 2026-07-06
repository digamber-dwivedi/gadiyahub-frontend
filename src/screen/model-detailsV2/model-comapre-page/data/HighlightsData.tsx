import {
  ModellagacyIcon,
  PriceIcon,
  TopluxuryIcon,
} from "../common/ComapreIcon";
import type {
  CompareHighlightsProps,
  KeyDifferenceItem,
  Tab,
  VehicleColorData,
  VehicleComparison,
  VehicleProsCons,
} from "../types/highlights";

// tabs data
export const tabsData: Tab[] = [
  { label: "Highlights", value: "#higlights" },
  { label: "Specs & features", value: "#specsfeatures" },
  { label: "OverView ", value: "#overview" },
  { label: "Pros & Cons ", value: "#proscons" },
  { label: "Faqs ", value: "#faqs" },
];

// CompareHighlightsProps data
export const highlightsData: CompareHighlightsProps = {
  title: "Highlights",
  vehicles: [
    {
      vehicleName: "Innova Crysta GX 7 Str",
      highlights: [
        { label: "Transmission", value: "Manual", bgColor: "#E8EEF5" },
        { label: "Engine", value: "2393 cc", bgColor: "#E0E2E9" },
        { label: "Power", value: "118.35 BHP", bgColor: "#E8EEF5" },
        { label: "Fuel Type", value: "Diesel", bgColor: "#E0E2E9" },
        { label: "Airbags", value: "6 Airbags", bgColor: "#E8EEF5" },
        { label: "Mileage", value: "16 km/l", bgColor: "#E0E2E9" },
        { label: "Seating Capacity", value: "7", bgColor: "#E8EEF5" },
      ],
    },
    {
      vehicleName: "Innova Hycross ZX",
      highlights: [
        { label: "Transmission", value: "Automatic", bgColor: "#E8EEF5" },
        { label: "Engine", value: "1987 cc", bgColor: "#E0E2E9" },
        { label: "Power", value: "118.35 BHP", bgColor: "#E8EEF5" },
        { label: "Fuel Type", value: "Hybrid", bgColor: "#E0E2E9" },
        { label: "Airbags", value: "5 Airbags", bgColor: "#E8EEF5" },
        { label: "Mileage", value: "21 km/l", bgColor: "#E0E2E9" },
        { label: "Seating Capacity", value: "7", bgColor: "#E8EEF5" },
      ],
    },
    {
      vehicleName: "Toyota Fortuner",
      highlights: [
        { label: "Transmission", value: "Automatic", bgColor: "#E8EEF5" },
        { label: "Engine", value: "2755 cc", bgColor: "#E0E2E9" },
        { label: "Power", value: "118.35 BHP", bgColor: "#E8EEF5" },
        { label: "Fuel Type", value: "Diesel", bgColor: "#E0E2E9" },
        { label: "Airbags", value: "5 Airbags", bgColor: "#E8EEF5" },
        { label: "Mileage", value: "14 km/l", bgColor: "#E0E2E9" },
        { label: "Seating Capacity", value: "7", bgColor: "#E8EEF5" },
      ],
    },
    {
      vehicleName: "Mahindra XUV700",
      highlights: [
        { label: "Transmission", value: "Manual", bgColor: "#E8EEF5" },
        { label: "Engine", value: "1999 cc", bgColor: "#E0E2E9" },
        { label: "Power", value: "118.35 BHP", bgColor: "#E8EEF5" },
        { label: "Fuel Type", value: "Petrol", bgColor: "#E0E2E9" },
        { label: "Airbags", value: "5 Airbags", bgColor: "#E8EEF5" },
        { label: "Mileage", value: "17 km/l", bgColor: "#E0E2E9" },
        { label: "Seating Capacity", value: "7", bgColor: "#E8EEF5" },
      ],
    },
  ],
};

// Key differences data
export const keyDifferencesData: KeyDifferenceItem[] = [
  {
    id: 1,
    title: "Price Entry Point",
    description: (
      <>
        The XUV 3XO offers a significantly lower barrier to entry at{" "}
        <b>₹7.28 Lakh</b>, making it more accessible for budget-conscious buyers
        compared to the Nexon's ₹8.00 Lakh start.
      </>
    ),
    icon: <PriceIcon />,
    borderColor: "#B52619",
  },
  {
    id: 2,
    title: "Model Legacy",
    description: (
      <>
        Nexon 2017-2023 represents a <b>proven platform</b>, with high resale
        value and widespread service network across India's legacy landscape.
      </>
    ),
    icon: <ModellagacyIcon />,
    borderColor: "#13677B",
  },
  {
    id: 3,
    title: "Top-End Luxury",
    description: (
      <>
        The XUV 3XO offers premium features and a more modern cabin experience,
        making it feel more <b>luxurious and tech-forward</b> compared to the
        older Nexon generation.
      </>
    ),
    icon: <TopluxuryIcon />,
    borderColor: "#020000",
  },
];

// Key SpecificationItem data

export const vehicleComparisonData: VehicleComparison = {
  vehicleAName: "XUV 3XO",
  vehicleBName: "Tata Nexon",

  specs: [
    {
      label: "Variants",
      valueA: "25 Different Variants",
      valueB: "18 Different Variants",
    },
    {
      label: "Engine",
      valueA: "1197 cc",
      valueB: "1199 cc",
    },
    {
      label: "Mileage",
      valueA: "18 kmpl",
      valueB: "17 kmpl",
    },
    {
      label: "Fuel Type",
      valueA: "Petrol",
      valueB: "Petrol/Diesel",
    },
  ],
};

//  Color data
export const vehicleColorData: VehicleColorData = {
  vehicleAName: "BMW X5",
  vehicleBName: "Audi Q7",

  colorsA: [
    { name: "Black Sapphire", hex: "#0A0A0A" },
    { name: "Alpine White", hex: "#FFFFFF" },
  ],

  colorsB: [
    { name: "Navarra Blue", hex: "#1F3A93" },
    { name: "Daytona Grey", hex: "#4B4B4B" },
  ],

  includesA: [
    "Dune Beige with Black",
    "Everest White with Black",
    "Citrine Yellow with Black",
    "Stealth Black with Grey",
  ],

  includesB: [
    "Tango Red with Black",
    "Galaxy Grey Black",
    "Nebula Blue with Grey",
    "Deep Forest with Black",
  ],
};

// Proscons data
export const vehiclesData: VehicleProsCons[] = [
  {
    id: "duster",
    name: "Renault Duster",
    reviewScore: 4.2,
    pros: [
      "Compact design is well suited to urban environments",
      "Good ground clearance",
      "Comfortable ride quality",
    ],
    cons: [
      "Outdated interior design",
      "Average mileage",
      "Limited features compared to rivals",
    ],
  },
  {
    id: "creta",
    name: "Hyundai Creta",
    reviewScore: 4.5,
    pros: [
      "Feature-loaded cabin",
      "Refined engine options",
      "Premium interior quality",
    ],
    cons: [
      "Higher price segment",
      "Mileage could be better",
      "Waiting period is long",
    ],
  },
];
