import React from "react";

interface StarRatingProps {
  score: number;
  size?: "sm" | "md" | "lg";
}

const StarRating: React.FC<StarRatingProps> = ({ score, size = "md" }) => {
  const starSize = size === "sm" ? 12 : size === "lg" ? 22 : 16;

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => {
        const filled = score >= i;
        const partial = !filled && score > i - 1;
        const fillPercent = partial ? (score - (i - 1)) * 100 : 0;

        return (
          <div
            key={i}
            className="relative inline-block"
            style={{ width: starSize, height: starSize }}
          >
            <svg
              width={starSize}
              height={starSize}
              viewBox="0 0 20 20"
              className="absolute top-0 left-0"
            >
              <polygon
                points="10,1 12.9,7 19.5,7.6 14.5,12 16.2,18.5 10,15 3.8,18.5 5.5,12 0.5,7.6 7.1,7"
                fill="#e0e0e0"
              />
            </svg>
            <svg
              width={starSize}
              height={starSize}
              viewBox="0 0 20 20"
              className="absolute top-0 left-0"
              style={{
                clipPath: filled
                  ? "none"
                  : partial
                    ? `inset(0 ${100 - fillPercent}% 0 0)`
                    : "inset(0 100% 0 0)",
              }}
            >
              <polygon
                points="10,1 12.9,7 19.5,7.6 14.5,12 16.2,18.5 10,15 3.8,18.5 5.5,12 0.5,7.6 7.1,7"
                fill="#f59e0b"
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
};

export default StarRating;
