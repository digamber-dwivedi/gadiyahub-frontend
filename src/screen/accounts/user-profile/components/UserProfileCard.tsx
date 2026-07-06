"use client";

import React from "react";
import { FiUser, FiPhone, FiMail, FiCalendar } from "react-icons/fi";
import { HiOutlineIdentification } from "react-icons/hi";
import InfoItem from "./InfoItem";
import { formatDateString } from "@/shared/utils";

type Props = {
  user?: any;
  phone?: string;
  email?: string;
  roleName?: string;
  isLoading?: boolean;
};

const UserProfileInfo: React.FC<Props> = ({
  user,
  phone,
  email,
  roleName,
  isLoading = false,
}) => {
  const fullName =
    `${user?.firstName || ""} ${user?.lastName || ""}`.trim() || "-";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <InfoItem
        label="Full Name"
        value={fullName}
        icon={FiUser}
        isLoading={isLoading}
      />
      <InfoItem
        label="Mobile Number"
        value={phone}
        icon={FiPhone}
        isLoading={isLoading}
      />
      <InfoItem
        label="Email Address"
        value={email}
        icon={FiMail}
        isLoading={isLoading}
      />
      <InfoItem
        label="Date of Birth"
        value={formatDateString(user?.dob) || "-"}
        icon={FiCalendar}
        isLoading={isLoading}
      />
      <InfoItem
        label="Gender"
        value={user?.gender}
        icon={HiOutlineIdentification}
        isLoading={isLoading}
      />
      <InfoItem
        label="Role"
        value={roleName}
        icon={HiOutlineIdentification}
        isLoading={isLoading}
      />
    </div>
  );
};

export default UserProfileInfo;
