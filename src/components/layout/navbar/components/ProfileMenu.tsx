"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { APP_ROUTES, MEDIA_BASE } from "@/shared/constants";
import { skipToken } from "@reduxjs/toolkit/query";
import { IoLocationOutline } from "react-icons/io5";
import { FaCaretDown } from "react-icons/fa";
import { userApi } from "@/api-client/accoount";
import { ImProfile } from "react-icons/im";
import { MdAdd, MdChat, MdHorizontalRule } from "react-icons/md";
import { PiCarProfile, PiListHeartFill } from "react-icons/pi";
import { useSelector } from "react-redux";
import LocationModal from "@/components/comman/LocationModal";

interface Props {
  onLogoutConfirm: () => void;
}

const ProfileMenu: React.FC<Props> = ({ onLogoutConfirm }) => {
  const { user: userAuth } = useSelector((state: any) => state.auth);
  const selectedCity = useSelector((state: any) => state.location.city);

  const isLoggedIn = !!userAuth?.userId && !!userAuth?.accessToken;
  const userId = userAuth?.userId;

  const { data, isLoading } = userApi.getUserById(
    userId ? { userId } : skipToken,
  );

  const user = data?.data?.userDetail;

  /* ================= MODAL STATE ================= */
  const [open, setOpen] = useState(false);
  const openModal = () => setOpen(true);
  const closeModal = () => setOpen(false);

  /* ================= DROPDOWN STATE ================= */
  const [isOpen, setIsOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  /* ================= USER DATA ================= */
  const displayName =
    `${user?.firstName ?? ""} ${user?.lastName ?? ""}`.trim() || "Guest";

  const initial = displayName.charAt(0)?.toUpperCase() || "G";

  const avatar = useMemo(() => {
    const pic = user?.profilePic;
    if (!pic) return "";
    if (pic.startsWith("data:") || pic.startsWith("http")) return pic;
    return `${MEDIA_BASE.ACCOUNT}${pic}`;
  }, [user?.profilePic]);

  /* ================= CLOSE HANDLER ================= */
  const handleClose = () => {
    setIsOpen(false);
    setChatOpen(false);
  };

  /* ================= OUTSIDE CLICK ================= */
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        handleClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen]);

  /* ================= NOT LOGGED IN ================= */

  return !isLoggedIn ? (
    <>
      <Link
        href="/login"
        className="btn btn-primary shadow-md rounded-full h-fit !py-1"
      >
        Login
      </Link>
      {open && <LocationModal close={closeModal} />}
    </>
  ) : (
    <>
      <div className="flex items-center gap-2 relative z-20 flex-shrink-0">
        {/* ================= LOCATION ================= */}
        <div
          onClick={openModal}
          className="text-primary flex items-center gap-1 lg:hidden cursor-pointer"
        >
          <IoLocationOutline className="text-lg" />

          <span className="sm:max-w-[200px] max-w-[70px] truncate max-[390px]:hidden">
            {selectedCity?.name || "Select City"}
          </span>

          <FaCaretDown className="text-lg max-[400px]:hidden" />
        </div>

        {/* ================= PROFILE DROPDOWN ================= */}
        <div
          ref={dropdownRef}
          className={`dropdown dropdown-end ${isOpen ? "dropdown-open" : ""}`}
        >
          {/* Avatar Button */}
          <div
            role="button"
            onClick={() => setIsOpen((p) => !p)}
            className="btn m-1 rounded-full w-9 h-9 p-0 flex items-center justify-center bg-gray-100 overflow-hidden"
          >
            {isLoading ? (
              <span className="skeleton w-full h-full rounded-full bg-gray-200" />
            ) : avatar ? (
              <Image
                src={avatar}
                alt="avatar"
                width={40}
                height={40}
                className="object-cover w-full h-full"
              />
            ) : (
              <span className="w-full h-full rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-lg">
                {initial}
              </span>
            )}
          </div>

          {/* ================= DROPDOWN CONTENT ================= */}
          {isOpen && (
            <div className="dropdown-content bg-white rounded-md mt-1 shadow-lg border border-gray-200 w-72 sm:w-78 p-3 space-y-1">
              {/* USER INFO */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
                  {isLoading ? (
                    <span className="skeleton w-full h-full rounded-full bg-gray-200" />
                  ) : avatar ? (
                    <Image
                      src={avatar}
                      alt="avatar"
                      width={56}
                      height={56}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <span className="w-full h-full rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-lg">
                      {initial}
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  {isLoading ? (
                    <>
                      <span className="skeleton block h-4 w-32 rounded mb-2 bg-gray-200" />
                      <span className="skeleton block h-3 w-40 rounded bg-gray-200" />
                    </>
                  ) : (
                    <>
                      <p className="font-semibold text-gray-900 truncate">
                        {displayName}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {data?.data?.email || "No email available"}
                      </p>
                    </>
                  )}
                </div>
              </div>

              <hr className="border-gray-200" />

              {/* MENU */}
              <Link
                href={APP_ROUTES.ACCOUNT}
                onClick={handleClose}
                className="flex items-center gap-3 rounded-sm p-2 hover:bg-gray-100"
              >
                <ImProfile size={20} className="text-primary" />
                <div>
                  <p className="text-[14px] font-medium">My Profile</p>
                  <p className="text-[12px] text-gray-500">Account Settings</p>
                </div>
              </Link>

              <Link
                href={APP_ROUTES.VEHICLE_LIST}
                onClick={handleClose}
                className="flex items-center gap-3 p-2 hover:bg-gray-100"
              >
                <PiCarProfile size={22} className="text-primary" />
                <div>
                  <p className="text-[14px] font-medium">My Vehicles</p>
                  <p className="text-[12px] text-gray-500">
                    Post & Manage Vehicles
                  </p>
                </div>
              </Link>

              {/* CHAT ACCORDION */}
              <div>
                <button
                  onClick={() => setChatOpen((p) => !p)}
                  className="w-full flex items-center gap-3 p-2 hover:bg-gray-100 cursor-pointer"
                >
                  <MdChat size={20} className="text-primary" />
                  <div className="flex-1 text-left">
                    <p className="text-[14px] font-medium">Chat</p>
                    <p className="text-[12px] text-gray-500">Buyer & Seller</p>
                  </div>
                  {chatOpen ? <MdHorizontalRule /> : <MdAdd />}
                </button>

                {chatOpen && (
                  <div className="ml-4 mt-1 space-y-1">
                    <Link
                      href={APP_ROUTES.BUYER_CHAT_LIST}
                      onClick={handleClose}
                      className="block p-2 text-[13px] hover:bg-gray-50"
                    >
                      Buyer Chat
                    </Link>

                    <Link
                      href={APP_ROUTES.SELLER_CHAT_LIST}
                      onClick={handleClose}
                      className="block p-2 text-[13px] hover:bg-gray-50"
                    >
                      Seller Chat
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href={APP_ROUTES.WISHLIST}
                onClick={handleClose}
                className="flex items-center gap-3 p-2 hover:bg-gray-100"
              >
                <PiListHeartFill size={22} className="text-primary" />
                <div>
                  <p className="text-[14px] font-medium">Wishlist</p>
                  <p className="text-[12px] text-gray-500">Saved Vehicles</p>
                </div>
              </Link>

              <hr className="border-gray-200" />

              <button
                onClick={() => {
                  handleClose();
                  onLogoutConfirm();
                }}
                className="w-full py-2 rounded-md text-sm font-semibold bg-primary text-white hover:bg-primary/90 cursor-pointer"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ================= LOCATION MODAL ================= */}
      {open && <LocationModal close={closeModal} />}
    </>
  );
};

export default ProfileMenu;
