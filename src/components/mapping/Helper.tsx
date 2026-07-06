import {
  BuyersIcon,
  EyeIcon,
  ListingIcon,
  MfgDateIcon,
  MiddlemanIcon,
  PriceIcon,
  SecureIcon,
} from "../icons/Icon";

export const usedVehicles = [
  {
    id: 1,
    year: "2019",
    name: "Tata Nexon",
    description:
      "The Tata Nexon price in Noida between ₹7.32 lakh and ₹13.87 lakh, ex-showroom and more details about features, mileage, and specs.",
    reg: "DL XX XXXX",
    owner: "1st Owner",
    fuel: "Petrol/CNG",
    kms: "97,339 kms",
    price: "₹8,21,140",
    emi: "₹27,141",
    location: "Delhi, NCR",
  },
];

export const insuranceData = [
  {
    id: 1,
    tag: "Importance of Insurance",
    title: "Why is an Insurance Policy necessary for every Vehicle?",
    description:
      "Insurance is not just a legal formality - it's a crucial financial safeguard that protects your vehicle and your peace of mind",
    points: [
      "  Car Insurance Policy मेंकौन-कौन सेRisk cover होतेहैंऔर कौन-कौन से कवर नहीं होत?",
      " Insurance Claim Process क्या है? Zero Tab Claim, Own Damage Claim, Third Party Claim and Theft Claim का क्या प्रोसेस है?",
      " NCB( No Claim Bonus) क्या होता है? Personal Accident Cover क्या होता है?",
      "क्या Insurance Company के against complaint कर सकते हैं? इसका क्या प्रोसेस है?",
    ],
    image: "/assets/images/insurance_img.png",
  },
  {
    id: 2,
    tag: "Loan Guide",
    title: "Loan apply करने से पहले Basic जानकारी",
    description:
      "Bank और Finance Companies नई व पुरानी गाड़ियों (Cars, Bikes, Bus, Trucks, Tractors) पर उनकी कीमत के 70% से 95% तक Loan (Funding) करती हैं। Rate of Interest (ROI) customer के CIBIL Score पर निर्भर करता है।",
    points: [
      "New and used गाड़ियों पर Loan के लिए कौन-कौन से papers आवश्यक हैं?",
      "CIBIL Score क्या होता है? Loan लेने के लिए इसकी क्या भूमिका है?",
      "Loan लेने के लिए age कितनी होनी चाहिए?",
      "Loan लेने के लिए कौन Guarantor बन सकता है?",
    ],
    image: "/assets/images/loan_img.png",
  },
  {
    id: 3,
    tag: "RTA Guide",
    title: "RTA (Regional Transport Authority)",
    description:
      "RTA Office एक government department है जो जिले में वाहनों से जुड़े नियमों का पालन करवाती है। यह Vehicle Registration, Driving Licence जारी करने और Road Safety Rules का पालन करवाने की जिम्मेदारी निभाती है।",
    points: [
      "Driving Licence नया बनवाने और renew कराने का क्या प्रोसेस है?",
      "NOC (No Objection Certificate) क्या होती है? इसको करवाने के लिए कौन-कौन से papers लगते हैं और इसका क्या प्रोसेस है?",
      "HSRP (High Security Registration Plate) क्या होती है? यह सभी गाड़ियों (Cars, Bikes, Bus, Trucks, Tractors) के लिए क्यों जरूरी है?",
      "Fancy Number (VIP Number) क्या होता है? इसको लेने का क्या प्रोसेस है?",
    ],
    image: "/assets/images/rto_vehicle_img.png",
  },
];

export const galleryData = [
  { id: 1, src: "/assets/images/verna_gallery_img.png", alt: "img1" },
  { id: 2, src: "/assets/images/verna_gallery_img.png", alt: "img2" },
  { id: 3, src: "/assets/images/verna_gallery_img.png", alt: "img3" },
  { id: 4, src: "/assets/images/verna_gallery_img.png", alt: "img4" },
  { id: 5, src: "/assets/images/verna_gallery_img.png", alt: "img5" },
  { id: 6, src: "/assets/images/verna_gallery_img.png", alt: "img6" },
  { id: 7, src: "/assets/images/verna_gallery_img.png", alt: "img7" },
  { id: 8, src: "/assets/images/verna_gallery_img.png", alt: "img8" },
];

