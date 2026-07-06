"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type ModalContextType = {
  onHide: () => void;
};

const ModalContext = createContext<ModalContextType | null>(null);

export const useModal = () => {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("Modal sub-components must be used inside <Modal />");
  }
  return ctx;
};

type ModalProps = {
  show: boolean;
  onHide: () => void;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  centered?: boolean;
  backdrop?: boolean;
  backdropClose?: boolean;
};

const sizeMap = {
  sm: "max-w-md",
  md: "max-w-2xl",
  lg: "max-w-4xl",
  xl: "max-w-6xl",
};

const Modal: React.FC<ModalProps> = ({
  show,
  onHide,
  children,
  size = "md",
  centered = true,
  backdropClose = true,
  backdrop = true,
}) => {
  const [visible, setVisible] = useState(show);

  /* 🔒 BODY SCROLL LOCK */
  useEffect(() => {
    if (show) {
      document.body.style.overflow = "hidden";
      setVisible(true);
    } else {
      const t = setTimeout(() => setVisible(false), 200);
      document.body.style.overflow = "";
      return () => clearTimeout(t);
    }
  }, [show]);

  /* ⌨️ ESC */
  useEffect(() => {
    if (!show) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onHide();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [show, onHide]);

  if (!visible) return null;

  return (
    <ModalContext.Provider value={{ onHide }}>
      <div className="fixed inset-0 z-50 h-full">
        {/* Backdrop */}
        {backdrop && (
          <div
            onClick={backdropClose ? onHide : undefined}
            className={`
              absolute inset-0
              bg-black/40 backdrop-blur-sm h-full 
              transition-opacity duration-200
              ${show ? "opacity-100" : "opacity-0"}
            `}
          />
        )}

        {/* Wrapper */}
        <div
          className={`relative flex min-h-screen w-full px-4 
            ${centered ? "sm:items-center items-start max-sm:pt-10 justify-center" : "items-start pt-10"}
          `}
        >
          {/* Modal */}
          <div
            className={`
              relative w-full ${sizeMap[size]}
              bg-white rounded-md shadow-xl
              transform transition-all duration-200 ease-out
              ${
                show
                  ? "scale-100 opacity-100 translate-y-0"
                  : "scale-95 opacity-0 translate-y-2"
              }
            `}
          >
            {children}
          </div>
        </div>
      </div>
    </ModalContext.Provider>
  );
};

export default Modal;
