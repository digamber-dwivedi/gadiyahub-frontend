import {
  TbCar,
  TbCurrencyRupee,
  TbSettingsCheck,
  TbShieldCheck,
} from "react-icons/tb";
import type {
  BestSellerCar,
  BrandFeatureTab,
  BrandHeroData,
  BrandVehicle,
  BrandVehicleCollection,
  ImagesCardType,
  ModelReviewItem,
  RivalBrand,
  TabItem,
  Vehicle,
  VehicleFeature,
  WhoBuyCardProps,
  WhoBuyItemType,
} from "../types/brandType";

export const hyundaiBrandData: BrandHeroData = {
  logo: "/assets/images/hyundai_brand_logo.png",
  title: "Hyundai Cars",
  tagline: "Progress For Humanity.",
  description:
    "One of the largest carmakers in India, Hyundai offers a wide range of models that have evolved over the years. From Hyundai's cheapest car, like the Grand i10 Nios, to premium offerings like the IONIQ 5, the...",
  stats: [
    {
      id: 1,
      value: "25+",
      label: "MODELS AVAILABLE",
    },
    {
      id: 2,
      value: "₹5L - ₹45L",
      label: "PRICE RANGE",
    },
    {
      id: 3,
      value: "10+",
      label: "HIGH SALE MODEL",
    },
  ],
};

export const hyundaiVehicles: Vehicle[] = [
  {
    id: 1,
    name: "Hyundai Verna",
    price: "₹8.10 - 15.60 Lakh*",
    image: "/assets/images/model_img.png",
  },
  {
    id: 2,
    name: "Hyundai Creta",
    price: "₹11.00 - 20.15 Lakh*",
    image: "/assets/images/model_img.png",
  },
  {
    id: 3,
    name: "Hyundai Tucson",
    price: "₹29.02 - 34.94 Lakh*",
    image: "/assets/images/model_img.png",
  },
  {
    id: 4,
    name: "Hyundai i20",
    price: "₹7.04 - 11.21 Lakh*",
    image: "/assets/images/model_img.png",
  },
  {
    id: 5,
    name: "Hyundai Alcazar",
    price: "₹16.77 - 21.53 Lakh*",
    image: "/assets/images/model_img.png",
  },
];

export const brandTabs = [
  { id: "brand", label: "Hyundai" },
  { id: "dealers", label: "Dealers" },
  { id: "images", label: "Images" },
];

export const whoBuyThisData: WhoBuyItemType[] = [
  {
    id: 1,
    title: "Unmatched Reliability",
    description:
      "Built to last and withstand the diverse road conditions of India with minimal downtime.",
    icon: TbSettingsCheck,
  },
  {
    id: 2,
    title: "Advanced Safety Features",
    description:
      "Equipped with modern safety technologies to ensure a secure driving experience.",
    icon: TbShieldCheck,
  },
  {
    id: 3,
    title: "Comfortable Driving Experience",
    description:
      "Spacious interiors and smooth performance make every journey enjoyable.",
    icon: TbCar,
  },
];

// data/whoBuyCardData.ts

export const whoBuyCardData: WhoBuyCardProps[] = [
  {
    id: 1,
    image: "/assets/images/model_img.png",
  },
  {
    id: 2,
    image: "/assets/images/model_img.png",
  },
  {
    id: 3,
    image: "/assets/images/model_img.png",
  },
  {
    id: 4,
    image: "/assets/images/model_img.png",
  },
  {
    id: 5,
    image: "/assets/images/model_img.png",
  },
];

export const vehicleSubCategories: string[] = ["All", "SUV", "Sedan", "EV"];

export const brandVehicleData: BrandVehicleCollection = {
  All: [
    {
      id: 1,
      name: "Hyundai Verna",
      subCategory: "Sedan",
      price: "₹8.10 - 15.60 Lakh*",
      emi: "17350",
      image: "/assets/images/model_img.png",
    },
    {
      id: 2,
      name: "Hyundai Creta",
      subCategory: "SUV",
      price: "₹11.00 - 20.15 Lakh*",
      emi: "19450",
      image: "/assets/images/model_img.png",
    },
    {
      id: 3,
      name: "Hyundai Ioniq 5",
      subCategory: "EV",
      price: "₹45.95 Lakh*",
      emi: "45200",
      image: "/assets/images/model_img.png",
    },
  ],

  SUV: [
    {
      id: 1,
      name: "Hyundai Creta",
      subCategory: "SUV",
      price: "₹11.00 - 20.15 Lakh*",
      emi: "19450",
      image: "/assets/images/model_img.png",
    },
    {
      id: 2,
      name: "Hyundai Venue",
      subCategory: "SUV",
      price: "₹7.94 - 13.48 Lakh*",
      emi: "15400",
      image: "/assets/images/model_img.png",
    },
  ],

  Sedan: [
    {
      id: 1,
      name: "Hyundai Verna",
      subCategory: "Sedan",
      price: "₹8.10 - 15.60 Lakh*",
      emi: "17350",
      image: "/assets/images/model_img.png",
    },
    {
      id: 2,
      name: "Hyundai Aura",
      subCategory: "Sedan",
      price: "₹6.54 - 9.11 Lakh*",
      emi: "12400",
      image: "/assets/images/model_img.png",
    },
  ],

  EV: [
    {
      id: 1,
      name: "Hyundai Ioniq 5",
      subCategory: "EV",
      price: "₹45.95 Lakh*",
      emi: "45200",
      image: "/assets/images/model_img.png",
    },
    {
      id: 2,
      name: "Hyundai Kona Electric",
      subCategory: "EV",
      price: "₹23.84 Lakh*",
      emi: "28500",
      image: "/assets/images/model_img.png",
    },
  ],
};

