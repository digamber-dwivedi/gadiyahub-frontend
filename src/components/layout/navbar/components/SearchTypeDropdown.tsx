import { useEffect, useMemo, useRef, useState } from "react";

const SearchTypeDropdown: React.FC<{
  selected: "new" | "used" | "electric";
  onSelect: (val: "new" | "used" | "electric") => void;
}> = ({ selected, onSelect }) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const options = useMemo(
    () => ["new", "used", "electric"] as ("new" | "used" | "electric")[],
    []
  );
  const labels = useMemo(
    () => ({ new: "New", used: "Used", electric: "Electric" } as const),
    []
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative text-xs lg:text-sm ">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center justify-between bg-white rounded-tl-2xl rounded-bl-2xl text-[16px] text-gray-800 border-r border-gray-300 px-3 py-[7px] min-w-[70px] lg:min-w-[90px] capitalize"
      >
        {labels[selected]}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-3 h-3 ml-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute left-0 mt-1 bg-white border border-gray-200 shadow-md rounded w-32 z-[1000]"
        >
          {options.map((option) => (
            <li key={option}>
              <button
                type="button"
                role="option"
                aria-selected={selected === option}
                onClick={() => {
                  onSelect(option);
                  setOpen(false);
                }}
                className={`block px-3 py-1 w-full text-sm capitalize text-left hover:bg-gray-100 ${
                  selected === option ? "font-semibold text-primary" : ""
                }`}
              >
                {labels[option]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchTypeDropdown