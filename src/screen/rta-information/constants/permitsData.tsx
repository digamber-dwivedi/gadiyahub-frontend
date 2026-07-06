import { FaTruck, FaBusAlt, FaIdCard, FaCar } from "react-icons/fa";
import { PermitType } from "../type";

export const permitsData: PermitType[] = [
  {
    title: "Goods Carrier Permit",
    description: "Approval for trucks and tempos to legally transport goods.",
    icon: <FaTruck className="text-xl text-white" />,
    typeColor: "bg-gradient-to-r from-blue-500 to-blue-700",
    typeBadge: "Goods Transport",
  },
  {
    title: "Passenger Vehicle Permit",
    description: "Required for buses, vans, and taxis carrying passengers.",
    icon: <FaBusAlt className="text-xl text-white" />,
    typeColor: "bg-gradient-to-r from-green-500 to-green-700",
    typeBadge: "Passenger Transport",
  },
  {
    title: "National Permit",
    description: "Allows vehicles to operate across multiple states in India.",
    icon: <FaIdCard className="text-xl text-white" />,
    typeColor: "bg-gradient-to-r from-purple-500 to-purple-700",
    typeBadge: "Interstate",
  },
  {
    title: "Tourist Permit",
    description: "Special approval for vehicles used in tourism and travel.",
    icon: <FaCar className="text-xl text-white" />,
    typeColor: "bg-gradient-to-r from-orange-500 to-orange-700",
    typeBadge: "Tourism",
  },
  {
    title: "Contract Carriage Permit",
    description:
      "For vehicles hired by a group of people for specific journeys.",
    icon: <FaIdCard className="text-xl text-white" />,
    typeColor: "bg-gradient-to-r from-red-500 to-red-700",
    typeBadge: "Charter",
  },
  {
    title: "International Permit",
    description:
      "Authorization for vehicles to operate across national borders.",
    icon: <FaCar className="text-xl text-white" />,
    typeColor: "bg-gradient-to-r from-teal-500 to-teal-700",
    typeBadge: "International",
  },
];
