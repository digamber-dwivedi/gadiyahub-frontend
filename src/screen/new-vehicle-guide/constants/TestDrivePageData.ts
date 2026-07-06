import {
  FaQuestionCircle,
  FaIdCard,
  FaCalendarCheck,
  FaCar,
  FaClipboardCheck,
  FaComments,
  FaClock,
  FaUsers,
  FaCarSide,
} from "react-icons/fa";

export const testDriveSections = [
  {
    icon: FaQuestionCircle,
    title: "Why is a Test Drive Important?",
    content: [
      "A test drive allows you to experience the car in real conditions and decide if it suits your needs, comfort, and driving style.",
      "👉 Reading brochures and specifications is useful, but driving it yourself is the ultimate test.",
    ],
  },
  {
    icon: FaIdCard,
    title: "What to Carry Before a Test Drive",
    list: [
      "<strong>Valid Driving Licence (DL)</strong> – Mandatory",
      "Minimum age: 18 years (as per Motor Vehicles Act, India)",
      "Some dealers may also require a basic ID proof (Aadhaar / PAN / Passport) for verification",
    ],
    note: "🚫 Without a licence, you cannot drive. However, the dealer's driver can demonstrate the car, and you can experience it as a passenger.",
    noteClass: "text-accent font-semibold",
  },
  {
    icon: FaCalendarCheck,
    title: "How to Book a Test Drive",
    steps: [
      "Visit the dealer showroom or book online via the GadiyaHub.com website/app",
      "Dealers will ask for: <ul class='list-disc ml-6 mt-1'><li>Your name & contact details</li><li>Model & variant you want to test drive</li><li>Preferred time & date</li></ul>",
      "Many brands also offer home test drives, where the car is brought to your doorstep",
    ],
  },
  {
    icon: FaCar,
    title: "How to Drive During the Test Drive",
    subsections: [
      {
        heading: "1. Try Different Road Conditions",
        points: [
          "City traffic, speed breakers, U-turns, narrow lanes",
          "If possible, a short highway stretch",
        ],
      },
      {
        heading: "2. Check Comfort & Ergonomics",
        points: [
          "Seat adjustment & visibility",
          "Mirrors, AC performance, infotainment usability",
          "Steering & suspension comfort",
        ],
      },
      {
        heading: "3. Assess Performance",
        points: [
          "Pickup & acceleration",
          "Braking response & smooth gear shifting",
          "Ride quality over bumps & potholes",
        ],
      },
      {
        heading: "4. Space & Practicality",
        points: [
          "Rear seat comfort & legroom",
          "Boot space for luggage",
        ],
      },
    ],
  },
  {
    icon: FaClipboardCheck,
    title: "After the Test Drive – What Happens?",
    steps: [
      "Dealer may ask for feedback",
      "<strong>👉 You are under no obligation to buy</strong>",
      "If the car doesn't suit your needs, you can politely decline",
      "Legally, a dealer cannot pressure you into purchasing",
    ],
  },
  {
    icon: FaComments,
    title: "Common Questions (FAQs)",
    faqs: [
      { q: "❓ Can I test drive any car?", a: "✔ Yes, as long as the dealer has a demo/test drive unit available." },
      { q: "❓ Can I test drive without a licence?", a: "❌ No. Only someone with a valid driving licence can drive." },
      { q: "❓ Is it compulsory to buy after a test drive?", a: "❌ No. Test drives are free and intended for customer evaluation." },
      { q: "❓ What if the dealer pressures me?", a: '❌ You can say politely: "I am still comparing and will make a decision later."' },
    ],
  },
];

export const quickTips = [
  { icon: FaIdCard, text: "Carry a valid Driving Licence + ID proof" },
  { icon: FaClock, text: "Allocate at least 15–20 minutes for the test drive" },
  { icon: FaUsers, text: "Bring a family member or friend for feedback" },
  { icon: FaCarSide, text: "Focus on comfort, handling, and practicality, not just looks" },
];
