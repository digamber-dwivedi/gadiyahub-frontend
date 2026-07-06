import { SectionWrapper } from "@/components/comman";

const RTOList = ({ state, selectedRTOs, onSelect }: any) => {
  return (
    <SectionWrapper className="!bg-white !border-0">
      <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-primary mb-2">
        RTO Code of {state}
      </h3>
      <p className="text-gray-600 mb-6">
        Find the complete list of RTO codes with city-wise details and office
        information.
      </p>

      <div className="grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-4">
        {selectedRTOs.map((rto: any) => (
          <div
            key={rto.code}
            className="flex max-sm:flex-col gap-2 items-center justify-between bg-white border border-[#E5E7EB] rounded-md sm:rounded-full shadow-sm px-3 sm:px-4 py-2 sm:py-0 cursor-pointer hover:bg-blue-50"
            onClick={() => onSelect(rto)}
          >
            <span className=" sm:w-20 sm:h-15 max-sm:text-sm sm:-translate-x-4 bg-primary text-white font-semibold rounded-full px-2 py-2 text-center place-content-center place-items-center">
              {rto.code}
            </span>
            <span className="text-primary font-medium truncate max-sm:text-xs">
              {rto.city}
            </span>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default RTOList;
