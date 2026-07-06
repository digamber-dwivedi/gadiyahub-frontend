export interface FilterItem {
  id: number;
  name: string;
}

export interface FilterDropdownProps {
  name: string;
  items: FilterItem[];
  selected?: FilterItem;
  onSelect: (item: FilterItem) => void;
  onClear: () => void;
  dependency?: string;
  open: boolean;
  onToggle: () => void;
}

const FilterDropdown = ({
  name,
  items,
  selected,
  onSelect,
  onClear,
  dependency,
  open,
  onToggle,
}: FilterDropdownProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-primary/20 mb-3">
      {/* Main button */}
      <button
        onClick={onToggle}
        className={`w-full flex justify-between items-center px-4 py-3 text-sm font-semibold text-primary ${
          open ? "border-b-4 border-primary" : ""
        }`}
      >
        {name}
        {selected && (
          <span
            onClick={(e) => {
              e.stopPropagation(); // toggle na ho
              onClear();
            }}
            className="text-xs font-bold text-red-700  mr-1 cursor-pointer hover:underline"
          >
            Clear
          </span>
        )}
      </button>

      {/* Dropdown content */}
      {open && (
        <div className="p-3 max-h-[60vh] space-y-2 overflow-y-auto">
          {dependency ? (
            <p className="text-gray-500 text-sm italic">{dependency}</p>
          ) : (
            <>
              {items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelect(item)}
                  className={`w-full flex items-center gap-2 text-left px-2 py-2 rounded text-sm relative ${
                    selected?.id === item.id
                      ? "bg-blue-50 text-primary border-b-2 border-primary"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selected?.id === item.id}
                    readOnly
                    className="h-4 w-4 text-primary border-gray-300 rounded"
                  />
                  {item.name}
                </button>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default FilterDropdown;
