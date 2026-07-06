"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { skipToken } from "@reduxjs/toolkit/query";
import DeleteAccount from "./components/DeleteAccount";
import { MEDIA_BASE } from "@/shared/constants";
import { MdKeyboardArrowDown, MdKeyboardArrowRight } from "react-icons/md";
import { userApi } from "@/api-client/accoount";
import { useSelector } from "react-redux";
import { ProfileData } from "@/shared/constants/data/ProfileData";

const AccountSidebar = ({ onLinkClick }: { onLinkClick?: () => void }) => {
  const { user: userData } = useSelector((state: any) => state.auth);
  const userId = userData?.userId;

  const pathname = usePathname();
  const router = useRouter();

  const [openSub, setOpenSub] = useState<string | null>(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  const handleNavigate = (path: string) => {
    if (path === "delete-account") return setShowDeletePopup(true);
    router.push(path);
    onLinkClick?.();
  };

  const { data, isLoading } = userApi.getUserById(
    userId ? { userId } : skipToken,
  );
  const user = data?.data?.userDetail;
  const email = data?.data?.email || "";

  const avatar =
    user?.profilePic &&
    !user?.profilePic.startsWith("data:") &&
    !user?.profilePic.startsWith("http")
      ? `${MEDIA_BASE.ACCOUNT}${user.profilePic}`
      : user?.profilePic || "/avatar.png";

  return (
    <div className="w-full bg-white  border-r-2  border-gray-100 p-4 lg:sticky top-6 h-fit">
      {/* ================= PROFILE ================= */}
      <div className="flex items-center gap-4 pb-4 mb-4 border-b border-gray-200">
        {/* ---------- AVATAR ---------- */}
        <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
          {isLoading ? (
            <span className="skeleton w-14 h-14 rounded-full bg-gray-200" />
          ) : (
            <Image
              src={avatar}
              alt="avatar"
              width={56}
              height={56}
              className="object-cover w-full h-full"
            />
          )}
        </div>

        {/* ---------- NAME + EMAIL ---------- */}
        <div className="flex-1 space-y-1">
          {isLoading ? (
            <>
              <span className="skeleton block h-4 w-32 rounded bg-gray-200" />
              <span className="skeleton block h-3 w-44 rounded bg-gray-200" />
            </>
          ) : (
            <>
              <span className="block text-sm font-semibold text-gray-900 capitalize">
                {user?.firstName} {user?.lastName}
              </span>
              <span className="block text-xs text-gray-500 truncate">
                {email}
              </span>
            </>
          )}
        </div>
      </div>

      {/* ================= MENU ================= */}
      <nav className="space-y-2">
        {ProfileData.map((link, i) => {
          const Icon = link.icon;
          const isActive =
            "keys" in link && link.keys && pathname.includes(link.keys);

          /* ---------- SINGLE LINK ---------- */
          if ("path" in link) {
            return (
              <button
                key={i}
                onClick={() => handleNavigate(link.path)}
                className={`group flex items-center justify-between w-full cursor-pointer px-3 py-2 rounded-md transition
                ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 flex items-center justify-center rounded-md transition
                    ${
                      isActive
                        ? "bg-primary text-white"
                        : "bg-gray-100 text-primary group-hover:bg-primary/20"
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <span className="text-sm font-medium">{link.label}</span>
                </div>
                <MdKeyboardArrowRight size={18} className="text-gray-400" />
              </button>
            );
          }

          /* ---------- DROPDOWN ---------- */
          return (
            <div key={i}>
              <button
                onClick={() =>
                  setOpenSub(openSub === link.keys ? null : link.keys)
                }
                className={`group flex items-center cursor-pointer justify-between w-full px-3 py-2 rounded-md transition
                ${
                  openSub === link.keys
                    ? "bg-primary/10 text-primary"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 flex items-center justify-center rounded-md transition
                    ${
                      isActive || openSub === link.keys
                        ? "bg-primary text-white"
                        : "bg-gray-100 text-primary group-hover:bg-primary/20"
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <span className="text-sm font-medium">{link.label}</span>
                </div>
                <MdKeyboardArrowDown
                  size={18}
                  className={`text-gray-400 transition-transform ${
                    openSub === link.keys ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* ========== SUB LINKS (IMPROVED UI) ========== */}
              {openSub === link.keys && link.sub && (
                <div className="ml-3 mt-3 space-y-2">
                  {link.sub.map((s) => {
                    const isSubActive = pathname === s.path;

                    return (
                      <button
                        key={s.label}
                        onClick={() => handleNavigate(s.path)}
                        className={`group relative w-full cursor-pointer text-left px-3 py-2 rounded-md transition-all duration-200
                        ${
                          isSubActive
                            ? "bg-primary/10 text-primary font-semibold"
                            : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                        }`}
                      >
                        {/* Dot Indicator */}
                        <span
                          className={`absolute left-0 top-0 rounded-full h-full w-0.5  transition
                          ${
                            isSubActive
                              ? "bg-primary"
                              : "bg-gray-300 group-hover:bg-primary"
                          }`}
                        />
                        <span className="pl-2 text-sm tracking-wide">
                          {s.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* ================= LOGOUT ================= */}
        {/* <button
          onClick={() => setShowConfirm(true)}
          className="flex items-center cursor-pointer justify-between w-full px-3 py-2 mt-4 rounded-md text-red-600 hover:bg-red-50 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-md bg-red-100 flex items-center justify-center">
              <IoLogOut size={18} />
            </div>
            <span className="text-sm font-medium">Log Out</span>
          </div>
          <MdKeyboardArrowRight size={18} className="text-red-400" />
        </button> */}
      </nav>

      {/* <LogoutModal
        show={showConfirm}
        onConfirm={confirmLogout}
        onCancel={() => setShowConfirm(false)}
      /> */}

      <DeleteAccount
        open={showDeletePopup}
        onClose={() => setShowDeletePopup(false)}
      />
    </div>
  );
};

export default AccountSidebar;
