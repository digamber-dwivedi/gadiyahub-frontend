"use client";

import React from "react";
import { RiCloseLine } from "react-icons/ri";
import { useModal } from "./ModalMain";

type Props = {
  title: string;
};

const ModalHeader: React.FC<Props> = ({ title }) => {
  const { onHide } = useModal();

  return (
    <div className="flex items-center justify-between border-b border-gray-200 sm:p-3 p-2 bg-primary rounded-t-md">
      <h5 className="text-lg text-white font-semibold">{title}</h5>
      <button
        onClick={onHide}
        className="text-black hover:text-red-500 cursor-pointer bg-white rounded-full p-1"
      >
        <RiCloseLine size={20} />
      </button>
    </div>
  );
};

export default ModalHeader;
