"use client";

import { SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import { CiCamera } from "react-icons/ci";
import { FcOk } from "react-icons/fc";
import { RxCross2 } from "react-icons/rx";

const photoTips = [
  "Use clear, well-lit photos.",
  "Avoid blurry or low-resolution images.",
  "Ensure the vehicle is fully visible.",
  "Avoid background distractions.",
  "Upload both exterior and interior shots.",
];

const sampleGroups = [
  {
    title: "Exterior Images",
    subtitle: "Example",
    images: [
      { src: "/new-car.png", label: "Front Side View" },
      { src: "/used-car.png", label: "Right Side front View" },
      { src: "/new-car.png", label: "Left Side front View" },
      { src: "/used-car.png", label: "Left Side back View" },
      { src: "/new-car.png", label: "Right Side back View" },
      { src: "/used-car.png", label: "Back Side" },
    ],
  },
  {
    title: "Interior Images",
    subtitle: "Example",
    images: [
      { src: "/new-car.png", label: "Interior View" },
      { src: "/used-car.png", label: "Interior Dashboard View" },
      { src: "/new-car.png", label: "Interior Seat Cover" },
      { src: "/new-car.png", label: "Tyre Front Right Side" },
    ],
  },
  {
    title: "Engine & Apron View",
    subtitle: "Example",
    images: [
      { src: "/used-car.png", label: "Engine" },
      { src: "/new-car.png", label: "Apron Right Side View" },
      { src: "/used-car.png", label: "Apron Left Side View" },
    ],
  },
  {
    title: "Tyre Images",
    subtitle: "Example",
    images: [
      { src: "/used-car.png", label: "Tyre Front Left Side" },
      { src: "/new-car.png", label: "Tyre Rear Right Side" },
      { src: "/used-car.png", label: "Tyre Rear Left Side" },
    ],
  },
];

type Props = {
  onClose?: () => void;
};

export default function SamplePhotoUpload({ onClose }: Props) {
  return (
    <dialog className="modal modal-open">
      <div className="modal-box max-w-6xl w-full h-[100vh] overflow-y-auto rounded-none relative p-2 bg-white">
        {/* Close Button */}
        <button
          className="absolute top-4 right-4 z-10 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
          onClick={onClose}
        >
          <RxCross2 size={20} />
        </button>

        {/* Content */}
        <SectionWrapper>
          <h3 className="text-[20px] font-extrabold text-primary relative inline-block">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              <CiCamera /> Sample Photo Upload
            </span>
            <span className="block h-1 w-20 bg-primary mt-2 rounded-full"></span>
          </h3>

          <ul className="pl-5 space-y-2 mb-8 mt-4 text-gray-700">
            {photoTips.map((tip, idx) => (
              <li
                key={idx}
                className="text-base sm:text-lg inline-flex gap-2 items-center"
              >
                <FcOk /> {tip}
              </li>
            ))}
          </ul>

          {sampleGroups.map((group, idx) => (
            <div key={idx} className="mb-8">
              <SectionHeading title={group.title} subtitle={group.subtitle} />
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
                {group.images.map((img, index) => (
                  <div
                    key={index}
                    className="relative shadow-sm rounded-xl overflow-hidden max-sm:h-[120px] w-full border border-gray-300"
                  >
                    <img
                      src={img.src}
                      alt="Sample"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-2 py-0.5 rounded-full shadow-sm">
                      {img.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </SectionWrapper>
      </div>
    </dialog>
  );
}
