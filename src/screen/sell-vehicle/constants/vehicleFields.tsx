import RcNumberIcon from "@/components/ui/icons/RcIcon";
import { BsCreditCard2FrontFill } from "react-icons/bs";
import {
  FaUser,
  FaCar,
  FaGasPump,
  FaIdCard,
  FaShieldAlt,
  FaCheckCircle,
  FaBarcode,
} from "react-icons/fa";
import { FaGears, FaHashtag } from "react-icons/fa6";
import { HiOutlineClipboardDocumentCheck } from "react-icons/hi2";
import { IoDocumentText } from "react-icons/io5";
import { PiShieldCheckFill } from "react-icons/pi";
import { RxIdCard } from "react-icons/rx";

export const VEHICLE_FIELDS = [
  { label: "Owner Name", icon: <FaUser />, key: "owner_name" },
  { label: "Owner Number", icon: <FaHashtag />, key: "owner_number" },

  { label: "RC Number", icon: <RcNumberIcon fontSize={16}/>, key: "rc_number" },
  {
    label: "RC Status",
    icon: <IoDocumentText />,
    key: "rc_status",
  },

  { label: "Maker / Model", icon: <FaCar />, key: "maker_model" },
  { label: "Fuel Type", icon: <FaGasPump />, key: "fuel_type" },
  {
    label: "Chassis Number",
    icon: <BsCreditCard2FrontFill />,
    key: "vehicle_chasi_number",
  },

  {
    label: "Manufacturing Date",
    icon: <FaGears  />,
    key: "manufacturing_date_formatted",
  },
  { label: "Insurance Upto", icon: <FaShieldAlt />, key: "insurance_upto" },
  { label: "Fitness Upto", icon: <PiShieldCheckFill size={26} />, key: "fit_up_to" },
];
