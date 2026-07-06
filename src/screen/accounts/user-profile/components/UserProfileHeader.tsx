"use client";

import React from "react";
import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { MEDIA_BASE } from "@/shared/constants";
import { SectionCard } from "../../components/ui/SectionCard";
import Link from "next/link";

type Props = {
  user?: any;
  roleName?: string;
  isLoading?: boolean;
};

const UserProfileOverview: React.FC<Props> = ({
  user,
  roleName,
  isLoading = false,
}) => {
  if (isLoading) {
    return (
      <div className="flex items-center gap-4 rounded-lg border border-gray-200 bg-white p-4">
        <div className="h-16 w-16 rounded-full bg-gray-200 animate-pulse" />
        <div className="space-y-2 flex-1">
          <div className="h-4 w-40 bg-gray-200 rounded animate-pulse" />
          <div className="h-3 w-24 bg-gray-200 rounded animate-pulse" />
        </div>
      </div>
    );
  }

  const fullName = `${user?.firstName || ""} ${user?.lastName || ""}`.trim();

  return (
    <SectionCard>
      {/* LEFT : PROFILE */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          {/* AVATAR */}
          <div className="flex items-center justify-center h-16 w-16 overflow-hidden rounded-full bg-gray-100 border border-gray-200">
            <Image
              src={
                user?.profilePic
                  ? `${MEDIA_BASE.ACCOUNT}${user?.profilePic}`
                  : "/avatar.png"
              }
              alt="Profile"
              width={64}
              className="object-cover w-full h-full"
              height={64}
            />
          </div>

          <div>
            <p className="text-base font-semibold text-gray-900">
              {fullName || "-"}
            </p>
            <p className="text-sm text-gray-500">{roleName || "-"}</p>
          </div>
        </div>

        {roleName === "Visitor" && (
          <Link
            href="/account/upgrade-role"
            className="btn btn-primary btn-outline btn-sm max-sm:mt-2"
          >
            Upgrade Role
            <FiArrowUpRight size={16} />
          </Link>
        )}
      </div>
    </SectionCard>
  );
};

export default UserProfileOverview;