// data/bestSellerData.ts

export const bestSellerData: BestSellerCar[] = [
  {
    id: 1,
    title: "Hyundai Venue",
    image: "/assets/images/model_img.png",
    price: "₹11.70 Lakh*",
    tag: "Best Seller",
    features: [
      {
        id: 1,
        label: "1.6L Petrol Engine",
      },
      {
        id: 2,
        label: "Automatic",
      },
    ],
  },

  {
    id: 2,
    title: "Kia Sonet",
    image: "/assets/images/model_img.png",
    price: "₹12.50 Lakh*",
    tag: "Best Seller",
    features: [
      {
        id: 1,
        label: "1.5L Diesel Engine",
      },
      {
        id: 2,
        label: "Sunroof",
      },
    ],
  },
];

export const modelReviewData: ModelReviewItem[] = [
  {
    id: 1,
    title: "Maruti Victors 3000km Long Term Review",
    description:
      "Managing frustrations with Mumbai traffic while still handling wedding-related logistics across the city's…",
    image: "/assets/images/model_img.png",
  },
  {
    id: 2,
    title: "Hyundai Creta Highway Experience",
    description:
      "A complete breakdown of comfort, mileage, and long-distance driving experience on Indian highways…",
    image: "/assets/images/model_img.png",
  },
  {
    id: 3,
    title: "Tata Nexon Daily City Drive Review",
    description:
      "Testing the practicality and fuel efficiency of the Nexon in heavy urban traffic conditions…",
    image: "/assets/images/model_img.png",
  },
  {
    id: 4,
    title: "Hyundai i20 Daily City Drive Review",
    description:
      "Testing the practicality and fuel efficiency of the Nexon in heavy urban traffic conditions…",
    image: "/assets/images/model_img.png",
  },
];

export const categoryTabs = [
  {
    label: "High Resale",
    value: "highResale",
  },
  {
    label: "Low Resale",
    value: "lowResale",
  },
];

export const highResaleVehicles: BrandVehicle[] = [
  {
    id: "1",
    name: "Hyundai Creta",
    price: "Rs.11.00 - 20.15 Lakh*",
    image: "/assets/images/compare_vehicle_img.png",
    category: "highResale",
    link: "/cars/hyundai-creta",
  },
  {
    id: "2",
    name: "Hyundai Venue",
    price: "Rs.7.94 - 13.62 Lakh*",
    image: "/assets/images/compare_vehicle_img.png",
    category: "highResale",
    link: "/cars/hyundai-venue",
  },
  {
    id: "3",
    name: "Hyundai Verna",
    price: "Rs.11.07 - 17.55 Lakh*",
    image: "/assets/images/compare_vehicle_img.png",
    category: "highResale",
    link: "/cars/hyundai-verna",
  },
  {
    id: "4",
    name: "Hyundai i20",
    price: "Rs.7.04 - 11.25 Lakh*",
    image: "/assets/images/compare_vehicle_img.png",
    category: "highResale",
    link: "/cars/hyundai-i20",
  },
];

export const lowResaleVehicles: BrandVehicle[] = [
  {
    id: "5",
    name: "Hyundai Aura",
    price: "Rs.6.49 - 9.05 Lakh*",
    image: "/assets/images/compare_vehicle_img.png",
    category: "lowResale",
    link: "/cars/hyundai-aura",
  },
  {
    id: "6",
    name: "Hyundai Grand i10 Nios",
    price: "Rs.5.98 - 8.62 Lakh*",
    image: "/assets/images/compare_vehicle_img.png",
    category: "lowResale",
    link: "/cars/hyundai-grand-i10-nios",
  },
  {
    id: "7",
    name: "Hyundai Exter",
    price: "Rs.6.13 - 10.43 Lakh*",
    image: "/assets/images/compare_vehicle_img.png",
    category: "lowResale",
    link: "/cars/hyundai-exter",
  },
  {
    id: "8",
    name: "Hyundai Alcazar",
    price: "Rs.16.77 - 21.28 Lakh*",
    image: "/assets/images/compare_vehicle_img.png",
    category: "lowResale",
    link: "/cars/hyundai-alcazar",
  },
];

