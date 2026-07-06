"use client";
import { ImageWrapper } from "@/components/comman";
import { RippleButton } from "@/components/ui/button";
import { HelpCardProps } from "@/types";
import React from "react";

const HelpCard: React.FC<HelpCardProps> = ({
  icon,
  alt,
  contact,
  description,
  buttonColor,
  backgroundImage,
  link,
  buttonText,
}) => {
  return (
    <div
      className={`p-5 bg-no-repeat [background-size:100%_100%] place-items-center place-content-center flex flex-col overflow-hidden rounded-lg w-full h-full`}
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {icon && (
        <div className="relative w-24 h-22">
          <ImageWrapper src={icon} alt={alt} fill className="object-contain" />
        </div>
      )}
      <p className="text-center text-primary font-semibold mt-4">{contact}</p>
      <p className="text-primary text-center text-sm mt-3">{description}</p>
      <a href={link} target="_blank" rel="noopener noreferrer">
        <RippleButton
          children={buttonText}
          className={`rounded-3xl mt-4 ${buttonColor} border-0`}
        />
      </a>
    </div>
  );
};

export default HelpCard;
