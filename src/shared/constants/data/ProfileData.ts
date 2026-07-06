// shared/ProfileData.ts
import { NavLink } from "@/types";
import {
  FaCarSide,
  FaCog,
  FaComments,
  FaFileContract,
  FaHeart,
  FaLifeRing,
  FaQuestionCircle,
  FaShieldAlt,
  FaUser,
} from "react-icons/fa";
import { APP_ROUTES } from "../appRoutes";

export const ProfileData: NavLink[] = [
  {
    label: "My Profile",
    icon: FaUser,
    keys: "profile",
    path: APP_ROUTES.PROFILE,
  },
  {
    label: "Vehicle List",
    icon: FaCarSide,
    keys: "vehicle-list",
    path: APP_ROUTES.VEHICLE_LIST,
  },
  {
    label: "Chat",
    icon: FaComments,
    keys: "chat",
    sub: [
      { label: "Buyer Chat", path: APP_ROUTES.BUYER_CHAT_LIST },
      { label: "Seller Chat", path: APP_ROUTES.SELLER_CHAT_LIST },
    ],
  },
  {
    label: "Settings",
    icon: FaCog,
    keys: "settings",
    sub: [
      { label: "Change Password", path: APP_ROUTES.CHANGE_PASSWORD },
      { label: "Delete Account", path: APP_ROUTES.DELETE_ACCOUNT },
    ],
  },
  {
    label: "Wishlist",
    icon: FaHeart,
    keys: "wishlist",
    path: APP_ROUTES.WISHLIST,
  },
  {
    label: "Faq ?",
    icon: FaQuestionCircle,
    path: APP_ROUTES.FAQ,
  },
  {
    label: "Help Center",
    icon: FaLifeRing,
    path: APP_ROUTES.HELP_CENTER,
  },
  {
    label: "Privacy Policy",
    icon: FaShieldAlt,
    path: APP_ROUTES.PRIVACY_POLICY,
  },
  {
    label: "Terms & Conditions",
    icon: FaFileContract,
    path: APP_ROUTES.TERMS_CONDITIONS,
  },
];
