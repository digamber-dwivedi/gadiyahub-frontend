"use client";

import React from "react";

type InfoItemProps = {
  label?: string;
  value?: string | number | React.ReactNode;
  icon?: React.ElementType;
  isLoading?: boolean;
};

const InfoItem: React.FC<InfoItemProps> = ({
  label,
  value,
  icon: Icon,
  isLoading = false,
}) => {
  if (isLoading) {
    return (
      <div className="flex items-start gap-3 rounded-lg px-3 py-2 bg-gray-50 animate-pulse">
        <div className="w-9 h-9 rounded-lg bg-gray-200 flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-24 rounded bg-gray-200" />
          <div className="h-4 w-40 rounded bg-gray-300" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 rounded-lg px-3 py-2 bg-gray-50">
      {Icon && (
        <div className="flex items-center justify-center w-9 h-9 min-w-9 min-h-9 rounded-lg bg-primary/10 text-primary">
          <Icon size={18} />
        </div>
      )}

      <div className="min-w-0">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          {label}
        </p>
        <p className="text-sm font-medium text-gray-900 line-clamp-2 break-words">
          {value || "-"}
        </p>
      </div>
    </div>
  );
};

export default InfoItem;
