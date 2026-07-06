"use client";
import React from "react";
import { FaSearch } from "react-icons/fa";
import SearchTypeDropdown from "./SearchTypeDropdown";
import { SearchType } from "../type";

interface Props {
  value: string;
  onChange: (v: string) => void;
  typeValue: SearchType;
  onTypeChange: (t: SearchType) => void;
  onSearch: (e: React.FormEvent) => void;
  className?: string;
  placeholder?: string;
}

const SearchBar: React.FC<Props> = ({
  value,
  onChange,
  typeValue,
  onTypeChange,
  onSearch,
  className = "sm:flex hidden",
  placeholder = "Search…",
}) => {
  return (
    <form
      className={`${className} border border-gray-200 h-fit rounded-full bg-white shadow px-1 place-items-center`}
      onSubmit={onSearch}
      role="search"
      aria-label="Search vehicles"
    >
      <SearchTypeDropdown selected={typeValue} onSelect={onTypeChange} />
      <label className="input bg-white input-gray p-1 !outline-0 border-0 w-full">
        <input
          type="search"
          placeholder={placeholder}
          required
          className="grow bg-white"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Search query"
        />
      </label>
      <button
        type="submit"
        className="btn btn-ghost btn-sm py-2 bg-transparent border-0 px-3 h-full"
        aria-label="Search"
      >
        <FaSearch />
      </button>
    </form>
  );
};

export default SearchBar;
