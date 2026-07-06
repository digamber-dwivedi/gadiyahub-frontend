"use client";
import React, { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Scroll hone par button show/hide
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 250) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // Top par scroll karna
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top" // ✅ Accessible label added
          className="fixed z-30 bottom-6 cursor-pointer right-6 bg-gradient-to-r from-primary to-secondary animate-bounce text-white p-3 rounded-full shadow-lg hover:bg-gradient-to-l transition-all hover:shadow-[0px_4px_10px_#72632F] duration-300"
        >
          <FaArrowUp aria-hidden="true" />
        </button>
      )}
    </>
  );
};

export default BackToTop;
