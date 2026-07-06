"use client";
import React, { useState } from "react";
import { SectionWrapper } from "@/components/comman";
import SkeletonSlide from "./SkeletonSlide";
import ImageSection from "./ImageSection";
import ImageModal from "./ImageModal";
import { ImageItem, ImageType, VehicleImgProps } from "./type";
import Link from "next/link";
import { IoIosArrowDroprightCircle } from "react-icons/io";

const VehicleImage: React.FC<VehicleImgProps> = ({
  exteriorImages = [],
  interiorImages = [],
  name,
  isLoading = false,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeType, setActiveType] = useState<ImageType>("exterior");

  const handleImageClick = (index: number, type: ImageType) => {
    setActiveIndex(index);
    setActiveType(type);
    setIsModalOpen(true);
  };

  const exImages = Array.isArray(exteriorImages) ? exteriorImages : [];
  const inImages = Array.isArray(interiorImages) ? interiorImages : [];

  const showExteriorSection = isLoading || exImages.length > 0;
  const showInteriorSection = isLoading || inImages.length > 0;

  const activeImages = activeType === "exterior" ? exImages : inImages;
  const showAnySection = showExteriorSection || showInteriorSection;

  return (
    <SectionWrapper className="sm:mt-8 mt-5 sm:!p-5 border border-gray-200 bg-white rounded-xl shadow-sm">
      <h2 className="sm:text-2xl text-lg font-semibold">
        <span className="text-primary">{name}</span> Images
      </h2>

      {!showAnySection && !isLoading && (
        <p className="text-gray-500 text-sm text-center my-4">
          No images available.
        </p>
      )}

      {/* Exterior */}
      {showExteriorSection && (
        <>
          <p className="text-sm text-primary mt-3 mb-2 border-b pb-2 border-gray-300 font-semibold">
            Exterior Images
          </p>

          {isLoading ? (
            <div className="flex gap-3 overflow-x-auto mb-4">
              {[...Array(6)].map((_, i) => (
                <SkeletonSlide key={`exterior-skel-${i}`} />
              ))}
            </div>
          ) : exImages.length > 0 ? (
            <ImageSection
              images={exImages}
              sizes="(max-width: 640px) 150px, (max-width: 1024px) 200px, 200px"
              type="exterior"
              onImageClick={handleImageClick}
            />
          ) : (
            <p className="text-gray-500 text-sm text-center my-4">
              No exterior images available.
            </p>
          )}

          <Link href="/" className="w-full flex justify-end mt-5">
            <button className="text-primary text-sm font-semibold leading-[150%] cursor-pointer inline-flex items-center gap-2">
              View All Exterior Images
              <IoIosArrowDroprightCircle className="text-primary w-4 h-4" />
            </button>
          </Link>
        </>
      )}

      {/* Interior */}
      {showInteriorSection && (
        <>
          <p className="text-sm text-primary mt-5 mb-2 border-b pb-2 border-gray-300 font-semibold">
            Interior Images
          </p>

          {isLoading ? (
            <div className="flex gap-3 overflow-x-auto mb-4">
              {[...Array(6)].map((_, i) => (
                <SkeletonSlide key={`interior-skel-${i}`} />
              ))}
            </div>
          ) : inImages.length > 0 ? (
            <ImageSection
              images={inImages}
              type="interior"
              sizes="(max-width: 640px) 150px, (max-width: 1024px) 200px, 200px"
              onImageClick={handleImageClick}
            />
          ) : (
            <p className="text-gray-500 text-sm text-center my-4">
              No interior images available.
            </p>
          )}

          <Link href="/" className="w-full flex justify-end mt-5">
            <button className="text-primary text-sm font-semibold leading-[150%] cursor-pointer inline-flex items-center gap-2">
              View All Interior Images
              <IoIosArrowDroprightCircle className="text-primary w-4 h-4" />
            </button>
          </Link>
        </>
      )}

      {/* <ImageModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        images={activeImages}
        activeIndex={activeIndex}
      /> */}
    </SectionWrapper>
  );
};

export default VehicleImage;

