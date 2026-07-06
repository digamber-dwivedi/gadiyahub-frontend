import AppImage from "@/components/comman/AppImage";
import React from "react";

interface FormSectionWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export default function FormSectionWrapper({
  children,
  className,
}: FormSectionWrapperProps) {
  return (
    <div className={`relative overflow-hidden  ${className}`}>
      {/* BACKGROUND IMAGE */}
      <div className="absolute h-[400px] w-[370px] rotate-[-5deg]  top-[-20px] right-0 opacity-60 pointer-events-none max-md:hidden">
        <AppImage
          src="/assets/ic_sell/form_bg_image.png"
          alt="form bg"
          fill
          wrapperClassName="h-full w-full"
          className="object-contain"
        />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 sm:px-2 px-1">{children}</div>
    </div>
  );
}
