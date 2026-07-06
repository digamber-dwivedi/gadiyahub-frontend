import { BsFuelPump } from "react-icons/bs";
import { PerformanceIcons } from "../../common/CommonIcons";
import type {
  EmiImpactItem,
  EmiVehicle,
  TopSellingVariantType,
  VariantEmi,
  Varianttype,
} from "../types/VarientsEmi";
import { PiEngineFill, PiMoneyFill } from "react-icons/pi";
import { TopluxuryIcon } from "../../model-comapre-page/common/ComapreIcon";
import {
  RiBankLine,
  RiLineChartLine,
  RiSecurePaymentLine,
  RiWallet3Line,
} from "react-icons/ri";
import { BiSolidTachometer } from "react-icons/bi";

export const topSellingVariants: TopSellingVariantType[] = [
  {
    id: 1,
    tag: "Top selling",
    title: "Hyundai Creta SX",
    fuelType: "Petrol Automatic",
    image: "/assets/images/compare_vehicle_img.png",
    price: "₹8,21,140",
    emi: {
      amount: "₹23,846/Mo",
      interest: "Starting at 8.5% interest rate",
    },
    specifications: [
      {
        label: "Performance",
        value: "115 PS",
        icon: <PerformanceIcons />,
      },
      {
        label: "Fuel Efficiency",
        value: "17 km/l",
        icon: <BsFuelPump />,
      },
      {
        label: "Engine",
        value: "1497 cc",
        icon: <PiEngineFill />,
      },
      {
        label: "Transmission",
        value: "Manaul",
        icon: <TopluxuryIcon />,
      },
    ],
  },
  {
    id: 2,
    tag: "Top selling",
    title: "Kia Seltos HTX",
    fuelType: "Diesel Manual",
    image: "/assets/images/compare_vehicle_img.png",
    price: "₹9,75,000",
    emi: {
      amount: "₹27,120/Mo",
      interest: "Starting at 8.5% interest rate",
    },
    specifications: [
      {
        label: "Performance",
        value: "116 PS",
        icon: <PerformanceIcons />,
      },
      {
        label: "Fuel Efficiency",
        value: "20 km/l",
        icon: <BsFuelPump />,
      },
      {
        label: "Engine",
        value: "1493 cc",
        icon: <PiEngineFill />,
      },
      {
        label: "Transmission",
        value: "Manaul",
        icon: <TopluxuryIcon />,
      },
    ],
  },
];

// data for variants emi by city
export const variantsData: Varianttype[] = [
  {
    id: 1,
    name: "Hyundai Creta SX Petrol Automatic",
    image: "/assets/images/compare_vehicle_img.png",
    price: 821140,
    emi: 23846,
    fuel: "petrol",
    transmission: "automatic",
  },
  {
    id: 2,
    name: "Hyundai Creta S Diesel Manual",
    image: "/assets/images/compare_vehicle_img.png",
    price: 921140,
    emi: 25846,
    fuel: "diesel",
    transmission: "manual",
  },
  {
    id: 3,
    name: "Hyundai Creta SX Petrol Manual",
    image: "/assets/images/compare_vehicle_img.png",
    price: 721140,
    emi: 20846,
    fuel: "petrol",
    transmission: "manual",
  },
  {
    id: 4,
    name: "Hyundai Creta SX Diesel Automatic",
    image: "/assets/images/compare_vehicle_img.png",
    price: 1021140,
    emi: 29846,
    fuel: "diesel",
    transmission: "automatic",
  },
  {
    id: 5,
    name: "Hyundai Creta SX Diesel Automatic",
    image: "/assets/images/compare_vehicle_img.png",
    price: 1021140,
    emi: 29846,
    fuel: "diesel",
    transmission: "automatic",
  },
];

// emi calc data for variants
export const variants: VariantEmi[] = [
  {
    id: "creta-s-1-5-mt",
    name: "Creta S 1.5 Petrol MT",
    price: 1358400,
  },
  {
    id: "creta-s-1-5-ivt",
    name: "Creta S 1.5 Petrol IVT",
    price: 1500000,
  },
  {
    id: "creta-sx-1-5-mt",
    name: "Creta SX 1.5 Petrol MT",
    price: 1650000,
  },
  {
    id: "creta-sx-o-1-5",
    name: "Creta SX(O) 1.5 Petrol",
    price: 1850000,
  },
];

// impact of emi

