import { FaSearch } from "react-icons/fa";
import {  RTOFiltersProps } from "../../type";

const RTOFilters: React.FC<RTOFiltersProps> = ({
  state,
  code,
  setState,
  setCode,
  selectedRTOs,
  rtoData,
  onSearch,
}) => {
  return (
    <div className="gap-3 bg-white inline-flex items-center sm:px-4 p-3 rounded-full border border-[#BCD9FF]">
      {/* Code Dropdown */}
      <div className="border-r border-[#EAEAEB] pr-3">
        <label className="text-sm text-[#9498A4] font-semibold max-sm:hidden">
          Select RTO Code
        </label>
        <select
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="select !shadow-none !border-0 !outline-0 w-full text-primary text-sm sm:text-base font-bold"
        >
          <option value="">Search by Code</option>
          {selectedRTOs.map((rto) => (
            <option key={rto.code} value={rto.code}>
              {rto.code}
            </option>
          ))}
        </select>
      </div>

      {/* State Dropdown */}
      <div>
        <label className="text-sm text-[#9498A4] font-semibold max-sm:hidden">
          Select State
        </label>
        <select
          value={state}
          onChange={(e) => setState(e.target.value)}
          className="select !shadow-none !border-0 !outline-0 w-full text-primary text-sm sm:text-base font-bold"
        >
          <option value="">Search by State</option>
          {Object.keys(rtoData).map((stateName) => (
            <option key={stateName} value={stateName}>
              {stateName}
            </option>
          ))}
        </select>
      </div>

      {/* Search Btn */}
      <button onClick={onSearch} className="btn btn-primary rounded-full !p-5 h-8 sm:h-14">
        <FaSearch />
      </button>
    </div>
  );
};

export default RTOFilters;
