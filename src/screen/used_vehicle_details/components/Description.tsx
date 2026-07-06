"use client";
import React, { useEffect, useRef, useState } from "react";

export default function Description({ description }: { description?: string }) {
  const [showMore, setShowMore] = useState(false);
  const [showToggle, setShowToggle] = useState(false);
  const descRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (descRef.current) {
      const computedStyles = getComputedStyle(descRef.current);
      const lineHeight = parseFloat(computedStyles.lineHeight);
      const maxClampHeight = lineHeight * 3;
      setShowToggle(descRef.current.scrollHeight > maxClampHeight);
    }
  }, [description]);

  return (
    <div className="sm:text-sm sm:my-3 mb-2">
      <p className="text-primary font-bold text-sm pb-2">Descriptions -</p>
      <p
        ref={descRef}
        className={`transition-all duration-300 text-base ${showMore ? "" : "line-clamp-2"}`}
        dangerouslySetInnerHTML={{ __html: description || "" }}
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
}
