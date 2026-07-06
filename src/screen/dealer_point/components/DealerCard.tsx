import React, { useState } from "react";
import { dealerPointFilterItem } from "@/redux/services/new_vehicle/types";
import { MapModal } from "@/components/comman";

interface DealerCardProps {
  dealer: dealerPointFilterItem;
}

const DealerCard: React.FC<DealerCardProps> = ({ dealer }) => {
  const [isMapOpen, setIsMapOpen] = useState(false);

  return (
    <div className="border border-primary hover:shadow-lg transition-all shadow-sm bg-white sm:p-4 p-3 rounded-xl">
      <h3 className="sm:text-xl text-md font-semibold text-primary">
        {dealer.name}
      </h3>
      <p className="text-sm font-medium text-gray-700 pb-2 border-b border-gray-300 mb-3">
        {dealer.brandName}
      </p>

      <strong className="text-primary text-xs sm:text-sm">Phone Number</strong>
      <p className="text-gray-500 font-semibold sm:text-sm text-xs pt-1 pb-3">
        {dealer.phone || "-"}
      </p>

      <strong className="text-primary text-xs sm:text-sm">Email Address</strong>
      <p className="text-gray-500 font-semibold sm:text-sm text-xs pt-1 pb-3">
        {dealer.email || "-"}
      </p>

      <strong className="text-primary text-xs sm:text-sm">Address</strong>
      <p className="text-gray-500 font-semibold sm:text-sm text-xs pt-1 pb-3">
        {dealer.address}
      </p>

      <div className="card-actions justify-end mt-2">
        <button
          onClick={() => setIsMapOpen(true)}
          className="btn btn-sm btn-primary"
        >
          View Map
        </button>
      </div>

      {/* Map Modal */}
      <MapModal
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
        address={dealer.address || ""}
        latitude={dealer.latitude || ""}
        longitude={dealer.longitude || ""}
      />
    </div>
  );
};

export default DealerCard;
