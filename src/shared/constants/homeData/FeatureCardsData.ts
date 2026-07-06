import { APP_ROUTES } from "../appRoutes";

export interface FeatureCardProps {
  title: string;
  image: string;
  className?: string;
  link: string;
  content: string;
}

export const featureCardsData: FeatureCardProps[] = [
  {
    title: "Nearest Vehicles",
    content: "Find vehicles available near your location and grab the best deals. Quick, easy search to choose the right vehicle for you.",
    image: "",
    // link: APP_ROUTES.USED_VEHICLES,
    link : "#"
  },
  {
    title: "Post Your Requirement",
    content: "Share your vehicle requirement and get instant offers from our network. Fast, simple, and completely free to post.",
    image: "",
    link: APP_ROUTES.POST_REQUIREMENT,
  },
  {
    title: "Vehicle Loan Guide",
    content: "Own your dream vehicle with low interest rates and easy EMI options. Apply for New & Used vehicle loan today and drive away stress-free.",
    image: "",
    link: APP_ROUTES.VEHICLE_LOAN,
  },
  {
    title: "Vehicle Insurance",
    content: "Protect your new or used vehicle with the best coverage. Compare top insurance plans and buy instantly for complete peace of mind.",
    image: "",
    link: APP_ROUTES.VEHICLE_INSURANCE,
  },
];
