import React from "react";
import {
  FaCarSide,
  FaIdCard,
  FaGasPump,
  FaUsers,
  FaWeightHanging,
  FaHashtag,
  FaClipboardCheck,
  FaCalendarAlt,
} from "react-icons/fa";
import { MdModelTraining, MdVerifiedUser } from "react-icons/md";
import { TbWeight } from "react-icons/tb";

// Masking utility
export const maskText = (
  text: string | number | undefined,
  type: string,
): string => {
  if (text === undefined || text === null) return "-";
  const stringText = String(text);

  switch (type) {
    case "vehicleNo":
      return stringText.slice(0, -4) + "****";
    case "engineChassis":
      return stringText.slice(0, -5) + "*****";
    case "name":
      return stringText
        .split("")
        .map((char, idx) => (char === " " ? " " : idx % 2 === 0 ? "*" : char))
        .join("");
    default:
      return stringText;
  }
};

const formatDate = (dateStr: string | null | undefined): string => {
  if (!dateStr) return "-";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

// Vehicle details array generator (needs data as parameter)
export const getMaskedVehicleDetails = (data: any) => {
  let raw: any = {};

  // parse surpassRawData safely
  try {
    raw = data?.surpassRawData ? JSON.parse(data.surpassRawData) : {};
  } catch (e) {
    raw = {};
  }

  return [
    {
      label: "Vehicle No.",
      value: maskText(data?.rcNumber, "vehicleNo"),
      icon: <FaIdCard />,
    },
    {
      label: "Model Name",
      value: `${data?.brand || "-"} ${data?.model || ""}`,
      icon: <MdModelTraining />,
    },
    {
      label: "Registered At",
      value: data?.registeredAt || "-",
      icon: <FaCarSide />,
    },
    {
      label: "Fuel Type",
      value: data?.fuelType || "-",
      icon: <FaGasPump />,
    },
    {
      label: "Seating Capacity",
      value: raw?.seat_capacity ? `${raw.seat_capacity} Seater` : "-",
      icon: <FaUsers />,
    },
    {
      label: "Owner",
      value: raw?.owner_number || "-",
      icon: <FaUsers />,
    },
    {
      label: "Engine CC",
      value: raw?.cubic_capacity ? `${raw.cubic_capacity} cc` : "-",
      icon: <TbWeight />,
    },
    {
      label: "Gross Weight",
      value: raw?.vehicle_gross_weight ? `${raw.vehicle_gross_weight} kg` : "-",
      icon: <FaWeightHanging />,
    },
    {
      label: "Insurance Valid Upto",
      value: raw?.insurance_upto || "-",
      icon: <FaClipboardCheck />,
    },
    {
      label: "Fitness Valid Upto",
      value: formatDate(raw?.fit_up_to),
      icon: <FaCalendarAlt />,
    },
    {
      label: "Manufacturing Date",
      value: raw?.manufacturing_date_formatted || "-",
      icon: <FaCalendarAlt />,
    },
  ];
};
