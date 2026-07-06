"use client";

import React from "react";

const ModalFooter: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex justify-end gap-2 px-5 py-4 border-t">{children}</div>
  );
};

export default ModalFooter;
