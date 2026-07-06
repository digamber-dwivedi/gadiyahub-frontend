"use client";

import {
  FaCar,
  FaCarSide,
  FaTruck,
  FaRoad,
  FaMountain,
  FaLightbulb,
} from "react-icons/fa";

export const roadData = [
  {
    type: "City Roads",
    icon: FaRoad,
    gradient: "from-green-500 to-green-800",
    description:
      "Well-paved roads in big cities with fewer speed breakers and potholes.",
    gc: "160–175 mm",
    cars: [
      {
        name: "Honda City",
        gc: "165 mm",
        id: 105,
        type: "new",
        categoryName: "cars",
        slug: "sedan-honda-city",
        icon: FaCar,
      },
      {
        name: "Hyundai i20",
        gc: "170 mm",
        id: 28,
        type: "new",
        categoryName: "cars",
        slug: "hatch-back-hyundai-i20-n-line",
        icon: FaCar,
      },
      {
        name: "Maruti Baleno",
        gc: "170 mm",
        id: 24,
        type: "new",
        categoryName: "cars",
        slug: "hatch-back-maruti-suzuki-baleno",
        icon: FaCar,
      },
      {
        name: "Maruti Swift",
        gc: "163 mm",
        id: 10,
        type: "new",
        categoryName: "cars",
        slug: "hatch-back-maruti-suzuki-swift",
        icon: FaCar,
      },
    ],
  },
  {
    type: "Mixed Roads",
    icon: FaRoad,
    gradient: "from-orange-500 to-orange-700",
    description:
      "Medium/small cities + suburban areas with rough roads and higher speed breakers.",
    gc: "175–200 mm",
    cars: [
      {
        name: "Tata Nexon",
        gc: "208 mm",
        id: 70,
        type: "new",
        categoryName: "cars",
        slug: "suv-tata-nexo",
        icon: FaCarSide,
      },
      {
        name: "Hyundai Venue",
        gc: "190 mm",
        id: 2048,
        type: "new",
        categoryName: "cars",
        slug: "compact-suv-hyundai-venue",
        icon: FaCarSide,
      },
      {
        name: "Maruti Fronx",
        gc: "190 mm",
        id: 17,
        type: "new",
        categoryName: "cars",
        slug: "compact-suv-maruti-suzuki-fronx",
        icon: FaCarSide,
      },
      {
        name: "Maruti Brezza",
        gc: "198 mm",
        id: 2,
        type: "new",
        categoryName: "cars",
        slug: "compact-suv-maruti-suzuki-brezza",
        icon: FaCarSide,
      },
    ],
  },
  {
    type: "Bad Roads / Rural Areas",
    icon: FaMountain,
    gradient: "from-red-500 to-red-700",
    description:
      "Villages, hilly areas, off-road with deep potholes and waterlogged areas.",
    gc: "200 mm and above",
    cars: [
      {
        name: "Mahindra Thar",
        gc: "226 mm",
        id: 57,
        type: "new",
        categoryName: "cars",
        slug: "suv-mahindra-thar",
        icon: FaTruck,
      },
      {
        name: "Toyota Fortuner",
        gc: "225 mm",
        id: 130,
        type: "new",
        categoryName: "cars",
        slug: "suv-toyota-fortuner",
        icon: FaTruck,
      },
      {
        name: "Mahindra Scorpio",
        gc: "200 mm",
        id: 58,
        type: "new",
        categoryName: "cars",
        slug: "suv-mahindra-scorpio-classic",
        icon: FaTruck,
      },
      {
        name: "Tata Safari",
        gc: "205 mm",
        id: 72,
        type: "new",
        categoryName: "cars",
        slug: "suv-tata-safari",
        icon: FaTruck,
      },
    ],
  },
];

export const tipsData = [
  {
    title: "Match Car to Road Conditions",
    description:
      "Choose your car based on the roads in your city. Don't buy an SUV if you'll primarily drive on well-paved city roads.",
  },
  {
    title: "Test Drive Carefully",
    description:
      "During a test drive, check that the car doesn't scrape the bottom on speed breakers.",
  },
  {
    title: "Verify Specifications",
    description:
      "Always confirm the ground clearance from the GadiyaHub.com (Our Ground Clearance) website or brochure.",
  },
];
