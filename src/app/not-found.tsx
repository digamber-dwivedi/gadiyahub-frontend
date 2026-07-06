"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { FaCarSide, FaBolt } from "react-icons/fa";
import { DiGitCompare } from "react-icons/di";

export default function NotFound() {
  const router = useRouter();

  const quickLinks = [
    {
      label: "New Vehicles",
      icon: FaCarSide,
      href: "/new-vehicle?category=Cars",
    },
    {
      label: "EV Vehicles",
      icon: FaBolt,
      href: "/electric-vehicle?category=Electric+Cars",
    },
    {
      label: "Compare Vehicles",
      icon: DiGitCompare,
      href: "/compare",
    },
  ];

  return (
    <main className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 text-center bg-white overflow-hidden">
      {/* Very faint giant 404 background */}
      <h1 className="pointer-events-none select-none absolute text-[50vw] lg:text-[25vw] font-extrabold text-gray-100 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        404
      </h1>

      {/* Small title */}
      <p className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-2 relative z-10">
        404 — Page Not Found
      </p>

      {/* Main message */}
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 max-w-2xl leading-normal relative z-10">
        Sorry, the page you&apos;re looking for isn’t available or may have been
        moved.
      </h2>

      <p className="mt-3 text-sm md:text-base text-gray-500 max-w-xl relative z-10">
        It might have been removed, renamed, or is temporarily unavailable. In
        the meantime, you can continue exploring GadiyaHub from these options:
      </p>

      <div className="mt-10 grid grid-cols-3 gap-2 max-w-xs sm:max-w-3xl w-full relative z-10">
        {quickLinks.map(({ label, icon: Icon, href }) => (
          <button
            key={label}
            onClick={() => router.push(href)}
            className="cursor-pointer group flex flex-col items-center justify-center gap-2 
      rounded-lg bg-white border border-gray-200 
      shadow-sm px-2 py-4 
      transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            <div
              className="flex items-center justify-center h-10 w-10 
        rounded-full bg-gray-50 
        group-hover:bg-primary/10 transition-all"
            >
              <Icon className="text-primary text-lg" />
            </div>

            <span className="text-[11px] sm:text-sm font-semibold text-gray-700 group-hover:text-primary transition-colors leading-tight">
              {label}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-10 relative z-10">
        <button
          onClick={() => router.push("/")}
          className="btn btn-outline btn-primary"
        >
          Go Back to Homepage
        </button>
      </div>
    </main>
  );
}
