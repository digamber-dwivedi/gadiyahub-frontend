"use client";

import React from "react";

const ModalBody: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className=" sm:p-4 p-2">{children}</div>;
};

export default ModalBody;
