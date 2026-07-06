import { APP_ROUTES } from "@/shared/constants";
import { ColorOption, ImageItem } from "@/types";

export type Thumb = {
  src: string;
  label: string;
  links: string;
  categoryName?: string;
  tab: "exterior" | "interior" | "colors" | "view360";
};

export const generateThumbs = (
  exteriorImages: ImageItem[],
  interiorImages: ImageItem[],
  colorImages: ColorOption[],
  show360View: boolean,
  slug: string,
  categoryName: string
): Thumb[] => {
  const totalImages = exteriorImages.length + interiorImages.length;

  const safeSlug = slug ?? "";

  return [
    totalImages > 0 && {
      src: exteriorImages[0]?.imagePath || "/no-image1.jpg",
      label: `${totalImages} + Images`,
      links: `${APP_ROUTES.NEW_VEHICLE_MODEL_IMAGES(
        categoryName || "",
        safeSlug
      )}?tab=exterior`,
      tab: "exterior",
    },
    colorImages.length > 0 && {
      src: colorImages[0]?.imagePath || "/no-image1.jpg",
      label: `${colorImages.length} + Colors`,
      links: `${APP_ROUTES.NEW_VEHICLE_MODEL_IMAGES(
        categoryName || "",
        safeSlug
      )}?tab=colors`,
      tab: "colors",
    },

    ...(show360View
      ? [
          {
            src: exteriorImages[0]?.imagePath || "/no-image1.jpg",
            label: "360° Views",
            links: `${APP_ROUTES.NEW_VEHICLE_MODEL_IMAGES(
              categoryName || "",
              safeSlug
            )}?tab=view360`,
            tab: "view360",
          },
        ]
      : []),
    {
      src: exteriorImages[0]?.imagePath || "/no-image1.jpg",
      label: "Be Expert Buyer",
      links: APP_ROUTES.NEWVEHICLEGUIDE,
      tab: "exterior", // required field fix
    },
  ].filter(Boolean) as Thumb[];
};




// import { APP_ROUTES } from "@/shared/constants";
// import { ColorOption } from "@/types";

// export type Thumb = {
//   src: string;
//   label: string;
//   links: string;
//   categoryName?: string;
//   tab: "exterior" | "interior" | "colors" | "view360";
// };

// export const generateThumbs = (
//   exteriorImages: string[],
//   interiorImages: string[],
//   colorImages: ColorOption[],
//   show360View: boolean,
//   slug: string,
//   categoryName: string
// ): Thumb[] => {
//   const totalImages = exteriorImages.length + interiorImages.length;

//   const safeSlug = slug ?? "";

//   return [
//     totalImages > 0 && {
//       src: exteriorImages[0] || "/no-image1.jpg",
//       label: `${totalImages} + Images`,
//       links: `${APP_ROUTES.NEW_VEHICLE_MODEL_IMAGES(
//         categoryName || "",
//         safeSlug
//       )}?tab=exterior`,
//       tab: "exterior",
//     },
//     colorImages.length > 0 && {
//       src: exteriorImages[0] || "/no-image1.jpg",
//       label: `${colorImages.length} + Colors`,
//       links: `${APP_ROUTES.NEW_VEHICLE_MODEL_IMAGES(
//         categoryName || "",
//         safeSlug
//       )}?tab=colors`,
//       tab: "colors",
//     },

//     ...(show360View
//       ? [
//           {
//             src: exteriorImages[0] || "/no-image1.jpg",
//             label: "360° Views",
//             links: `${APP_ROUTES.NEW_VEHICLE_MODEL_IMAGES(
//               categoryName || "",
//               safeSlug
//             )}?tab=view360`,
//             tab: "view360",
//           },
//         ]
//       : []),
//     {
//       src: exteriorImages[0] || "/no-image1.jpg",
//       label: "Be Expert Buyer",
//       links: APP_ROUTES.NEWVEHICLEGUIDE,
//     },
//   ].filter(Boolean) as Thumb[];
// };
