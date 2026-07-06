// data.ts
export type CardItem = {
  icon: string; // ab string hoga
  title: string;
  gradient: string;
  content: {
    text?: string;
    list?: { icon: string; text: string }[];
    tip?: { icon: string; text: string } | null;
  };
};

export type ComparisonItem = {
  icon: string;
  title: string;
  description: string;
};

export const cards: CardItem[] = [
  {
    icon: "FaMoneyBillWave",
    title: "Understand the On-Road Price",
    gradient: "from-primary to-blue-900",
    content: {
      text: "Apart from the showroom price, include these additional costs:",
      list: [
        { icon: "FaShieldAlt", text: "Insurance: Third-party or comprehensive policy." },
        { icon: "FaFileAlt", text: "RTO Tax / Registration: Cost of vehicle registration and number plate." },
        { icon: "FaTag", text: "FASTag & Other Charges: FASTag for tolls, handling charges, etc." },
        { icon: "FaCalendarCheck", text: "Extended Warranty (Optional): Protection for the coming years." },
      ],
      tip: {
        icon: "FaLightbulb",
        text: "All these together make up your actual On-Road Price.",
      },
    },
  },
  {
    icon: "FaTools",
    title: "Check Service & Maintenance Cost",
    gradient: "from-green-500 to-green-700",
    content: {
      list: [
        { icon: "FaWrench", text: "Free Services: Initial free services offered by the company." },
        { icon: "FaOilCan", text: "Regular Service Cost: Engine oil, filters, brake pads, etc." },
        { icon: "FaCalendarDay", text: "Annual Maintenance Cost: Typically ₹7,000–15,000 per year." },
        { icon: "FaCogs", text: "Spare Parts Availability: Easier availability of parts reduces expenses." },
      ],
      tip: null,
    },
  },
  {
    icon: "FaHandshake",
    title: "Compare Before Deciding",
    gradient: "from-purple-500 to-purple-700",
    content: {
      list: [
        { icon: "FaPercentage", text: "Check EMI + On-Road Price according to your budget." },
        { icon: "FaCalendarAlt", text: "Include annual maintenance cost to estimate long-term expenses." },
        { icon: "FaBalanceScale", text: "Compare service packages / AMC (Annual Maintenance Contract) across different brands." },
      ],
      tip: {
        icon: "FaLightbulb",
        text: "Take test drives and compare at least 3-4 options before finalizing!",
      },
    },
  },
];

export const comparisons: ComparisonItem[] = [
  { icon: "FaRupeeSign", title: "Price Comparison", description: "Compare on-road prices across brands and models" },
  { icon: "FaGasPump", title: "Fuel Efficiency", description: "Check mileage for petrol, diesel, and EV variants" },
  { icon: "FaStar", title: "Features", description: "Compare safety, comfort, and technology features" },
  { icon: "FaStarHalfAlt", title: "Resale Value", description: "Consider the brand's resale value for long-term planning" },
];
