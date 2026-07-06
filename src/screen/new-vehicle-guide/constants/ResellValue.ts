import {
  FaCalendarAlt,
  FaCheckCircle,
  FaFileAlt,
  FaPalette,
} from "react-icons/fa";

export const points = [
  { title: "Brand Value", desc: "The company's market reputation and demand." },
  {
    title: "Model Popularity",
    desc: "How much the model is preferred in the market.",
  },
  {
    title: "Maintenance & Condition",
    desc: "Service history and the condition of the car.",
  },
  {
    title: "Fuel Type & Segment",
    desc: "Petrol/Diesel/EV and trends for sedans or SUVs.",
  },
];

export const brands = [
  {
    brand: "Maruti Suzuki",
    models: [
      {
        id: 10,
        type: "new",
        name: "Swift",
        categoryName: "cars",
        slug: "hatch-back-maruti-suzuki-swift",
      },
      {
        id: 24,
        type: "new",
        name: "Baleno",
        categoryName: "cars",
        slug: "hatch-back-maruti-suzuki-baleno",
      },
      {
        id: 12,
        type: "new",
        name: "WagonR",
        categoryName: "cars",
        slug: "hatch-back-maruti-suzuki-wagon-r",
      },
      {
        id: 2,
        type: "new",
        name: "Brezza",
        categoryName: "cars",
        slug: "compact-suv-maruti-suzuki-brezza",
      },
    ],
    reason: "Low maintenance, strong resale demand",
  },
  {
    brand: "Toyota",
    models: [
      {
        id: 124,
        type: "new",
        name: "Innova Crysta",
        categoryName: "cars",
        slug: "muv-toyota-innova-crysta",
      },
      {
        id: 130,
        type: "new",
        name: "Fortuner",
        categoryName: "cars",
        slug: "suv-toyota-fortuner",
      },
      {
        id: 121,
        type: "new",
        name: "Glanza",
        categoryName: "cars",
        slug: "hatch-back-toyota-glanza",
      },
    ],
    reason: "Reliable quality, high durability",
  },
  {
    brand: "Hyundai",
    models: [
      {
        id: 28,
        type: "new",
        name: "i20",
        categoryName: "cars",
        slug: "hatch-back-hyundai-i20-n-line",
      },
      {
        id: 40,
        type: "new",
        name: "Creta",
        categoryName: "cars",
        slug: "suv-hyundai-creta-n-line",
      },
      {
        id: 2048,
        type: "new",
        name: "Venue",
        categoryName: "cars",
        slug: "compact-suv-hyundai-venue",
      },
    ],
    reason: "Urban style + features, strong resale demand",
  },
  {
    brand: "Honda",
    models: [
      {
        id: 105,
        type: "new",
        name: "City",
        categoryName: "cars",
        slug: "sedan-honda-city",
      },
      {
        id: 116,
        type: "new",
        name: "Amaze",
        categoryName: "cars",
        slug: "sedan-honda-amaze-2nd-gen",
      },
    ],
    reason: "Evergreen models in the sedan segment",
  },
  {
    brand: "Tata Motors",
    models: [
      {
        id: 70,
        type: "new",
        name: "Nexon",
        categoryName: "cars",
        slug: "suv-tata-nexon",
      },
      {
        id: 71,
        type: "new",
        name: "Harrier",
        categoryName: "cars",
        slug: "suv-tata-harrier",
      },
      {
        id: 69,
        type: "new",
        name: "Punch",
        categoryName: "cars",
        slug: "compact-suv-tata-punch",
      },
    ],
    reason: "Safety + EV options, resale improving",
  },
  {
    brand: "Mahindra",
    models: [
      {
        id: 58,
        type: "new",
        name: "Scorpio",
        categoryName: "cars",
        slug: "suv-mahindra-scorpio-classic",
      },
      {
        id: 56,
        type: "new",
        name: "XUV700",
        categoryName: "cars",
        slug: "suv-mahindra-xuv-700",
      },
      {
        id: 57,
        type: "new",
        name: "Thar",
        categoryName: "cars",
        slug: "suv-mahindra-thar",
      },
    ],
    reason: "High SUV demand, strong resale in rural & urban areas",
  },
  {
    brand: "Kia",
    models: [
      {
        id: 45,
        type: "new",
        name: "Seltos",
        categoryName: "cars",
        slug: "suv-kia-seltos",
      },
      {
        id: 43,
        type: "new",
        name: "Sonet",
        categoryName: "cars",
        slug: "compact-suv-kia-sonet",
      },
    ],
    reason: "Modern design + high feature value",
  },
  {
    brand: "MG",
    models: [
      {
        id: 381,
        type: "new",
        name: "Hector",
        categoryName: "cars",
        slug: "suv-mg-hector",
      },
    ],
    reason: "Popular choice in the SUV segment, resale improving",
  },
];

export const tips = [
  {
    icon: FaCheckCircle,
    text: "Always choose popular variants (e.g., ZXi, VXi, SX, SX(O))",
  },
  {
    icon: FaCalendarAlt,
    text: "Keep the car for 3–6 years → best resale value is achieved.",
  },
  { icon: FaFileAlt, text: "Maintain regular service records." },
  {
    icon: FaPalette,
    text: "Cars in White, Silver, or Grey usually have higher resale value.",
  },
];
