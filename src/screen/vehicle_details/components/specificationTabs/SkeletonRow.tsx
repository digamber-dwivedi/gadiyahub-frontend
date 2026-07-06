import React from "react";

const SkeletonRow = () => (
  <tr>
    <td className="p-4 border-b border-r border-gray-200 w-1/2 align-top">
      <div className="h-4 w-3/4 bg-gray-200 rounded animate-pulse" />
    </td>
    <td className="p-4 border-b border-gray-200 w-1/2 align-top">
      <div className="h-4 w-2/4 bg-gray-200 rounded animate-pulse ml-auto" />
    </td>
  </tr>
);

export default SkeletonRow;
