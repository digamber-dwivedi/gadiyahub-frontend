"use client";
import { useState } from "react";

type Props = {
  heading: string;
  desc: string;
  limit?: number;
};

const CommonHeadingDescription = ({ heading, desc, limit = 120 }: Props) => {
  const [expanded, setExpanded] = useState(false);

  const isLong = desc.length > limit;
  const text = expanded || !isLong ? desc : `${desc.slice(0, limit)}...`;

  return (
    <>
      {/* heading, text */}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold leading-[150%]">
        {heading}
      </h2>

      <p className="text-sm leading-[150%] sm:text-base text-[#6C6354]">
        {text}{" "}
        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="underline font-semibold ml-1 cursor-pointer"
          >
            {expanded ? "less" : "more"}
          </button>
        )}
      </p>
    </>
  );
};

export default CommonHeadingDescription;
