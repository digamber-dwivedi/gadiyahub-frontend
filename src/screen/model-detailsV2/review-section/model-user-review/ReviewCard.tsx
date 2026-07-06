import React, { useState } from "react";
import type { Review } from "./types/ratingTypes";

interface ReviewCardProps {
  review: Review;
}

const ThumbUpIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z" />
    <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
  </svg>
);

const ThumbDownIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3H10z" />
    <path d="M17 2h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17" />
  </svg>
);

const StarIcon = ({ filled }: { filled: boolean }) => (
  <svg width="11" height="11" viewBox="0 0 20 20">
    <polygon
      points="10,1 12.9,7 19.5,7.6 14.5,12 16.2,18.5 10,15 3.8,18.5 5.5,12 0.5,7.6 7.1,7"
      fill={filled ? "#f59e0b" : "#e5e7eb"}
    />
  </svg>
);

const StarRatingSmall = ({ score }: { score: number }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((i) => (
      <StarIcon key={i} filled={score >= i} />
    ))}
  </div>
);

const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  const {
    author,
    date,
    title,
    body,
    helpfulCount,
    likeCount,
    pros = [],
    cons = [],
    ownershipYears,
  } = review;
  const [expanded, setExpanded] = useState(false);
  const [likes, setLikes] = useState(helpfulCount);
  const [dislikes, setDislikes] = useState(likeCount);
  const [voted, setVoted] = useState<"like" | "dislike" | null>(null);

  const handleLike = () => {
    if (voted === "like") {
      setLikes((p) => p - 1);
      setVoted(null);
    } else {
      if (voted === "dislike") setDislikes((p) => p - 1);
      setLikes((p) => p + 1);
      setVoted("like");
    }
  };

  const handleDislike = () => {
    if (voted === "dislike") {
      setDislikes((p) => p - 1);
      setVoted(null);
    } else {
      if (voted === "like") setLikes((p) => p - 1);
      setDislikes((p) => p + 1);
      setVoted("dislike");
    }
  };

  const reviewRating = 3 + (parseInt(review.id) % 3);

  return (
    <div className="border rounded-lg p-3.5 mb-2.5 bg-white border-gray-200 h-[100%] sm:h-full flex flex-col justify-between">
      <div>
        {/* Author Row */}
        <div className="flex items-start gap-2.5 sm:gap-3 mb-3 sm:mb-4">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 border border-gray-200"
            style={{ background: author.avatarColor }}
          >
            <span className="text-[11px] font-bold text-gray-700">
              {author.avatarInitials}
            </span>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[12px] font-bold text-gray-900">
                {author.name}
              </span>
            </div>

            <div className="text-xs text-green-600  mt-0.5">
              Verified Owner • {ownershipYears ?? 1} Year
            </div>
          </div>

          <div className="text-xs text-[#44474A] shrink-0 pt-0.5">{date}</div>
        </div>

        {/* Star Rating */}
        <div className="flex items-center gap-1.5 mb-2">
          <StarRatingSmall score={reviewRating} />
          <span className="text-[10px] font-semibold text-gray-600">
            {reviewRating}.0
          </span>
        </div>

        {/* Title */}
        {title ? (
          <div className="text-base md:text-lg font-semibold text-gray-900">
            {title}
          </div>
        ) : null}

        {/* Body */}
        <p
          className={`text-sm xl:text-[15px] text-gray-500 leading-[140%] ${
            !expanded ? "" : ""
          }`}
        >
          {body}..{" "}
          {body.length > 120 && (
            <span
              onClick={() => setExpanded(!expanded)}
              className="text-primary font-medium cursor-pointer inline-block mt-1"
            >
              {expanded ? "Read Less" : "Read More"}
            </span>
          )}
        </p>

        {/* Pros & Cons */}
        {(pros.length > 0 || cons.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-3 mb-3 mt-4 ">
            {/* Pros */}
            {pros.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {pros.map((item: string, idx: number) => (
                  <span
                    key={idx}
                    className="flex items-center gap-1 text-xs rounded  text-green-700"
                  >
                    <span>✓</span>
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            )}

            {/* Cons */}
            {cons.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {cons.map((item: string, idx: number) => (
                  <span
                    key={idx}
                    className="flex items-center gap-1 text-xs rounded  text-red-700"
                  >
                    <span>✕</span>
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-3 md:pt-4 border-t border-gray-200 border-dashed mt-3 md:mt-4">
        <span className="text-xs text-gray-400">Helpful?</span>

        {/* Like */}
        <button
          onClick={handleLike}
          className={`flex items-center gap-1 border rounded px-2 py-1 text-xs font-medium transition-all
            ${
              voted === "like"
                ? "bg-green-50 border-green-300 text-green-600"
                : "border-gray-200 text-gray-500 hover:bg-gray-50"
            }`}
        >
          <ThumbUpIcon />
          <span>{likes}</span>
        </button>

        {/* Dislike */}
        <button
          onClick={handleDislike}
          className={`flex items-center gap-1 border rounded px-2 py-1 text-xs font-medium transition-all
            ${
              voted === "dislike"
                ? "bg-red-50 border-red-300 text-red-500"
                : "border-gray-200 text-gray-500 hover:bg-gray-50"
            }`}
        >
          <ThumbDownIcon />
          <span>{dislikes}</span>
        </button>
      </div>
    </div>
  );
};

export default ReviewCard;