// data/brandData.ts

export const rivalryBrands: RivalBrand[] = [
  {
    id: 1,
    name: "Maruti Suzuki",
    image: "/brands/maruti.png",
    link: "/brands/maruti-suzuki",
  },
  {
    id: 2,
    name: "Tata",
    image: "/brands/tata.png",
    link: "/brands/tata",
  },
  {
    id: 3,
    name: "Mahindra",
    image: "/brands/mahindra.png",
    link: "/brands/mahindra",
  },
  {
    id: 4,
    name: "Kia",
    image: "/brands/kia.png",
    link: "/brands/kia",
  },
  {
    id: 5,
    name: "Toyota",
    image: "/brands/toyota.png",
    link: "/brands/toyota",
  },
];

export const imagesCardData: ImagesCardType[] = [
  {
    id: 1,
    name: "Hyundai Verna",
    totalImages: 110,
    thumbnail: "/assets/images/model_img.png",
    slug: "/verna-images",
    categories: [
      {
        id: 1,
        title: "Exterior",
        image: "/assets/images/model_img.png",
      },
      {
        id: 2,
        title: "Interior",
        image: "/assets/images/model_img.png",
      },
    ],
  },
  {
    id: 2,
    name: "Hyundai Creta",
    totalImages: 95,
    thumbnail: "/assets/images/model_img.png",
    slug: "/creta-images",
    categories: [
      {
        id: 1,
        title: "Exterior",
        image: "/assets/images/model_img.png",
      },
      {
        id: 2,
        title: "Interior",
        image: "/assets/images/model_img.png",
      },
    ],
  },
  {
    id: 3,
    name: "Hyundai Venue",
    totalImages: 82,
    thumbnail: "/assets/images/model_img.png",
    slug: "/venue-images",
    categories: [
      {
        id: 1,
        title: "Exterior",
        image: "/assets/images/model_img.png",
      },
      {
        id: 2,
        title: "Interior",
        image: "/assets/images/model_img.png",
      },
    ],
  },
  {
    id: 4,
    name: "Hyundai i20",
    totalImages: 76,
    thumbnail: "/assets/images/model_img.png",
    slug: "/i20-images",
    categories: [
      {
        id: 1,
        title: "Exterior",
        image: "/assets/images/model_img.png",
      },
      {
        id: 2,
        title: "Interior",
        image: "/assets/images/model_img.png",
      },
    ],
  },
  {
    id: 5,
    name: "Hyundai Alcazar",
    totalImages: 125,
    thumbnail: "/assets/images/model_img.png",
    slug: "/alcazar-images",
    categories: [
      {
        id: 1,
        title: "Exterior",
        image: "/assets/images/model_img.png",
      },
      {
        id: 2,
        title: "Interior",
        image: "/assets/images/model_img.png",
      },
    ],
  },
];

export const brandFeatureTabs = [
  { label: "Transmission", value: "transmission" },
  { label: "Fuel Type", value: "fuelType" },
  { label: "Engine Capacity", value: "engineCapacity" },
  { label: "Roof", value: "roof" },
  { label: "Safety", value: "safety" },
  { label: "Seating Capacity", value: "seatingCapacity" },
];

export const BRAND_FEATURE_DATA = {
  transmission: [
    { id: "all", label: "All" },
    { id: "automatic", label: "Automatic" },
    { id: "emi 10,000", label: "Manual" },
  ],

  fuelType: [
    { id: "all", label: "All" },
    { id: "petrol", label: "Petrol" },
    { id: "diesel", label: "Diesel" },
  ],

  engineCapacity: [
    { id: "all", label: "All" },
    { id: "1000", label: "1000cc" },
    { id: "1500", label: "1500cc" },
  ],

  roof: [
    { id: "all", label: "All" },
    { id: "sunroof", label: "Sunroof" },
  ],

  safety: [
    { id: "all", label: "All" },
    { id: "airbags", label: "Airbags" },
    { id: "abs", label: "ABS" },
  ],

  seatingCapacity: [
    { id: "all", label: "All" },
    { id: "5", label: "5 Seater" },
    { id: "7", label: "7 Seater" },
  ],
};

