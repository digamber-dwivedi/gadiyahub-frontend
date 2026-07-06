"use client";
import React, { useState, useRef, useEffect } from "react";

type Props = { description?: string };

const Description: React.FC<Props> = ({ description = "" }) => {
  const [showMore, setShowMore] = useState(false);
  const [showToggle, setShowToggle] = useState(false);
  const descRef = useRef<HTMLParagraphElement>(null);

  const checkHeight = () => {
    if (descRef.current) {
      const computedStyles = getComputedStyle(descRef.current);
      const lineHeight = parseFloat(computedStyles.lineHeight);
      const maxClampHeight = lineHeight * 2; // ✅ दो lines का height
      setShowToggle(descRef.current.scrollHeight > maxClampHeight);
    }
  };

  useEffect(() => {
    checkHeight();
    window.addEventListener("resize", checkHeight); // ✅ resize पर भी check
    return () => {
      window.removeEventListener("resize", checkHeight);
    };
  }, [description]);

  return (
    <div className="sm:text-sm sm:my-3 mb-2">
      <p className="text-primary font-bold text-sm pb-1">Descriptions -</p>
      <p
        ref={descRef}
        className={`transition-all duration-300 text-sm ${
          showMore ? "" : "line-clamp-2"
        }`}
        dangerouslySetInnerHTML={{ __html: description }}
      />
      {showToggle && (
        <button
          className="text-primary font-medium mt-1 text-sm hover:underline"
          onClick={() => setShowMore((prev) => !prev)}
        >
          {showMore ? "Show less" : "Show more"}
        </button>
      )}
    </div>
  );
};

export default Description;
