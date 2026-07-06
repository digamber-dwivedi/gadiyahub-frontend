import {
  FaTruck,
  FaBus,
  FaTaxi,
  FaMoneyBillWave,
  FaExclamationTriangle,
  FaShieldAlt,
  FaHandHoldingUsd,
  FaFileInvoiceDollar,
} from "react-icons/fa";
import { GiMoneyStack } from "react-icons/gi";

export const taxRates = [
  {
    icon: <FaTruck className="text-primary" />,
    title: "Goods Vehicles",
    description: "Trucks, Tempos, Pickups",
    details: "Tax calculated based on laden weight (GVW)",
  },
  {
    icon: <FaTaxi className="text-primary" />,
    title: "Passenger Vehicles",
    description: "Taxis, Autos",
    details: "Tax calculated based on seating capacity",
  },
  {
    icon: <FaBus className="text-primary" />,
    title: "Buses",
    description: "All types",
    details: "Tax calculated based on seating capacity and route permits",
  },
  {
    icon: <FaMoneyBillWave className="text-primary" />,
    title: "Example Calculation",
    description: "16-ton truck",
    details: "Yearly tax between ₹15,000–₹25,000 depending on the state",
  },
];

export const penalties = [
  {
    icon: <FaExclamationTriangle className="text-secondary" />,
    title: "Late Fees & Fines",
    description: "State-wise penalties",
    details:
      "Interest applies on late payments, can even double in some states",
  },
  {
    icon: <GiMoneyStack className="text-secondary" />,
    title: "Daily Penalties",
    description: "Additional charges",
    details: "Some states add daily penalties on top of late fees",
  },
  {
    icon: <FaShieldAlt className="text-secondary" />,
    title: "Vehicle Seizure",
    description: "Legal consequences",
    details: "Long-term non-payment may result in vehicle seizure by RTO",
  },
  {
    icon: <FaFileInvoiceDollar className="text-secondary" />,
    title: "Service Restrictions",
    description: "Administrative blocks",
    details: "Pending taxes can block transfer, fitness, and permit renewal",
  },
];
