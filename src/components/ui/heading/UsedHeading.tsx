import React from "react";

const UsedHeading = ({ heading }: { heading: string }) => {
  return (
    <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold">
      {heading}
    </h2>
  );
};

export default UsedHeading;
