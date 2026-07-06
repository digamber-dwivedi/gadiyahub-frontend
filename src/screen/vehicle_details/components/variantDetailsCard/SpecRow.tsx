import React from "react";

const SpecRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between border-b mt-3 border-gray-300 text-gray-600 font-medium sm:font-semibold py-1">
    <p className="text-primary sm:text-sm text-xs">{label}</p>
    <p className="sm:text-sm text-xs">{value}</p>
  </div>
);

export default SpecRow;
