"use client";

import React, { useState, useMemo } from "react";
import { Modal } from "@/components/modal";
import { IoClose } from "react-icons/io5";
import { LuChevronRight } from "react-icons/lu";
import { IoMdArrowRoundBack } from "react-icons/io";
import PageHeading from "../ui/PageHeading";
import AppImage from "@/components/comman/AppImage";

// ===================== TYPES =====================
interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  list: any[];
  loading?: boolean;
  onSelect: (item: any) => void;
  onBack?: () => void;
  emptyText?: string;
  type?: "list" | "grid";
  selected?: any;
}

// ===================== HEADER =====================
const ModalHeader = ({ title, onClose, onBack }: any) => (
  <div className="sticky top-0 flex justify-between items-center mb-3">
    <div className="flex gap-2">
      {onBack && (
        <button
          onClick={onBack}
          className="flex items-center font-semibold text-primary"
        >
          <IoMdArrowRoundBack className="text-2xl" />
        </button>
      )}
      <PageHeading title={title} />
    </div>

    <IoClose
      onClick={onClose}
      className="sm:text-4xl text-2xl cursor-pointer text-primary hover:text-red-600"
    />
  </div>
);

// ===================== SEARCH =====================
const SearchInput = ({ value, onChange, title }: any) => (
  <div className="sm:mb-5 mb-3">
    <input
      value={value}
      onChange={onChange}
      placeholder={`Search ${title}...`}
      className="w-full max-w-md rounded-lg border border-[#E1E8ED] outline-none bg-white p-3 text-[15px]"
    />
  </div>
);

// ===================== GRID ITEM =====================
const GridItem = ({ item, selected, onSelect }: any) => {
  const isActive = selected?.id === item.id;

  return (
    <div
      onClick={() => onSelect(item)}
      className={`group border sm:rounded-2xl rounded-lg sm:px-4 sm:py-3 px-2 py-1.5 cursor-pointer text-center bg-white
      ${
        isActive
          ? "border-primary shadow-md"
          : "border-gray-200 hover:border-primary"
      }`}
    >
      <div className="h-[70px] flex items-center justify-center mb-3">
        {item.logo && (
          <AppImage
            src={`https://gadiyadekho-media.s3.ap-south-1.amazonaws.com/Web-Media/Images/new-vehicle/${item.logo}`}
            alt={item.name}
            width={80}
            height={80}
            className="object-contain"
          />
        )}
      </div>

      <p className={`sm:text-[15px] text-[14px] w-full truncate font-semibold ${isActive ? "text-primary" : "text-black"}`}>
        {item.name}
      </p>
    </div>
  );
};

// ===================== LIST ITEM =====================
const ListItem = ({ item, selected, onSelect }: any) => {
  const isActive = selected == item.name || selected == item.id;

  return (
    <div
      onClick={() => onSelect(item)}
      className="p-4 max-sm:px-2 border-b border-[#E1E8ED] cursor-pointer flex justify-between items-center hover:bg-primary/5 text-primary rounded-md"
    >
      <div className="flex items-center gap-2">
        <input
          type="radio"
          checked={isActive}
          readOnly
          className="radio radio-primary radio-sm"
        />
        <span>{item.name || item}</span>
      </div>

      <LuChevronRight className="text-2xl" />
    </div>
  );
};

// ===================== MAIN COMPONENT =====================
const CommonSelectModal = ({
  open,
  onClose,
  title,
  list,
  loading,
  onSelect,
  onBack,
  emptyText,
  type = "list",
  selected,
}: Props) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredList = useMemo(() => {
    if (!searchTerm) return list;

    return list.filter((item: any) => {
      const name = (item?.name || item || "").toLowerCase();
      return name.includes(searchTerm.toLowerCase());
    });
  }, [searchTerm, list]);

  return (
    <Modal
      show={open}
      onHide={onClose}
      size={type === "list" ? "md" : "lg"}
      centered
    >
      <div className="flex flex-col h-[80vh] p-4 sm:p-6 bg-[#F8F9FF] rounded-2xl">
        <ModalHeader title={title} onClose={onClose} onBack={onBack} />

        <SearchInput
          value={searchTerm}
          onChange={(e: any) => setSearchTerm(e.target.value)}
          title={title}
        />

        <div className="flex-1 overflow-y-auto">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="p-4 border-b border-[#E1E8ED] ">
                <div className="h-8 bg-gray-200 rounded animate-pulse" />
              </div>
            ))
          ) : filteredList.length === 0 ? (
            <div className="h-[300px] flex items-center justify-center text-red-500">
              {emptyText || "No data found"}
            </div>
          ) : type === "grid" ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 sm:gap-4 gap-2">
              {filteredList.map((item: any) => (
                <GridItem
                  key={item.id}
                  item={item}
                  selected={selected}
                  onSelect={onSelect}
                />
              ))}
            </div>
          ) : (
            filteredList.map((item: any) => (
              <ListItem
                key={item.id || item}
                item={item}
                selected={selected}
                onSelect={onSelect}
              />
            ))
          )}
        </div>
      </div>
    </Modal>
  );
};

export default CommonSelectModal;
