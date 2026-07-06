"use client";

import React, { useState } from "react";
import { IoLocationOutline } from "react-icons/io5";
import { FaCaretDown } from "react-icons/fa";

import { SECONDARY_NAV_BUTTONS } from "@/shared/constants";
import { SecondaryNavButton } from "@/shared/types";
import { NavButton } from "@/components/ui";

import { useSelector } from "react-redux";
import dynamic from "next/dynamic";

const LocationModal = dynamic(
  () => import("@/components/comman/LocationModal"),
  { ssr: false },
);

const SecondaryNav = () => {
  const [open, setOpen] = useState(false);

  const selectedCity = useSelector((state:any) => state.location.city);

  const openModal = () => setOpen(true);
  const closeModal = () => setOpen(false);

  return (
   <div className="bg-primary max-lg:hidden "> 
   <nav className=" flex justify-between container max-xl:max-w-[1280px] w-full px-3 mx-auto">
        {/* left nav buttons */}
        <ul className="flex py-1 gap-4">
          {SECONDARY_NAV_BUTTONS.map((item: SecondaryNavButton, index) => (
            <li key={index}>
              <NavButton label={item.label} href={item.href} color="white" />
            </li>
          ))}
        </ul>

        {/* location selector */}
        <div
          onClick={openModal}
          className="text-white flex items-center gap-1 cursor-pointer"
        >
          <IoLocationOutline className="text-lg" />

          <span className="max-w-[200px] truncate">
            {selectedCity?.name || "Select location"}
          </span>

          <FaCaretDown className="text-lg" />
        </div>
      </nav>

      {/* modal render only when clicked */}
      {open && <LocationModal close={closeModal} />}
    </div>
  );
};

export default SecondaryNav;