export const vehiclesData = [
  {
    id: 1,
    name: "Creta",
    transmission: "manual",
    fuelType: "petrol",
    engineCapacity: "1500",
    roof: "sunroof",
    safety: ["airbags", "abs"],
    seatingCapacity: "5",
    image: "/assets/images/model_img.png",
    minPrice: "₹8,21,140",
    maxPrice: "₹20,50,140",
  },

  {
    id: 2,
    name: "Venue",
    transmission: "automatic",
    fuelType: "petrol",
    engineCapacity: "1000",
    roof: "",
    safety: ["airbags"],
    seatingCapacity: "5",
    image: "/assets/images/model_img.png",
    minPrice: "₹7,94,100",
    maxPrice: "₹13,48,000",
  },

  {
    id: 3,
    name: "Verna",
    transmission: "manual",
    fuelType: "diesel",
    engineCapacity: "1500",
    roof: "sunroof",
    safety: ["abs"],
    seatingCapacity: "5",
    image: "/assets/images/model_img.png",
    minPrice: "₹11,00,000",
    maxPrice: "₹17,42,000",
  },

  {
    id: 4,
    name: "Alcazar",
    transmission: "automatic",
    fuelType: "diesel",
    engineCapacity: "1500",
    roof: "sunroof",
    safety: ["airbags", "abs"],
    seatingCapacity: "7",
    image: "/assets/images/model_img.png",
    minPrice: "₹14,99,000",
    maxPrice: "₹21,55,000",
  },

  {
    id: 5,
    name: "Exter",
    transmission: "manual",
    fuelType: "petrol",
    engineCapacity: "1000",
    roof: "",
    safety: ["airbags"],
    seatingCapacity: "5",
    image: "/assets/images/model_img.png",
    minPrice: "₹6,13,000",
    maxPrice: "₹10,43,000",
  },
];

// data/priceTabsData.ts
export const priceTabs = [
  { label: "Price", value: "price" },
  { label: "EMI", value: "emi" },
];

export const PRICE_FILTER_DATA = {
  price: [
    { id: "under-5-lakh", label: "Under ₹5 Lakh", min: 0, max: 500000 },
    { id: "5-10-lakh", label: "₹5 - ₹10 Lakh", min: 500000, max: 1000000 },
    { id: "10-15-lakh", label: "₹10 - ₹15 Lakh", min: 1000000, max: 1500000 },
    {
      id: "above-15-lakh",
      label: "Above ₹15 Lakh",
      min: 1500000,
      max: Infinity,
    },
  ],
  emi: [
    { id: "under-10k", label: "Under ₹10K", min: 0, max: 10000 },
    { id: "10k-20k", label: "₹10K - ₹20K", min: 10000, max: 20000 },
    { id: "20k-30k", label: "₹20K - ₹30K", min: 20000, max: 30000 },
    { id: "above-30k", label: "Above ₹30K", min: 30000, max: Infinity },
  ],
};

export const vehiclesData2 = [
  {
    id: 1,
    name: "Creta",
    transmission: "Emi 10,000",
    fuelType: "petrol",
    engineCapacity: "1500",
    roof: "sunroof",
    safety: ["airbags", "abs"],
    seatingCapacity: "5",
    image: "/assets/images/model_img.png",
    minPrice: "₹8,21,140",
    maxPrice: "₹20,50,140",
    price: 821140,
    emi: 18000,
  },
  {
    id: 2,
    name: "Venue",
    transmission: "Emi 15,000",
    fuelType: "petrol",
    engineCapacity: "1000",
    roof: "",
    safety: ["airbags"],
    seatingCapacity: "5",
    image: "/assets/images/model_img.png",
    minPrice: "₹7,94,100",
    maxPrice: "₹13,48,000",
    price: 794100,
    emi: 14000,
  },
  {
    id: 3,
    name: "Verna",
    transmission: "Emi 5000",
    fuelType: "diesel",
    engineCapacity: "1500",
    roof: "sunroof",
    safety: ["abs"],
    seatingCapacity: "5",
    image: "/assets/images/model_img.png",
    minPrice: "₹11,00,000",
    maxPrice: "₹17,42,000",
    price: 1100000,
    emi: 22000,
  },
  {
    id: 4,
    name: "Alcazar",
    transmission: "Emi 25,000",
    fuelType: "diesel",
    engineCapacity: "1500",
    roof: "sunroof",
    safety: ["airbags", "abs"],
    seatingCapacity: "7",
    image: "/assets/images/model_img.png",
    minPrice: "₹14,99,000",
    maxPrice: "₹21,55,000",
    price: 1499000,
    emi: 28000,
  },
  {
    id: 5,
    name: "Exter",
    transmission: "Emi 20,000",
    fuelType: "petrol",
    engineCapacity: "1000",
    roof: "",
    safety: ["airbags"],
    seatingCapacity: "5",
    image: "/assets/images/model_img.png",
    minPrice: "₹6,13,000",
    maxPrice: "₹10,43,000",
    price: 613000,
    emi: 11000,
  },
];
