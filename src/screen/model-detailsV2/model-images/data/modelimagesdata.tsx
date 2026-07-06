import type {
  GalleryItem,
  VehicleFeature,
  VehicleGalleryData,
} from "../types/Modelimagestypes";

export const galleryData: GalleryItem[] = [
  {
    id: 1,
    title: "Renault Duster Front Right Tier View",
    image: "/assets/images/model_img.png",
    span: "large",
  },
  {
    id: 2,
    title: "Renault Duster Front Bonnet View",
    image: "/assets/images/model_img.png",
  },
  {
    id: 3,
    title: "Renault Duster Left Side View",
    image: "/assets/images/model_img.png",
  },
  {
    id: 4,
    title: "Renault Duster Front Headline View",
    image: "/assets/images/model_img.png",
  },
  {
    id: 5,
    title: "Renault Duster Front Right Tier View",
    image: "/assets/images/model_img.png",
  },
];

export const vehicleFeatures: VehicleFeature[] = [
  {
    id: 1,
    title: "Arrow-head LED Taillamps",
    description:
      "Turn heads wherever you go with the XUV700's striking Arrow-head LED Taillamps.",
    image: "/assets/images/model_img.png",
  },
  {
    id: 2,
    title: "Smart Door Handles",
    description:
      "Access your XUV700 with first-in-class flush-fitted door handles.",
    image: "/assets/images/model_img.png",
  },
  {
    id: 3,
    title: "Ventilated Front Seats",
    description: "Indulge in the ultimate comfort with ventilated front seats.",
    image: "/assets/images/model_img.png",
  },
  {
    id: 4,
    title: "2nd Row Captain Seats",
    description: "Premium captain seats make every passenger feel like a VIP.",
    image: "/assets/images/model_img.png",
  },
];

export const brezzaGallery: VehicleGalleryData = {
  exterior: [
    {
      id: 1,
      image: "/assets/images/model_img.png",
      title: "Dynamic Front Profile",
    },
    {
      id: 2,
      image: "/assets/images/model_img.png",
      title: "Front View",
    },
    {
      id: 3,
      image: "/assets/images/model_img.png",
      title: "Side View",
    },
    {
      id: 4,
      image: "/assets/images/model_img.png",
      title: "Rear View",
    },
    {
      id: 5,
      image: "/assets/images/model_img.png",
      title: "Rear Quarter",
    },
  ],

  interior: [],
  colours: [],
  view360: [],
};