// "use client";
// import React, { useState } from "react";
// import { SectionWrapper } from "@/components/comman";
// import SkeletonSlide from "./SkeletonSlide";
// import ImageSection from "./ImageSection";
// import ImageModal from "./ImageModal";
// import { ImageType, VehicleImgProps } from "./type";
// type ImageItem = {
//   imagePath: string;
//   altText?: string | null;
// };

// const VehicleImage: React.FC<VehicleImgProps> = ({
//   exteriorImages?: ImageItem[],
//   interiorImages?: ImageItem[],
//   name,
//   isLoading = false,
// }) => {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [activeType, setActiveType] = useState<ImageType>("exterior");

//   const handleImageClick = (index: number, type: ImageType) => {
//     setActiveIndex(index);
//     setActiveType(type);
//     setIsModalOpen(true);
//   };

//   // defensive defaults
//   const exImages = Array.isArray(exteriorImages) ? exteriorImages : [];
//   const inImages = Array.isArray(interiorImages) ? interiorImages : [];

//   // decide which sections should render
//   const showExteriorSection = isLoading || exImages.length > 0;
//   const showInteriorSection = isLoading || inImages.length > 0;

//   // images to pass to modal depend on activeType; fallback to empty array
//   const activeImages = activeType === "exterior" ? exImages : inImages;

//   // If neither section should render and not loading, optionally show a single message
//   const showAnySection = showExteriorSection || showInteriorSection;

//   return (
//     <SectionWrapper className="sm:mt-8 mt-5 sm:!p-5 border border-gray-200 bg-white rounded-xl shadow-sm">
//       <h2 className="sm:text-2xl text-lg font-semibold">
//         <span className="text-primary">{name}</span> Images
//       </h2>

//       {/* If nothing to show and not loading, show a small fallback message */}
//       {!showAnySection && !isLoading && (
//         <p className="text-gray-500 text-sm text-center my-4">
//           No images available.
//         </p>
//       )}

//       {/* Exterior */}
//       {showExteriorSection && (
//         <>
//           <p className="text-sm text-primary mt-3 mb-2 border-b pb-2 border-gray-300 font-semibold">
//             Exterior Images
//           </p>

//           {isLoading ? (
//             <div className="flex gap-3 overflow-x-auto mb-4">
//               {[...Array(6)].map((_, i) => (
//                 <SkeletonSlide key={`exterior-skel-${i}`} />
//               ))}
//             </div>
//           ) : exImages.length > 0 ? (
//             <ImageSection
//               images={exImages}
//               alt="Car Exterior Image"
//               sizes="(max-width: 640px) 100px, (max-width: 1024px) 130px, 130px"
//               type="exterior"
//               onImageClick={handleImageClick}
//             />
//           ) : (
//             // if loading is false and this section was shown only because of loading previously,
//             // we can skip the "no images" line or show a subtle message:
//             <p className="text-gray-500 text-sm text-center my-4">
//               No exterior images available.
//             </p>
//           )}
//         </>
//       )}

//       {/* Interior */}
//       {showInteriorSection && (
//         <>
//           <p className="text-sm text-primary mt-5 mb-2 border-b pb-2 border-gray-300 font-semibold">
//             Interior Images
//           </p>

//           {isLoading ? (
//             <div className="flex gap-3 overflow-x-auto mb-4">
//               {[...Array(6)].map((_, i) => (
//                 <SkeletonSlide key={`interior-skel-${i}`} />
//               ))}
//             </div>
//           ) : inImages.length > 0 ? (
//             <ImageSection
//               images={inImages}
//               alt="Car Interior Image"
//               type="interior"
//               sizes="(max-width: 640px) 100px, (max-width: 1024px) 130px, 130px"
//               onImageClick={handleImageClick}
//             />
//           ) : (
//             <p className="text-gray-500 text-sm text-center my-4">
//               No interior images available.
//             </p>
//           )}
//         </>
//       )}

//       {/* Modal */}
//       <ImageModal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         images={activeImages}
//         activeIndex={activeIndex}
//       />
//     </SectionWrapper>
//   );
// };

// export default VehicleImage;
