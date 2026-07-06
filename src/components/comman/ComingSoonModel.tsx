// components/comman/ComingSoonModal.tsx
"use client";
import React from "react";
import Image from "next/image";

type ComingSoonModalProps = {
  show: boolean;
  closeModal: () => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  imageSrc?: string; // optional override for image
  imageAlt?: string;
};

const ComingSoonModal: React.FC<ComingSoonModalProps> = ({
  show,
  closeModal,
  title = (
    <>
      Want <span className="text-primary">Early Access?</span>
    </>
  ),
  description = (
    <>
      We’re launching soon. Stay tuned for early access to <b>Used Vehicles</b>.
    </>
  ),
  imageSrc = "/assets/images/ic_home/comingsoon.png",
  imageAlt = "Coming Soon",
}) => {
  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={closeModal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="coming-soon-title"
    >
      <div
        className="bg-white max-w-3xl w-full rounded-xl overflow-hidden relative flex flex-col md:flex-row shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={closeModal}
          aria-label="Close modal"
          className="absolute top-3 right-3 text-gray-500 hover:text-black text-2xl z-10"
        >
          &times;
        </button>

        {/* Left content */}
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-center items-center text-center">
          <h3
            id="coming-soon-title"
            className="text-2xl font-bold mb-3 text-black"
          >
            {title}
          </h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>

        {/* Right image (responsive) */}
        <div className="relative w-full md:w-1/2 h-[200px] md:h-auto">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </div>
  );
};

export default ComingSoonModal;
