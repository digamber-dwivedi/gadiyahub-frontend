"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { NAV_MAIN, SECONDARY_NAV_BUTTONS } from "@/shared/constants";
import type { NavMainItem } from "@/shared/types";
import { GoChevronRight } from "react-icons/go";
import { NavDropdown } from "@/components/ui";


const MobileDrawer: React.FC<{
  closeDrawer: () => void;
  isLoggedIn: boolean;
}> = ({ closeDrawer, isLoggedIn }) => {
  return (
    <div className="drawer-side z-60 lg:!hidden">
      <label htmlFor="nav-drawer" className="drawer-overlay" />
      <ul className="menu p-4 w-[80vw] min-h-full bg-white text-primary">
        <span className="w-34 py-3 ml-2 relative z-7" onClick={closeDrawer}>
          <Link href="/">
            <Image
              src="/assets/logo.svg"
              alt="Logo"
              width={180}
              height={45}
              priority
              className="w-auto h-auto"
            />
          </Link>
        </span>

        <hr className="mb-2 border-gray-300" />

        {NAV_MAIN.map((item: NavMainItem, i) =>
          item.type === "dropdown" ? (
            <li key={item.label ?? i}>
              <NavDropdown label={item.label} items={item.items} />
            </li>
          ) : (
            <Link
              href={item.href}
              className="py-2.5 justify-between flex px-2.5 flex-nowrap items-center overflow-hidden flex-row gap-1 bg-[#F4F8FB] rounded-full mt-3"
              onClick={closeDrawer}
              key={item.label ?? i}
            >
              <div className="px-1 justify-between flex items-center">
                <item.icon className="text-primary h-4 w-4 !p-0 md:hidden" />
                <span className="ml-2 relative truncate inline-flex py-0 my-1 text-sm xl:text-[16px] group transition-colors duration-300 bg-transparent hover:bg-transparent focus:bg-transparent active:bg-transparent">
                  {item.label}
                  <span className="absolute left-0 bottom-0 h-[2px] w-0 white transition-all duration-300 group-hover:w-full" />
                </span>
              </div>
              <GoChevronRight className="text-xl font-medium p-0" />
            </Link>
          )
        )}

        {SECONDARY_NAV_BUTTONS.map((item, index) => {
          const Icon = item.icon;
          return (
            <Link
              href={item.href}
              className="py-2.5 justify-between flex px-2.5 flex-nowrap items-center overflow-hidden flex-row gap-1 bg-[#F4F8FB] rounded-full mt-3"
              onClick={closeDrawer}
              key={item.label ?? index}
            >
              <div className="px-1 justify-between flex items-center">
                <Icon className="text-primary h-4 w-4 !p-0 md:hidden" />
                <span className="ml-2 relative truncate inline-flex py-0 my-1 text-sm xl:text-[16px] group transition-colors duration-300 bg-transparent hover:bg-transparent focus:bg-transparent active:bg-transparent">
                  {item.label}
                  <span className="absolute left-0 bottom-0 h-[2px] w-0 white transition-all duration-300 group-hover:w-full" />
                </span>
              </div>
              <GoChevronRight className="text-xl font-medium p-0" />
            </Link>
          );
        })}

        {!isLoggedIn && (
          <div className="flex gap-3 w-full flex-col sm:hidden mt-4">
            <Link
              href="/login"
              className="btn btn-outline w-full btn-md rounded-full"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="btn btn-primary w-full bg-gradient-to-r from-primary to-secondary btn-md rounded-full"
            >
              Signup
            </Link>
          </div>
        )}
      </ul>
    </div>
  );
};

export default MobileDrawer;
