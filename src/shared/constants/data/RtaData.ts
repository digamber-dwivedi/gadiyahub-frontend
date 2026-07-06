import { RtaServiceCard } from "@/types";
import { APP_ROUTES } from "../appRoutes";

export const RtaServices: RtaServiceCard[] = [
  {
    title: "Document Required",
    subtitle: "Vehicle Registration",
    description:
      "Find the complete list of documents needed for registration, ownership transfer, and other RTA tasks.",
    image: "/assets/ic_rta/document-requirement.svg",
    number: "01",
    route: APP_ROUTES.RTA_DOCUMENT_REQUIRED,
  },
  {
    title: "RTA Office Address",
    subtitle: "License Services",
    description:
      "Locate nearby RTA offices along with their contact numbers and office hours.",
    image: "/assets/ic_rta/rta-office-address.svg",
    number: "02",
    route: APP_ROUTES.RTA_OFFICE_ADDRESS,
  },
  {
    title: "RTA Code of India",
    subtitle: "Code Details",
    description:
      "Browse the full list of RTO codes categorized state-wise across India.",
    image: "/assets/ic_rta/rta-code.svg",
    number: "03",
    route: APP_ROUTES.RTA_CODE_OF_INDIA,
  },
  {
    title: "Fancy Number Fees",
    subtitle: "Vehicle Numbering",
    description:
      "Check the fee structure and process to apply for a fancy or VIP vehicle number.",
    image: "/assets/ic_rta/fancy-number.svg",
    number: "04",
    route: APP_ROUTES.RTA_FANCY_NUMBER_FEES,
  },
  {
    title: "HSRP No Plate Charges",
    subtitle: "Number Plate",
    description:
      "Get details about charges and requirements for High Security Registration Plates (HSRP).",
    image: "/assets/ic_rta/nnumber-plate.svg",
    number: "05",
    route: APP_ROUTES.RTA_HSRP_PLATE_CHARGES,
  },
  {
    title: "Check Challan",
    subtitle: "Vehicle Fines",
    description:
      "Easily check any pending challans or fines issued on your vehicle by traffic police.",
    image: "/assets/ic_rta/challan.svg",
    number: "06",
    openInNewTab: true,
    route: APP_ROUTES.RTA_CHECK_CHALLAN,
  },
];
