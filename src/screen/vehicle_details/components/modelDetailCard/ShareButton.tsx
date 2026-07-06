"use client";
import React from "react";
import { FaShareAlt } from "react-icons/fa";

type Props = { onClick: () => void };

const ShareButton: React.FC<Props> = ({ onClick }) => (
  <FaShareAlt
    onClick={onClick}
    className="cursor-pointer text-xl hover:text-gray-500"
  />
);

export default ShareButton;
