import React, { useImperativeHandle, forwardRef, useState } from "react";
import Image from "next/image";

export type EarlyAccessModalHandle = {
  openModal: () => void;
};

const EarlyAccessModal = forwardRef<EarlyAccessModalHandle>((_, ref) => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  useImperativeHandle(ref, () => ({
    openModal,
  }));

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 top-0 w-full h-full z-50 flex items-center justify-center"
      style={{ backgroundColor: "#000000a3" }}
      onClick={closeModal}
    >
      <div
        className="bg-white max-w-3xl w-full mx-3 rounded-xl overflow-hidden relative flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-white cursor-pointer text-2xl z-10"
          onClick={closeModal}
        >
          &times;
        </button>

        {/* Left Content */}
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-center items-center text-center">
          <h3 className="text-2xl font-bold mb-3 text-black">
            Want <span className="text-primary">Early Access?</span>
          </h3>
          <p className="text-sm text-gray-600">
            We’re launching soon. Stay tuned for early access to{" "}
            <b>Bankkit Vehicles</b>.
          </p>
        </div>

        {/* Right Image */}
        <div className="relative w-full md:w-1/2 h-60 md:h-auto">
          <Image
            src="/assets/images/ic_home/comingsoon.png"
            alt="Coming Soon"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>
      </div>
    </div>
  );
});

export default EarlyAccessModal;
