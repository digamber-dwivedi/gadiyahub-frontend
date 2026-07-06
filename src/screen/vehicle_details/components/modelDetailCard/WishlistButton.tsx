"use client";
import React from "react";
import { IoHeartOutline, IoHeartSharp } from "react-icons/io5";

type Props = {
  liked: boolean;
  onClick: () => void;
};

const WishlistButton: React.FC<Props> = ({ liked, onClick }) => (
  <span onClick={onClick} className="cursor-pointer">
    {liked ? (
      <IoHeartSharp className="sm:text-2xl text-xl text-red-500" />
    ) : (
      <IoHeartOutline className="sm:text-2xl text-xl" />
    )}
  </span>
);

export default WishlistButton;
