// import { RxCross2 } from "react-icons/rx";
// import FilterSidebar from "@/components/ui/collase/FilterCollapse";

// interface FilterPanelProps {
//   filters: any[];
//   isOpen: boolean;
//   onClose: () => void;
//   onSelectionChange: (selection: any) => void;
//   priceRangeLimits: [number, number];
//   defaultSelected?: Record<string, string[]>;
// }

// const FilterPanel = ({
//   filters,
//   isOpen,
//   onClose,
//   onSelectionChange,
//   priceRangeLimits,
//   defaultSelected,
// }: FilterPanelProps) => (
//   <>
//     {isOpen && (
//       <div
//         onClick={onClose}
//         className="fixed inset-0 bg-black/30 z-50 xl:hidden"
//       />
//     )}
//     <div
//       className={`fixed top-0 right-0 h-full max-xl:z-50 bg-white shadow-lg transition-transform duration-300 ease-in-out sm:w-100 w-75 ${
//         isOpen ? "translate-x-0" : "translate-x-120"
//       } xl:sticky xl:translate-x-0 xl:w-1/4`}
//     >
//       <div className="xl:hidden flex justify-end absolute -left-10 top-3">
//         <button
//           onClick={onClose}
//           className="btn bg-white border border-primary text-black btn-sm"
//         >
//           <RxCross2 />
//         </button>
//       </div>

//       <FilterSidebar
//         filters={filters}
//         defaultSelected={defaultSelected}
//         onSelectionChange={onSelectionChange}
//         priceRangeLimits={priceRangeLimits} // dynamic from props
//         kmRangeLimits={[0, 200000]}
//         yearRangeLimits={[2000, 2025]}
//         isNewVehicle={true}
//       />
//     </div>
//   </>
// );

// export default FilterPanel;

import { RxCross2 } from "react-icons/rx";
import FiltersSidebar from "./FiltersSidebar";
import { FiltersSideProps } from "../type";

const FilterPanel = ({
  isOpen,
  onClose,
  filters,
  setFilters,
  priceDraft,
  setPriceDraft,
  categories,
  subcategories,
  brands,
  clearAll,
  handleSliderRelease,
}: FiltersSideProps & {
  priceDraft: [number, number];
  setPriceDraft: React.Dispatch<React.SetStateAction<[number, number]>>;
  handleSliderRelease: () => void;
}) => (
  <>
    {isOpen && (
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/30 z-50 xl:hidden"
      />
    )}
    <div
      className={`fixed top-0 right-0 h-full max-xl:z-50 bg-gray-50 transition-transform duration-300 ease-in-out sm:w-100 p-4 w-75 ${
        isOpen ? "translate-x-0" : "translate-x-120"
      } xl:sticky xl:translate-x-0 xl:w-1/4`}
    >
      <div className="xl:hidden flex justify-end absolute -left-10 top-3">
        <button
          onClick={onClose}
          className="btn bg-white border border-primary text-black btn-sm"
        >
          <RxCross2 />
        </button>
      </div>
      <FiltersSidebar
        filters={filters}
        setFilters={setFilters}
        priceDraft={priceDraft}
        setPriceDraft={setPriceDraft}
        categories={categories}
        subcategories={subcategories}
        brands={brands}
        clearAll={clearAll}
        handleSliderRelease={handleSliderRelease}
      />
    </div>
  </>
);

export default FilterPanel;
