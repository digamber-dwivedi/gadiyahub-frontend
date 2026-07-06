"use client";
import React from "react";
import { NavButton, NavDropdown } from "@/components/ui";
import type { NavMainItem } from "@/shared/types";
import { NAV_MAIN } from "@/shared/constants";

const DesktopNav: React.FC<{ onOpenEarlyAccess: () => void }> = ({
  onOpenEarlyAccess,
}) => {
  return (
    <ul
      className="flex gap-2 xl:gap-3 items-center max-lg:hidden"
      role="menubar"
      aria-label="Main navigation"
    >
      {NAV_MAIN.map((item: NavMainItem, i) =>
        item.type === "dropdown" ? (
          <li key={item.label ?? i} role="none">
            <NavDropdown
              label={item.label}
              items={item.items.map((subItem) => ({
                ...subItem,
              }))}
            />
          </li>
        ) : (
          <li role="none" key={item.label ?? i}>
            <NavButton label={item.label} href={item.href} />
          </li>
        )
      )}
    </ul>
  );
};

export default DesktopNav;