export const overviewData = [
  {
    id: 1,
    label: "Mfg. Date",
    value: "Jan 2017",
    icon: "mfg",
  },
  {
    id: 2,
    label: " Vehicle No.",
    value: "DL XX XXXX",
    icon: "car",
  },
  {
    id: 3,
    label: "RTO",
    value: "Delhi",
    icon: "rto",
  },
  {
    id: 4,
    label: "Fuel",
    value: " Petrol/CNG",
    icon: "fuel",
  },
  {
    id: 5,
    label: "Owner",
    value: "1",
    icon: "owner",
  },
  {
    id: 6,
    label: "Seating",
    value: "5",
    icon: "seat",
  },
  {
    id: 7,
    label: "Engine",
    value: "1197 cc",
    icon: "engine",
  },
  {
    id: 8,
    label: "Gross Wt.",
    value: "1500 kg",
    icon: "gross",
  },
  {
    id: 9,
    label: "Insurance",
    value: "12 Oct 2026",
    icon: "insurance",
  },
  {
    id: 10,
    label: "Fitness",
    value: "15 Sep 2027",
    icon: "fitness",
  },
];

export const overviewTabs = [
  {
    id: "overview",
    label: "Overview",
  },
  {
    id: "emicalc",
    label: "EMI Calc",
  },
  {
    id: "gallery",
    label: "Gallery",
  },
  {
    id: "similarcar",
    label: "Similar Cars",
  },
  {
    id: "loaninsurance",
    label: "Loan & Insurance",
  },
  {
    id: "whychoose",
    label: "Why Choose Us",
  },
  {
    id: "faqs",
    label: "FAQs",
  },
];

export const similarVehiclesData = [
  {
    id: 1,
    name: "Mahindra Thar 3XD",
    year: 2022,
    image: "/assets/images/blue_car_img.png",
    numberPlate: "DL XX XXXX",
    owner: "1st Owner",
    fuel: "Petrol/CNG",
    kms: "97,339 kms",
    price: 821140,
    location: "Delhi, NCR",
  },
  // {
  //   id: 2,
  //   name: "Hyundai Creta SX",
  //   year: 2021,
  //   image: "/assets/images/blue_car_img.png",
  //   numberPlate: "DL XX XXXX",
  //   owner: "2nd Owner",
  //   fuel: "Petrol",
  //   kms: "45,000 kms",
  //   price: 1021140,
  //   location: "Delhi, NCR",
  // },
];
export const usedVehicleImages = [
  {
    id: 1,
    src: "/assets/images/used_vehicle_img.png",
    alt: "used_vehicle_img",
    totalImages: 15,
    currentIndex: 1,
  },
];

// mapping
export const whyChooseData = [
  {
    id: 1,
    title: "Best Market Price",
    description:
      "अपनी vehicle list करें और genuine buyers से competitive offers पाएं, जिससे आपको अपनी car के लिए best market price मिल सके।",
    icon: PriceIcon,
  },
  {
    id: 2,
    title: "Quick & Easy Listing",
    description:
      "हमारी simple और user-friendly process के साथ अपनी vehicle को कुछ ही minutes में quick & easy listing करें।",
    icon: ListingIcon,
  },
  {
    id: 3,
    title: "Genuine Buyers",
    description:
      "सिर्फ verified और interested buyers से connect करें जो आपकी vehicle जैसी car खरीदने के लिए तैयार हैं।",
    icon: BuyersIcon,
  },
  {
    id: 4,
    title: "Secure Transactions",
    description:
      "आपकी safety हमारी priority है। हमारा platform secure transactions और safe communication सुनिश्चित करता है।",
    icon: SecureIcon,
  },
  {
    id: 5,
    title: "Maximum Visibility",
    description:
      "आपकी vehicle listing को हजारों potential buyers तक पहुंचाया जाता है, जिससे आपको maximum visibility मिलती है।",
    icon: EyeIcon,
  },

  {
    id: 6,
    title: "Zero Middleman",
    description:
      "बिना किसी middleman के direct buyers को अपनी car sell करें और heavy commission से बचें।",
    icon: MiddlemanIcon,
  },
];
