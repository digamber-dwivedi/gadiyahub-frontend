// types/navigation.ts

import { IconType } from "react-icons";

export type DropdownItem = {
  label: string;
  href: string;
  onClick?: (e: React.MouseEvent) => void;
};
export type NavMainItem =
  | {
      type: "link";
      icon: React.ComponentType<React.SVGProps<SVGSVGElement>>; // 👈 yaha change
      label: string;
      href: string;
    }
  | {
      type: "dropdown";
      label: string;
      items: DropdownItem[];
    };

export type SecondaryNavButton = {
  icon: IconType;
  label: string;
  href: string;
};
