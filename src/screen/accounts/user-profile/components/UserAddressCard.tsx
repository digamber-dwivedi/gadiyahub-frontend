"use client";

import React from "react";
import { FiMapPin, FiHome, FiHash } from "react-icons/fi";
import InfoItem from "./InfoItem";
import EmptyAddressCard from "./EmptyAddressCard";
import { UserAddress } from "@/api-client/accoount/user/types";

type Props = {
  address?: UserAddress;
  isLoading?: boolean;
  handleAddressClick?: () => void;
};

const UserAddressInfo: React.FC<Props> = ({
  address,
  isLoading = false,
  handleAddressClick,
}) => {
  if (!address && !isLoading) {
    return <EmptyAddressCard onAdd={handleAddressClick} />;
  }

  const { addressLine1, addressLine2, pincode, location } = address || {};

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <InfoItem
        label="State"
        value={location?.state}
        icon={FiMapPin}
        isLoading={isLoading}
      />
      <InfoItem
        label="District"
        value={location?.district}
        icon={FiMapPin}
        isLoading={isLoading}
      />
      <InfoItem
        label="City"
        value={location?.city}
        icon={FiMapPin}
        isLoading={isLoading}
      />

      <InfoItem
        label="Address Line 1"
        value={addressLine1}
        icon={FiHome}
        isLoading={isLoading}
      />
      <InfoItem
        label="Address Line 2"
        value={addressLine2}
        icon={FiHome}
        isLoading={isLoading}
      />
      <InfoItem
        label="Pincode"
        value={pincode}
        icon={FiHash}
        isLoading={isLoading}
      />
    </div>
  );
};

export default UserAddressInfo;
