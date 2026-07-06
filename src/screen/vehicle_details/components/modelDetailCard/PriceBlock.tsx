"use client";
import React from "react";
import { RiEdit2Fill } from "react-icons/ri";
import { formatPrice } from "@/shared/utils/FormatPrice";
import SkeletonLine from "./SkeletonLine";
import Link from "next/link";

type PriceBlockProps = {
  isLoading?: boolean;
  minimumPrice?: number | null;
  maximumPrice?: number | null;
  id: number;
  keyParam?: string;
  selectedStateName?: string | null;
  onOpenStateModal?: () => void;
};

const PriceBlock: React.FC<PriceBlockProps> = ({
  isLoading = false,
  minimumPrice,
  maximumPrice,
  id,
  keyParam = "",
  selectedStateName,
  onOpenStateModal,
}) => {
  const hasRange = !!(minimumPrice && maximumPrice);

  return (
    <section aria-labelledby="price-heading" className="mt-3">
      {isLoading ? (
        <div className="animate-pulse space-y-3">
          <SkeletonLine cls="h-8 w-1/2" />
          <SkeletonLine cls="h-4 w-3/4" />
        </div>
      ) : hasRange ? (
        <div className="relative bg-gradient-to-r from-white via-primary/10 to-white border border-primary/10 rounded-2xl p-4 shadow-sm">
          {/* Top row: price + CTA */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3
                id="price-heading"
                className="text-sm font-medium text-gray-600"
              >
                Estimated On-Road
              </h3>
              <p className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-primary">
                ₹ {formatPrice(minimumPrice as number)}
                <span className="mx-2 text-base font-medium text-gray-500">
                  —
                </span>
                ₹ {formatPrice(maximumPrice as number)}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Typical price range — actual price may vary
              </p>
            </div>
          </div>

          {/* Bottom row: meta line */}
          <div className="mt-3 flex items-center justify-between text-xs text-gray-600">
            <div>
              <span>Ex-showroom price in</span>
              <button
                type="button"
                onClick={onOpenStateModal}
                className="ml-2 inline-flex items-center gap-1 text-primary font-semibold underline decoration-1 hover:opacity-90 focus:outline-none"
                aria-label="Change state for ex-showroom price"
              >
                {selectedStateName || "New Delhi"}
                <RiEdit2Fill className="inline" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="rounded-full bg-primary/10 text-primary px-2 py-1 text-xs font-semibold">
                ₹{" "}
                {formatPrice(
                  ((minimumPrice as number) + (maximumPrice as number)) / 2,
                )}
              </span>
              <span className="text-xs text-gray-500">
                Typical on-road estimate
              </span>
            </div>
          </div>

          {/* Decorative shine */}
          <span className="pointer-events-none absolute -left-20 top-0 w-40 h-full transform rotate-6 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        </div>
      ) : (
        <div className="flex items-start gap-3">
          <button
            onClick={() => onOpenStateModal && onOpenStateModal()}
            className="text-primary underline font-bold hover:opacity-90"
            aria-label="Ask for price"
          >
            Ask for Price
          </button>

          {/* subtle helper text */}
          <p className="text-xs text-gray-500">
            We'll reach out with a tailored quote for this model.
          </p>
        </div>
      )}
    </section>
  );
};

export default PriceBlock;
