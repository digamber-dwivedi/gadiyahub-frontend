import { FaTaxi } from "react-icons/fa";
import { NavMainItem, SecondaryNavButton } from "../types";
import { APP_ROUTES } from "./appRoutes";
import { AiFillSafetyCertificate } from "react-icons/ai";
import { IoPersonSharp } from "react-icons/io5";
import { RiMoneyRupeeCircleFill } from "react-icons/ri";
import { FaCodeCompare } from "react-icons/fa6";
export const NAV_MAIN: NavMainItem[] = [
  {
    type: "dropdown",
    label: "New Vehicles",
    items: [
      {
        label: "Explore New Vehicles",
        href: `${APP_ROUTES.NEW_VEHICLES_FILTER}?category=Cars`,
      },
      { label: "Brands", href: `${APP_ROUTES.BRAND("cars")}` },
       { label: "Dealer Point", href: APP_ROUTES.DEALER_LOCATOR },
      { label: "Vehicle Insurance", href: APP_ROUTES.VEHICLE_INSURANCE },
      { label: "Vehicle Loan", href: APP_ROUTES.VEHICLE_LOAN },
    ],
  },
  {
    type: "dropdown",
    label: "Used Vehicles",
    items: [
      { label: "Explore Used Vehicles", href: APP_ROUTES.USED_VEHICLES },
      // { label: "Bank-kit Vehicle", href: ""},
      { label: "Nearest Vehicle", href: APP_ROUTES.USED_VEHICLES },
      { label: "Sell Your Vehicle", href: APP_ROUTES.SELL_VEHICLE },
    ],
  },
  {
    type: "dropdown",
    label: "Electric Vehicles",
    items: [
      {
        label: "EV Two Wheelers",
        href: `${APP_ROUTES.ELECTRIC_VEHICLES_FILTER}?category=${"E-Scooter"}`,
      },
      {
        label: "EV Three Wheelers",
        href: `${APP_ROUTES.ELECTRIC_VEHICLES_FILTER}?category=${"E-Rickshaw"}`,
      },
      {
        label: "EV Four Wheelers",
        href: `${
          APP_ROUTES.ELECTRIC_VEHICLES_FILTER
        }?category=${"Electric Cars"}`,
      },
      /*   {
        label: "EV Buses",
        href: `${
          APP_ROUTES.ELECTRIC_VEHICLES_FILTER
        }?category=${"Electric Bus"}`,
      },
      {
        label: "EV Tractor",
        href: `${
          APP_ROUTES.ELECTRIC_VEHICLES_FILTER
        }?category=${"Electric Tractor"}`,
      },
      {
        label: "EV Commercial",
        href: `${
          APP_ROUTES.ELECTRIC_VEHICLES_FILTER
        }?category=${"Electric Commercial Vehicle"}`,
      },
        */
    ],
  },
  // {
  //   type: "link",
  //   icon: CustomCarIcon,
  //   label: "Sell Vehicle",
  //   href: APP_ROUTES.SELL_VEHICLE,
  // },
  {
    type: "link",
    icon: FaCodeCompare,
    label: "Comparisons",
    href: APP_ROUTES.COMPARISON,
  },
  // {
  //   type: "link",
  //   icon: BsJournalText,
  //   label: "Blogs",
  //   href: APP_ROUTES.blogs,
  // },
];

export const SECONDARY_NAV_BUTTONS: SecondaryNavButton[] = [
  // {
  //   icon: FaTrafficLight,
  //   label: "Traffic Rules",
  //   href: APP_ROUTES.TRAFFIC_RULES,
  // },

  // {
  //   icon: IoPersonSharp,
  //   label: "Dealer Point",
  //   href: APP_ROUTES.DEALER_LOCATOR,
  // },
  {
    icon: RiMoneyRupeeCircleFill,
    label: "Vehicle Loan Guide",
    href: APP_ROUTES.VEHICLE_LOAN,
  },
  {
    icon: FaTaxi,
    label: "RTA Information",
    href: APP_ROUTES.RTA_INFORMATION,
  },
  {
    icon: AiFillSafetyCertificate,
    label: "Important of Insurance",
    href: APP_ROUTES.VEHICLE_INSURANCE,
  },
  {
    icon: IoPersonSharp,
    label: "Be Expert Buyer",
    href: APP_ROUTES.NEWVEHICLEGUIDE,
  },
];
