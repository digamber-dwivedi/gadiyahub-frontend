"use client";

import React from "react";
import { FiCheckCircle } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { SectionCard } from "../components/ui/SectionCard";
import { HiArrowNarrowRight } from "react-icons/hi";

/* ======================
   TYPES
====================== */
type Role = {
  id: "visitor" | "dealer" | "seller";
  title: string;
  description: string;
  features: string[];
  highlight?: boolean;
  ctaText: string;
  comingSoon?: boolean;
};

/* ======================
   ROLES DATA
====================== */
const roles: Role[] = [
  {
    id: "visitor",
    title: "Visitor",
    description:
      "For users who want to explore vehicles, compare options, and plan before making a purchase.",
    features: [
      "Browse new & used vehicles",
      "Compare models & prices",
      "Check on-road price by city",
      "Save vehicles to wishlist",
      "Read reviews & specifications",
    ],
    ctaText: "Current Default Role",
  },
  {
    id: "dealer",
    title: "Dealer",
    description:
      "For individual dealers and showrooms to list vehicles, manage leads, and grow their business.",
    features: [
      "Create dealer profile",
      "Post & manage vehicle listings",
      "Receive verified customer leads",
      "Dealer verification badge",
      "Priority search visibility",
      "Lead management dashboard",
    ],
    highlight: true,
    ctaText: "Upgrade to Dealer",
  },
  {
    id: "seller",
    title: "Seller / Business",
    description:
      "For large dealerships and businesses to manage showrooms, teams, and overall operations.",
    features: [
      "Multiple showroom management",
      "Unlimited vehicle listings",
      "Advanced analytics & reports",
      "Staff & team access control",
      "Centralized lead management",
      "Dedicated business support",
    ],
    ctaText: "Coming Soon",
    comingSoon: true,
  },
];

export default function UpgradeRole() {
  const router = useRouter();

  const handleContinue = (roleId: Role["id"]) => {
    if (roleId === "dealer") router.push("/account/upgrade-role/dealer");
    if (roleId === "seller") router.push("/account/upgrade-role/seller");
  };

  return (
    <SectionCard>
      <div className="max-w-7xl mx-auto px-4 py-7">
        {/* HEADER */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Choose Your Account Role
          </h2>
          <p className="mt-2 text-gray-500 max-w-xl mx-auto text-sm">
            Upgrade your role to unlock more features and grow your business.
          </p>
        </div>

        {/* ROLE CARDS */}
        <div className="grid gap-5 md:grid-cols-3">
          {roles.map((role) => {
            const isVisitor = role.id === "visitor";
            const isComingSoon = role.comingSoon;

            return (
              <div
                key={role.id}
                className={`relative rounded-lg p-4 transition-all ring bg-white
                  ${
                    role.highlight && !isVisitor
                      ? "ring-primary"
                      : "ring-gray-200"
                  }
                  ${isComingSoon ? "opacity-70" : "hover:shadow-lg"}
                `}
              >
                {/* BADGES */}
                {role.highlight && !isVisitor && !isComingSoon && (
                  <span className="absolute -top-3 right-6 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-white shadow">
                    Recommended
                  </span>
                )}

                {isComingSoon && (
                  <span className="absolute -top-3 right-6 rounded-full bg-gray-800 px-4 py-1 text-xs font-semibold text-white shadow">
                    Coming Soon
                  </span>
                )}

                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    {role.description}
                  </p>
                </div>

                {/* CTA */}
                <button
                  disabled={isVisitor || isComingSoon}
                  onClick={() => !isComingSoon && handleContinue(role.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 py-1.5 
                    ${
                      isVisitor || isComingSoon
                        ? "btn btn-disabled"
                        : "btn btn-primary"
                    }
                  `}
                >
                  {role.ctaText}
                  {!isVisitor && !isComingSoon && (
                    <HiArrowNarrowRight size={16} />
                  )}
                </button>

                {/* FEATURES */}
                <ul className="mt-7 space-y-3 text-sm text-gray-600">
                  {role.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <FiCheckCircle className="h-5 w-5 text-primary mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* COMING SOON NOTE */}
                {isComingSoon && (
                  <p className="mt-4 text-xs text-gray-500">
                    This role will be available in a future update.
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* FOOTER */}
        <p className="mt-14 text-center text-sm text-gray-500">
          Dealer & Seller roles require verification before activation.
        </p>
      </div>
    </SectionCard>
  );
}
