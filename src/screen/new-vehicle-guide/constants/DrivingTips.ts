import {
  FaTachometerAlt,
  FaCogs,
  FaCarCrash,
  FaTired,
  FaGasPump,
  FaSnowflake,
  FaParking,
  FaShieldAlt,
  FaCloudSun,
  FaChartLine,
} from "react-icons/fa";

export const tips = [
  {
    icon: FaTachometerAlt,
    title: "1. Engine Break-in Period (First 1000–1500 km)",
    points: [
      "Keep the car between 40–80 kmph (City + Highway), don't drive continuously at high speeds.",
      "Mix the RPM range (low/medium/high) so engine parts can settle properly.",
      "Never take the car to Redline (Max RPM) before completing 1000 km.",
    ],
    color: "#3498db",
  },
  {
    icon: FaShieldAlt,
    title: "2. Safety & Driving Discipline",
    points: [
      "Follow speed limits (80–100 kmph is safe on highways).",
      "Always wear seatbelts (including rear passengers).",
      "Avoid mobile use while driving → accident risk increases 5 times.",
      "Don't misuse high beam during night driving.",
    ],
    color: "#34495e",
  },
  {
    icon: FaCloudSun,
    title: "3. Seasonal Driving Tips",
    points: [
      "Rainy → Avoid deep water; if necessary, drive in low gear + steady speed.",
      "Winter → During cold starts, keep the engine idle for 30–40 seconds.",
      "Summer → Check coolant level and AC filter to prevent overheating.",
    ],
    color: "#16a085",
  },
  {
    icon: FaChartLine,
    title: "4. Long-term Benefits",
    points: [
      "Engine life will increase by 2–3 years.",
      "Mileage will improve by 10–15%.",
      "Tyre and brake replacements will be delayed (lower costs).",
      "Accident risk reduces, and resale value increases by 20–25%.",
    ],
    color: "#8e44ad",
  },
  {
    icon: FaCogs,
    title: "5. Gear & Clutch Habits",
    points: [
      "Don't drive on half clutch → clutch plate wears out quickly.",
      "Stop the car in neutral (don't keep pressing clutch at signals).",
      "Driving at high speed in the wrong gear puts excess load on the engine.",
    ],
    color: "#e74c3c",
  },
  {
    icon: FaCarCrash,
    title: "6. Braking Habits",
    points: [
      "Avoid sudden hard braking (except in emergencies).",
      "Always use engine braking (by downshifting) → increases brake pad life.",
      "Never drive in neutral on downhill → risk of brake overheating and accidents.",
    ],
    color: "#2ecc71",
  },
  {
    icon: FaTired,
    title: "7. Tyre & Suspension Care",
    points: [
      "Slow down on speed breakers and potholes → protects both suspension and tyres.",
      "Avoid sharp turns at high speed → tyre edges wear out faster.",
      "Check tyre pressure once a month (as per company recommendation).",
    ],
    color: "#f39c12",
  },
  {
    icon: FaGasPump,
    title: "8. Fuel & Mileage Secrets",
    points: [
      "Always keep the tank at least 1/4 full → prevents fuel pump overheating.",
      "Refuel in the morning or at night (cooler temperature = denser fuel).",
      "Sudden hard acceleration increases fuel consumption by 15–20%.",
    ],
    color: "#9b59b6",
  },
  {
    icon: FaSnowflake,
    title: "9. AC & Electrical Usage",
    points: [
      "Don't start the car with AC on full blast → first run normal air, then switch on AC.",
      "Switch off AC before shutting down the engine → reduces stress on compressor.",
      "Don't leave chargers plugged in unnecessarily → may drain the battery.",
    ],
    color: "#1abc9c",
  },
  {
    icon: FaParking,
    title: "10. Parking & Exterior Care",
    points: [
      "Always park on a flat surface; on slopes, use parking brake + gear.",
      "For long parking (2–3 days), avoid using the handbrake; use wheel chocks instead.",
      "Avoid parking in direct sunlight → prevents dashboard fading and reduces AC load.",
    ],
    color: "#d35400",
  },
];