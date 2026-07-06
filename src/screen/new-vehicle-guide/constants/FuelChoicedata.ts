import { FaGasPump, FaBolt } from "react-icons/fa";
import { GiCarWheel } from "react-icons/gi";

export const fuelOptions = [
  {
    title: "Low to Medium Usage",
    range: "1000–2000 km/month",
    fuelType: "Petrol",
    iconshow: FaGasPump,
    headerColor: "from-primary to-blue-600",
    description: "Low maintenance, smooth city and occasional highway driving.",
    categories: [
      {
        type: "Hatchbacks",
        cars: [
          {
            name: "Maruti Swift",
            id: 10,
            type: "new",
            slug: "hatch-back-maruti-suzuki-swift",
            categoryName: "cars",
          },
          {
            name: "Hyundai i20",
            id: 28,
            type: "new",
            slug: "hatch-back-hyundai-i20-n-line",
            categoryName: "cars",
          },
          {
            name: "Tata Altroz",
            id: 67,
            type: "new",
            slug: "hatch-back-tata-altroz",
            categoryName: "cars",
          },
        ],
      },
      {
        type: "Sedans",
        cars: [
          {
            name: "Honda Amaze",
            id: 116,
            type: "new",
            slug: "sedan-honda-amaze-2nd-gen",
            categoryName: "cars",
          },
          {
            name: "Hyundai Aura",
            id: 29,
            type: "new",
            slug: "sedan-hyundai-aura",
            categoryName: "cars",
          },
          {
            name: "Maruti Dzire",
            id: 4,
            type: "new",
            slug: "sedan-maruti-suzuki-dzire",
            categoryName: "cars",
          },
        ],
      },
    ],
    tips: [
      "Perfect for daily city commutes with occasional weekend trips.",
      "Diesel or EV may not be cost-effective at this range.",
    ],
  },
  {
    title: "Medium to High Usage",
    range: "2000–5000 km/month",
    fuelType: "Petrol Turbo / CNG / Diesel",
    iconshow: GiCarWheel,
    headerColor: "from-yellow-400 to-orange-500",
    description: "Petrol Turbo/CNG for city, Diesel for highway driving.",
    categories: [
      {
        type: "Compact SUVs",
        cars: [
          {
            name: "Hyundai Venue",
            id: 2048,
            type: "new",
            slug: "compact-suv-hyundai-venue",
            categoryName: "cars",
          },
          {
            name: "Kia Sonet",
            id: 43,
            type: "new",
            slug: "compact-suv-kia-sonet",
            categoryName: "cars",
          },
          {
            name: "Tata Nexon",
            id: 70,
            type: "new",
            slug: "suv-tata-nexon",
            categoryName: "cars",
          },
        ],
      },
      {
        type: "Midsize Sedans/SUVs",
        cars: [
          {
            name: "Honda City",
            id: 105,
            type: "new",
            slug: "sedan-honda-city",
            categoryName: "cars",
          },
          {
            name: "Hyundai Creta",
            id: 31,
            type: "new",
            slug: "suv-hyundai-creta",
            categoryName: "cars",
          },
          {
            name: "Kia Seltos",
            id: 45,
            type: "new",
            slug: "suv-kia-seltos",
            categoryName: "cars",
          },
        ],
      },
    ],
    tips: [
      "Turbo petrol is efficient for a mix of city and highway.",
      "Diesel provides better mileage for long-distance drives.",
    ],
  },
  {
    title: "High Usage",
    range: "5000+ km/month",
    fuelType: "Diesel / EV",
    iconshow: FaBolt,
    headerColor: "from-green-500 to-emerald-600",
    description:
      "Diesel for durability, EV for cost-effectiveness with charging access.",
    categories: [
      {
        type: "Luxury/Premium SUVs",
        cars: [
          {
            name: "Toyota Fortuner",
            id: 130,
            type: "new",
            slug: "suv-toyota-fortuner",
            categoryName: "cars",
          },
          {
            name: "MG Gloster",
            id: 388,
            type: "new",
            slug: "suv-mg-gloster",
            categoryName: "cars",
          },
          {
            name: "Toyota Innova Hycross",
            id: 2346,
            type: "new",
            slug: "suv-toyota-innova-hycross",
            categoryName: "cars",
          },
        ],
      },
      {
        type: "EVs",
        cars: [
          {
            name: "Tata Nexon EV",
            id: 75,
            type: "new",
            slug: "compact-suv-tata-nexon-ev",
            categoryName: "electric-cars",
          },
          {
            name: "MG ZS EV",
            id: 396,
            type: "new",
            slug: "suv-mg-zs-e",
            categoryName: "electric-cars",
          },
          {
            name: "Hyundai Creta EV",
            id: 42,
            type: "new",
            slug: "suv-hyundai-creta-ev",
            categoryName: "electric-cars",
          },
        ],
      },
    ],
    tips: [
      "Diesel is best for heavy monthly running.",
      "EVs cut running costs but need reliable charging infrastructure.",
    ],
  },
];
