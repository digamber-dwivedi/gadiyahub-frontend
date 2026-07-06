"use client";
import Link from "next/link";
import React from "react";

type NavButtonProps = {
  label: string;
  href?: string;
  className?: string;
  color?: "primary" | "white";
};

const NavButton: React.FC<NavButtonProps> = ({
  label,
  href = "#",
  className = "",
  color = "primary",
}) => {
  const textColor =
    color === "white"
      ? "text-white hover:text-white"
      : "text-gray-800 hover:text-primary ";

  const underlineColor = color === "white" ? "bg-white" : "bg-primary ";

  return (
    // li containing this link should be role="none" (set where you map)
    <Link
      href={href}
      role="menuitem" // important for menubar children
      className={`relative truncate inline-flex py-0 my-1 text-xs xl:text-[16px] group transition-colors duration-300 bg-transparent hover:bg-transparent focus:bg-transparent active:bg-transparent ${textColor} ${className}`}
    >
      <span className="relative z-10">{label}</span>
      <span
        aria-hidden
        className={`absolute left-0 bottom-0 h-[2px] w-0 ${underlineColor} transition-all duration-300 group-hover:w-full`}
      />
    </Link>
  );
};

export default NavButton;
