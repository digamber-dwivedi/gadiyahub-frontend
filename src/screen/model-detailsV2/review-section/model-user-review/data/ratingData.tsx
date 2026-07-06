import type { RatingPageData, TabItem } from "../types/ratingTypes";

export const reviewTabsData: TabItem[] = [
  {
    label: "All Reviews",
    value: "all",
    count: 1143,
    activeBg: "#1a3c6e",
    activeBorder: "#1a3c6e",
  },
  {
    label: "Comfort",
    value: "comfort",
    count: 38,
    activeBg: "#5b21b6",
    activeBorder: "#5b21b6",
  },
  {
    label: "Mileage",
    value: "mileage",
    count: 52,
    activeBg: "#0f766e",
    activeBorder: "#0f766e",
  },
  {
    label: "Service",
    value: "service",
    count: 29,
    activeBg: "#b45309",
    activeBorder: "#b45309",
  },
  {
    label: "Safety",
    value: "safety",
    count: 23,
    activeBg: "#be123c",
    activeBorder: "#be123c",
  },
];
export const ratingPageData: RatingPageData = {
  productName: "Tata Nexon",
  overallRating: {
    score: 4.3,
    totalRatings: 1143,
    breakdown: [
      { stars: 5, percentage: 62 },
      { stars: 4, percentage: 19 },
      { stars: 3, percentage: 9 },
      { stars: 2, percentage: 4 },
      { stars: 1, percentage: 6 },
    ],
  },
  pros: [
    { label: "Instant Torque & Handling", percentage: 69 },
    { label: "Spacious Interior", percentage: 52 },
    { label: "Minimalistic Cabin UX", percentage: 79 },
  ],
  cons: [
    { label: "Max Boot Space", percentage: 43 },
    { label: "Autopilot/Navigate ~10 kms", percentage: 19 },
    { label: "Touch-only features", percentage: 8 },
  ],
  reviews: [
    {
      id: "1",
      author: {
        name: "Rahul Sharma",
        avatarInitials: "RS",
        avatarColor: "#FDE68A",
      },
      date: "12 Jan 2026",
      title: "Amazing performance and battery life",
      body: "I have been using this product for the last 2 years and the experience has been great. Battery backup is excellent and performance is very smooth even during gaming.",

      helpfulCount: 24,
      likeCount: 3,

      ownershipYears: 2,

      pros: [
        "Excellent Battery Backup",
        "Fast Performance",
        "Premium Design",
        "Smooth Display",
      ],

      cons: ["Slight Heating During Gaming", "Average Low Light Camera"],
    },

    {
      id: "2",
      author: {
        name: "Priya Verma",
        avatarInitials: "PV",
        avatarColor: "#BFDBFE",
      },
      date: "08 Jan 2026",
      title: "Good value for money",
      body: "Considering the price, the features are impressive. Display quality is sharp and the software experience feels clean.",

      helpfulCount: 18,
      likeCount: 2,

      ownershipYears: 1,

      pros: [
        "Affordable Pricing",
        "Clean UI",
        "Good Display Quality",
        "Decent Camera",
      ],

      cons: ["Speaker Volume Could Be Better"],
    },

    {
      id: "3",
      author: {
        name: "Amit Singh",
        avatarInitials: "AS",
        avatarColor: "#FBCFE8",
      },
      date: "05 Jan 2026",
      title: "Camera quality is impressive",
      body: "Portrait shots and daylight photography are excellent. Video stabilization also works surprisingly well.",

      helpfulCount: 31,
      likeCount: 4,

      ownershipYears: 3,

      pros: ["Excellent Camera", "Good Video Stabilization", "Bright Display"],

      cons: ["Battery Drains Faster on 5G", "No Charger in Box"],
    },

    {
      id: "4",
      author: {
        name: "Sneha Kapoor",
        avatarInitials: "SK",
        avatarColor: "#DDD6FE",
      },
      date: "02 Jan 2026",
      title: "Perfect for daily usage",
      body: "Using it mainly for office work, social media, and entertainment. Everything runs smoothly without lag.",

      helpfulCount: 14,
      likeCount: 1,

      ownershipYears: 1,

      pros: ["Lightweight", "Good for Multitasking", "Smooth Performance"],

      cons: ["Plastic Back Panel"],
    },

    {
      id: "5",
      author: {
        name: "Karan Mehta",
        avatarInitials: "KM",
        avatarColor: "#A7F3D0",
      },
      date: "28 Dec 2025",
      title: "Gaming experience is solid",
      body: "I mostly purchased it for gaming and it handles heavy games very well. FPS is stable and touch response is fast.",

      helpfulCount: 42,
      likeCount: 5,

      ownershipYears: 2,

      pros: [
        "Great Gaming Performance",
        "Fast Touch Response",
        "Good Cooling System",
      ],

      cons: ["Battery Drains During Gaming", "Slightly Heavy Weight"],
    },

    {
      id: "6",
      author: {
        name: "Neha Jain",
        avatarInitials: "NJ",
        avatarColor: "#FECACA",
      },
      date: "22 Dec 2025",
      title: "Stylish and reliable",
      body: "The design looks premium and feels comfortable in hand. Software updates are also coming regularly.",

      helpfulCount: 20,
      likeCount: 2,

      ownershipYears: 1,

      pros: ["Premium Design", "Regular Software Updates", "Comfortable Grip"],

      cons: ["Slow Charging Speed"],
    },

    {
      id: "7",
      author: {
        name: "Rohit Gupta",
        avatarInitials: "RG",
        avatarColor: "#FED7AA",
      },
      date: "18 Dec 2025",
      title: "Display quality is excellent",
      body: "Watching movies and streaming content feels amazing because of the bright and vibrant display.",

      helpfulCount: 16,
      likeCount: 1,

      ownershipYears: 2,

      pros: ["Bright AMOLED Display", "Slim Design", "Good Stereo Speakers"],

      cons: ["Fingerprint Magnet Back Panel"],
    },

    {
      id: "8",
      author: {
        name: "Anjali Mehra",
        avatarInitials: "AM",
        avatarColor: "#C7D2FE",
      },
      date: "14 Dec 2025",
      title: "Very smooth software experience",
      body: "Apps open quickly and multitasking is handled really well. No lag noticed so far.",

      helpfulCount: 27,
      likeCount: 3,

      ownershipYears: 1,

      pros: ["Smooth UI", "Fast App Opening", "Good RAM Management"],

      cons: ["Average Front Camera"],
    },

    {
      id: "9",
      author: {
        name: "Vikas Yadav",
        avatarInitials: "VY",
        avatarColor: "#BBF7D0",
      },
      date: "10 Dec 2025",
      title: "Battery backup lasts all day",
      body: "Even after heavy usage including gaming and video calls, battery comfortably lasts one full day.",

      helpfulCount: 35,
      likeCount: 2,

      ownershipYears: 3,

      pros: ["Long Battery Life", "Fast Charging", "Good Optimization"],

      cons: ["Charger Gets Warm"],
    },

    {
      id: "10",
      author: {
        name: "Pooja Malhotra",
        avatarInitials: "PM",
        avatarColor: "#F9A8D4",
      },
      date: "06 Dec 2025",
      title: "Excellent design and build quality",
      body: "The device feels premium in hand and the finishing is top notch compared to competitors.",

      helpfulCount: 19,
      likeCount: 1,

      ownershipYears: 2,

      pros: ["Premium Build", "Comfortable In Hand", "Solid Performance"],

      cons: ["No Headphone Jack"],
    },

    {
      id: "11",
      author: {
        name: "Arjun Nair",
        avatarInitials: "AN",
        avatarColor: "#A5F3FC",
      },
      date: "01 Dec 2025",
      title: "Perfect for students",
      body: "Battery, display and performance are more than enough for online classes, notes and entertainment.",

      helpfulCount: 22,
      likeCount: 2,

      ownershipYears: 1,

      pros: ["Value For Money", "Good Battery", "Smooth Performance"],

      cons: ["Average Speaker Quality"],
    },

    {
      id: "12",
      author: {
        name: "Simran Kaur",
        avatarInitials: "SK",
        avatarColor: "#DDD6FE",
      },
      date: "25 Nov 2025",
      title: "Overall a balanced smartphone",
      body: "The phone offers a balanced combination of camera, battery and performance for daily users.",

      helpfulCount: 29,
      likeCount: 4,

      ownershipYears: 2,

      pros: ["Balanced Performance", "Reliable Camera", "Good Battery"],

      cons: ["Could Use Faster Charging"],
    },
  ],
};