export const emiImpactData: EmiImpactItem[] = [
  {
    id: 1,
    title: "Monthly Budget Impact",
    description:
      "Manageable installments that align with your cash flow but require disciplined budgeting to ensure other financial commitments are met without strain.",
    icon: RiBankLine,
    iconColor: "#005DA7",
    bgColor: "#D4E3FF",
    titleColor: "#005DA7",
  },
  {
    id: 2,
    title: "Credit Score Influence",
    description:
      "Timely payments build a robust credit history, signaling reliability to lenders, while defaults or delays can significantly lower your score and limit future borrowing power.",
    icon: BiSolidTachometer,
    iconColor: "#6F43C0",
    bgColor: "#EBDDFF",
    titleColor: "#6F43C0",
  },
  {
    id: 3,
    title: "Total Interest Cost",
    description:
      "Understanding how loan duration affects the total amount paid back over the life of the loan; shorter terms mean less interest but higher monthly pressure.",
    icon: PiMoneyFill,
    iconColor: "#525C6D",
    bgColor: "#D9E3F7",
    titleColor: "#525C6D",
  },
  {
    id: 4,
    title: "Loan Tenure Effect",
    description:
      "Choosing between shorter tenures with higher EMIs or longer tenures with more interest—a critical decision that defines your long-term liquidity and wealth accumulation.",
    icon: RiSecurePaymentLine,
    iconColor: "#005DA7",
    bgColor: "#D4E3FF",
    titleColor: "#005DA7",
  },
  {
    id: 5,
    title: "Financial Discipline",
    description:
      "Structured repayments encourage responsible spending habits and long-term financial discipline for better money management.",
    icon: RiSecurePaymentLine,
    iconColor: "#7F56D9",
    bgColor: "#EFE3FF",
    titleColor: "#7F56D9",
  },
];

export const vehiclesData = [
  {
    id: 1,
    name: "Creta Hybrid",
    transmission: "EMI 10,000",
    fuelType: "hybrid",
    engineCapacity: "1500",
    roof: "sunroof",
    safety: ["airbags", "abs"],
    seatingCapacity: "5",
    image: "/assets/images/model_img.png",
    minPrice: "₹18,21,140",
    maxPrice: "₹22,50,140",
  },
  {
    id: 2,
    name: "Tucson Hybrid",
    transmission: "EMI 15,000",
    fuelType: "hybrid",
    engineCapacity: "2000",
    roof: "sunroof",
    safety: ["airbags", "abs"],
    seatingCapacity: "5",
    image: "/assets/images/model_img.png",
    minPrice: "₹29,00,000",
    maxPrice: "₹35,00,000",
  },
  {
    id: 3,
    name: "IONIQ 5",
    transmission: "EMI 25,000",
    fuelType: "electric",
    engineCapacity: "",
    roof: "sunroof",
    safety: ["airbags", "abs"],
    seatingCapacity: "5",
    image: "/assets/images/model_img.png",
    minPrice: "₹46,05,000",
    maxPrice: "₹46,05,000",
  },
  {
    id: 4,
    name: "Kona Electric",
    transmission: "EMI 22,000",
    fuelType: "electric",
    engineCapacity: "",
    roof: "sunroof",
    safety: ["airbags", "abs"],
    seatingCapacity: "5",
    image: "/assets/images/model_img.png",
    minPrice: "₹23,84,000",
    maxPrice: "₹24,03,000",
  },
];

// emi data tabs
export const EMI_FILTER_DATA = {
  emi: [
    {
      id: "0-10k",
      label: "Below ₹10K",
      min: 0,
      max: 10000,
    },
    {
      id: "10k-25k",
      label: "₹10K - ₹25K",
      min: 10001,
      max: 25000,
    },
    {
      id: "25k-40k",
      label: "₹25K - ₹40K",
      min: 25001,
      max: 40000,
    },
    {
      id: "40k+",
      label: "Above ₹40K",
      min: 40001,
      max: Infinity,
    },
  ],
};

export const emiVehicles: EmiVehicle[] = [
  {
    id: 1,
    name: "Spark SUV",
    image: "/assets/images/model_img.png",
    emi: 8400,
    slug: "/spark-suv",
  },
  {
    id: 2,
    name: "Urban X",
    image: "/assets/images/model_img.png",
    emi: 18500,
    slug: "/urban-x",
  },
  {
    id: 3,
    name: "Roadster Pro",
    image: "/assets/images/model_img.png",
    emi: 22800,
    slug: "/roadster-pro",
  },
  {
    id: 4,
    name: "Thunder EV",
    image: "/assets/images/model_img.png",
    emi: 31500,
    slug: "/thunder-ev",
  },
  {
    id: 5,
    name: "Cruiser Max",
    image: "/assets/images/model_img.png",
    emi: 45500,
    slug: "/cruiser-max",
  },
];
