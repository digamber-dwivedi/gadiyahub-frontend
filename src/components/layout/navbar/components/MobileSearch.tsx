"use client";
import React from "react";
import SearchBar from "./SearchBar";
import { SearchType } from "../type";

const MobileSearch: React.FC<{
  value: string;
  onChange: (v: string) => void;
  typeValue: SearchType;
  onTypeChange: (t: SearchType) => void;
  onSearch: (e: React.FormEvent) => void;
}> = (props) => {
  return (
    <SearchBar
      {...props}
      className="flex sm:hidden mt-2"
      placeholder="Search…"
    />
  );
};

export default MobileSearch;
