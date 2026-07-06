"use client";

import { FiBriefcase, FiPhone, FiMail, FiShield } from "react-icons/fi";
import InfoItem from "./InfoItem";

const DealerProfileCard = ({ dealer }: { dealer: any }) => {
  if (!dealer) {
    return <p className="text-sm text-gray-500">Dealer profile not found.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <InfoItem
        label="Display Name"
        value={dealer.displayName}
        icon={FiBriefcase}
      />
      <InfoItem
        label="Company Name"
        value={dealer.companyName}
        icon={FiBriefcase}
      />
      <InfoItem label="Phone" value={dealer.phone} icon={FiPhone} />
      <InfoItem label="Email" value={dealer.email} icon={FiMail} />
      <InfoItem label="Status" value={dealer.status} icon={FiShield} />
      <InfoItem
        label="Premium Dealer"
        value={dealer.isPremium ? "Yes" : "No"}
        icon={FiShield}
      />
    </div>
  );
};

export default DealerProfileCard;
