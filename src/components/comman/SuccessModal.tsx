'use client';
import React from "react";
import Link from "next/link";

interface SuccessModalProps {
  isOpen?: boolean;
  title: string;
  message: string;
  icon?: string; // Optional icon
  buttonText?: string;
  buttonLink?: string;
  onClick?: () => void;
  showButton?: boolean;
}

const SuccessModal: React.FC<SuccessModalProps> = ({
  isOpen = true,
  title,
  message,
  icon,
  buttonText = "Continue",
  buttonLink,
  onClick,
  showButton = true,
}) => {
  if (!isOpen) return null;

  return (
    <dialog open className="modal">
      <div className="modal-box text-center">
        <h3 className="font-bold text-2xl text-green-600">
          {icon && <span>{icon} </span>}
          {title}
        </h3>
        <p className="py-4 text-gray-700">{message}</p>

        {showButton && (
          <div className="mt-4">
            {buttonLink ? (
              <Link href={buttonLink} className="btn btn-primary w-full">
                {buttonText}
              </Link>
            ) : (
              <button onClick={onClick} className="btn btn-primary w-full">
                {buttonText}
              </button>
            )}
          </div>
        )}
      </div>
    </dialog>
  );
};

export default SuccessModal;
