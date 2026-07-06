import { useState } from "react";
import { FaGlobe } from "react-icons/fa";

export default function LanguageButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="p-2 rounded-full hover:bg-gray-100 transition"
      aria-label="Change language"
    >
      <FaGlobe size={18} />
    </button>
  );
}
