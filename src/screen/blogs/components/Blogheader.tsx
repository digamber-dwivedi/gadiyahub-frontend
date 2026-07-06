"use client";
import React, { useState, useEffect, useRef } from "react";
import { SectionWrapper } from "@/components/comman";
import { FaSearch, FaGlobe, FaChevronDown, FaCheck } from "react-icons/fa";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

interface BlogheaderProps {
  bgImage: string;
  customClass?: string;
  onSearch?: (params: { ContentLang: string; SearchTerm: string }) => void;
}

const Blogheader: React.FC<BlogheaderProps> = ({ bgImage, onSearch, customClass }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [searchTerm, setSearchTerm] = useState("");
  const [language, setLanguage] = useState("hi");
  const [isFocused, setIsFocused] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState(""); // 👈 Error message state

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Static languages (for now)
  const languageOptions = [
    { code: "en", label: "English" },
    { code: "hi", label: "हिंदी" },
  ];

  // ✅ Sync URL params on mount
  useEffect(() => {
    const lang = searchParams.get("ContentLang") ?? "hi";
    const term = searchParams.get("SearchTerm") ?? "";
    setLanguage(lang);
    setSearchTerm(term);
  }, [searchParams]);

  // ✅ Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Handle search click or Enter key
  const handleSearch = () => {
      if (!onSearch) return;
    if (!searchTerm.trim()) {
      setErrorMsg("Please enter a keyword to search 🚗");
      return;
    }

    setErrorMsg(""); // clear old message

    const params = { ContentLang: language, SearchTerm: searchTerm.trim() };
    const query = new URLSearchParams(params as any).toString();

    if (pathname !== "/allVehicle-blogs/blog-list") {
      router.push(`/allVehicle-blogs/blog-list?${query}`);
    } else {
      onSearch(params);
      router.replace(`/allVehicle-blogs/blog-list?${query}`);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  const getSelectedLanguageLabel = () =>
    languageOptions.find((opt) => opt.code === language)?.label || "Select Language";

  return (
    <SectionWrapper
      className={`!my-0 bg-cover bg-center bg-no-repeat min-h-[60vh] sm:min-h-[80vh] rounded-b-3xl flex flex-col items-center justify-center relative overflow-hidden ${customClass || ""}`}
      style={bgImage ? { backgroundImage: `url(${bgImage})` } : {}}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50"></div>

      <div className="max-w-4xl w-full text-center relative z-10 px-4 sm:px-6">
        <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          Discover Your Next{" "}
          <span className="text-transparent bg-gradient-to-r from-primary to-secondary bg-clip-text">
            Vehicle
          </span>
        </h1>

        <p className="text-white/90 text-lg md:text-xl lg:text-2xl font-light mb-8 max-w-3xl mx-auto leading-relaxed">
          Get detailed reviews, comparisons and the latest news from the automotive world
        </p>

        {/* Search Section */}
        <div
          className={`bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 md:p-8 mt-8 transition-all duration-300 ${
            isFocused ? "shadow-2xl shadow-primary/20 border-white/30" : "shadow-lg"
          }`}
        >
          <div className="flex flex-col sm:flex-row gap-4 items-stretch">
            {/* 🌐 Language Dropdown */}
            <div className="relative flex-0" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="min-w-[150px] h-14 pl-12 pr-4 rounded-xl bg-white/95 border border-gray-200 text-gray-700 focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 flex items-center justify-between cursor-pointer shadow-sm hover:bg-white hover:border-gray-300 group"
              >
                <div className="flex items-center gap-3">
                  <div className="absolute left-3 text-gray-400 group-hover:text-primary transition-colors duration-200">
                    <FaGlobe className="text-lg" />
                  </div>
                  <span className="text-left truncate">{getSelectedLanguageLabel()}</span>
                </div>
                <FaChevronDown
                  className={`text-gray-400 transition-transform duration-200 ${
                    isDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isDropdownOpen && (
                <div className="absolute z-50 w-full mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden">
                  <div className="max-h-60 overflow-y-auto custom-scrollbar">
                    {languageOptions.map((item) => (
                      <button
                        key={item.code}
                        onClick={() => {
                          setLanguage(item.code);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-150 flex items-center justify-between ${
                          language === item.code ? "bg-blue-50 text-primary" : "text-gray-700"
                        }`}
                      >
                        <span className="font-medium">{item.label}</span>
                        {language === item.code && <FaCheck className="text-primary text-sm" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 🔍 Search Input */}
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search for reviews, news, comparisons..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={handleKeyPress}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className="w-full h-14 px-5 rounded-xl bg-white/95 border border-gray-200 text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 shadow-sm hover:bg-white hover:border-gray-300"
              />
              {errorMsg && (
                <p className="text-red-500 text-sm mt-2 absolute left-2 bottom-[-28px]">
                  {errorMsg}
                </p>
              )}
            </div>

            {/* 🔍 Search Button */}
            <button
              onClick={handleSearch}
              className="h-14 bg-gradient-to-r from-primary to-primary/90 text-white px-8 rounded-xl font-semibold flex items-center justify-center gap-3 hover:from-primary/90 hover:to-primary transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-primary/25 min-w-[140px] group"
            >
              <FaSearch className="transition-transform duration-200 group-hover:scale-110" />
              Search
            </button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
export default Blogheader