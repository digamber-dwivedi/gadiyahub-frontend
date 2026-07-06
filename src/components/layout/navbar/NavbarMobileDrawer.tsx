import { NavButton, NavDropdown } from "@/components/ui";
import { NAV_MAIN } from "@/shared/constants";
import { NavMainItem } from "@/shared/types";

export function isDropdown(
  item: NavMainItem
): item is Extract<NavMainItem, { type: "dropdown" }> {
  return item.type === "dropdown";
}

import React from "react";

const NavbarMobileDrawer = () => {
  return (
    <aside className="drawer-side z-10 lg:hidden">
      <label htmlFor="nav-drawer" className="drawer-overlay"></label>
      <ul className="menu p-4 w-64 min-h-full bg-white text-primary">
        {NAV_MAIN.map((item, index) =>
          isDropdown(item) ? (
            <li key={index}>
              <NavDropdown label={item.label} items={item.items} />
            </li>
          ) : (
            <li key={index}>
              <NavButton label={item.label} href={item.href} />
            </li>
          )
        )}
      </ul>
    </aside>
  );
};
export default NavbarMobileDrawer;
