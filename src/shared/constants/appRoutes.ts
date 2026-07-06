import { buildVariantComparisonPath } from "../utils/seoPathGenerator";
import { slugify } from "../utils/slugFormat";

export const APP_ROUTES = {
  // ✅ New Vehicle Details
  NEW_VEHICLES: "/new-vehicles",
  NEW_VEHICLES_FILTER: "/new-vehicles/filter",
 NEW_VEHICLE_BRAND_PAGE: (
    category: string,
    brand: string
  ) => `/${slugify(category)}/${(brand)}`,
  NEW_VEHICLE_MODEL_DETAILS: (category: string, model: string) =>
    `/${slugify(category)}/${model}`,
  NEW_VEHICLE_MODEL_IMAGES: (category: string, model: string) =>
    `/${slugify(category)}/${model}/images`,
  NEW_VEHICLE_MODEL_VARIANTS: (category: string, model: string) =>
    `/${slugify(category)}/${model}/variants`,
  
  
  NEW_VEHICLE_VARIANT_DETAILS: (
    category: string,
    model: string,
    variant: string,
  ) => `/${slugify(category)}/${model}/${variant}`,
  ON_ROAD_PRICE: (category: string, model: string) =>
    `/${slugify(category)}/${model}/on-road-price`,
  EMI_CALCULATOR: (category: string, model: string) =>
    `/${slugify(category)}/${model}/emi-calculator`,
  COMPARE: (category: string, slugs: (string | null)[]) =>
    `/${slugify(category)}/compare/${buildVariantComparisonPath(slugs)}`,

  ELECTRIC_VEHICLES: "/electric-vehicles",
  ELECTRIC_VEHICLES_FILTER: "/electric-vehicles/filter",

  // ✅ Vehicle Listings
  USED_VEHICLES: "/used-vehicle",
  ELECTRIC_VEHICLE: "/electric-vehicle",

  // ✅ Brand Page
  BRAND: (category: string) => `/${slugify(category)}`,

  // ✅ Informational Pages
  VEHICLE_INSURANCE: "/vehicle-insurance",
  NEWVEHICLEGUIDE: "/new-vehicle-guide",
  VEHICLE_LOAN: "/vehicle-loan",

  RTA_INFORMATION: "/rta-information",
  // 🔗 Sub Pages under RTA
  RTA_DOCUMENT_REQUIRED: "/rta-information/documents-required",
  RTA_OFFICE_ADDRESS: "/rta-information/office-address",
  RTA_CODE_OF_INDIA: "/rta-information/rto-codes",
  RTA_FANCY_NUMBER_FEES: "/rta-information/fancy-number-fees",
  RTA_HSRP_PLATE_CHARGES: "/rta-information/hsrp-plate-charges",
  RTA_CHECK_CHALLAN: "https://echallan.parivahan.gov.in/index/accused-challan",

  POST_REQUIREMENT: "/post-your-requirement",

  // ✅ Newly Added Pages
  TRAFFIC_RULES: "/traffic-rules",
  DEALER_LOCATOR: "/dealers-point",
  SELL_VEHICLE: "/sell-vehicle",
  BANKIT_VEHICLE: "/bank-kit-vehicle",
  COMPARISON: "/compare",

  blogs: "/allVehicle-blogs",

  // used vehicle detail
  USED_VEHICLE_DETAIL: (id: number | string) => `/used-vehicle/${id}/details`,
  USED_VEHICLE_DETAIL_IMAGES: (id: number | string) =>
    `/used-vehicle/${id}/images`,

  // account
  EDIT_POSTED_VEHICLE: (id: number | string) =>
    `/account/vehicle-list/edit-posted-vehicle/${id}`,
  VEHICLE_LIST: "/account/vehicle-list",
  CHAT: "/account/chat",
  BUYER_CHAT_LIST: "/account/buyer-chat-list",
  SELLER_CHAT_LIST: "/account/seller-char-list",
  ACCOUNT: "/account",
  PROFILE: "/account/profile",
  CHANGE_PASSWORD: "/account/change-password",
  DELETE_ACCOUNT: "/account/delete-account",
  WISHLIST: "/account/wishlist",
  HELP_CENTER: "/help-center",
  PRIVACY_POLICY: "/privacy-policy",
  TERMS_CONDITIONS: "/terms-conditions",

  FAQ: "/faq",
  // auth
  LOGIN: "/login",
};
