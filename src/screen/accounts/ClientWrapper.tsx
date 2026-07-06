"use client";

import { useEffect } from "react";
import { useMediaQuery } from "usehooks-ts";
import { useDispatch, useSelector } from "react-redux";
import AccountSidebar from "./AccountSidebar";
import { closeSidebar } from "@/redux/slices/accountUiSlice";

export default function ClientWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useDispatch();
  const isMobile = useMediaQuery("(max-width: 1023px)");

  const showSidebar = useSelector(
    (state: any) => state.accountUi.isSidebarOpen,
  );

  // desktop pe sidebar auto close
  useEffect(() => {
    if (!isMobile) {
      dispatch(closeSidebar());
    }
  }, [isMobile, dispatch]);

  return (
    <div className="relative flex">
      {/* ===== Sidebar ===== */}
      {(!isMobile || showSidebar) && (
        <div className="w-full lg:w-1/4">
          <AccountSidebar onLinkClick={() => dispatch(closeSidebar())} />
        </div>
      )}

      {/* ===== Content ===== */}
      {(!isMobile || !showSidebar) && (
        <div className="w-full lg:w-3/4 bg-gray-50 p-3">{children}</div>
      )}
    </div>
  );
}
