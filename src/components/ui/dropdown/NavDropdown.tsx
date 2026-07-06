"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { RiArrowDownSLine } from "react-icons/ri";
import type { DropdownItem } from "@/shared/types";

type NavDropdownProps = {
  label: string;
  items: DropdownItem[];
  className?: string;
};

const NavDropdown: React.FC<NavDropdownProps> = ({
  label,
  items,
  className = "",
}) => {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLUListElement | null>(null);

  const toggle = useCallback(() => setOpen((v) => !v), []);
  const close = useCallback(() => setOpen(false), []);

  // close on outside click
  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (
        !buttonRef.current?.contains(e.target as Node) &&
        !menuRef.current?.contains(e.target as Node)
      ) {
        close();
      }
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [close]);

  // keyboard handling
  const onButtonKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
      // focus first menu item after open will be handled in effect below
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      // focus next tick
      setTimeout(() => {
        const first = menuRef.current?.querySelector<HTMLElement>('button[role="menuitem"], a[role="menuitem"]');
        first?.focus();
      }, 0);
    } else if (e.key === "Escape") {
      close();
      buttonRef.current?.focus();
    }
  };

  // close on Escape from menu
  const onMenuKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      buttonRef.current?.focus();
    }
  };

  // ensure aria-expanded synced
  const ariaExpanded = open ? "true" : "false";

  return (
    <div className={`relative group py-1 hidden md:inline ${className}`}>
      {/* Dropdown Button */}
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={ariaExpanded}
        aria-controls={`nav-dropdown-${label.replace(/\s+/g, "-").toLowerCase()}`}
        onClick={toggle}
        onKeyDown={onButtonKeyDown}
        role="menuitem" // child of menubar must be menuitem
        className="relative inline-flex items-center gap-1 text-xs xl:text-[16px] text-gray-800
          hover:text-primary focus:text-primary active:text-primary
          group-hover:text-primary
          outline-none border-none cursor-pointer"
      >
        <span className="truncate">{label}</span>
        <RiArrowDownSLine className="text-[18px]" aria-hidden />
        <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-primary transition-all duration-300 group-hover:w-full" />
      </button>

      {/* Dropdown Menu */}
      <div
        className={`absolute left-0 top-full z-41 bg-white shadow-lg rounded-md ${open ? "block" : "hidden"}`}
        role="presentation"
      >
        <ul
          id={`nav-dropdown-${label.replace(/\s+/g, "-").toLowerCase()}`}
          ref={menuRef}
          className="list-none m-0 p-0"
          role="menu"
          aria-label={`${label} submenu`}
          onKeyDown={onMenuKeyDown}
        >
          {items.map((item, index) => (
            <li key={index} role="none">
              {item.onClick ? (
                <button
                  role="menuitem"
                  onClick={(e) => {
                    // if the item intentionally prevents navigation (open modal)
                    item.onClick?.(e as unknown as React.MouseEvent);
                    close();
                  }}
                  tabIndex={0}
                  className="block w-full text-left px-4 py-2 text-[14px] text-gray-800 hover:text-primary relative
                    before:absolute before:inset-0 before:bg-primary/10 before:scale-x-0 before:origin-left
                    before:transition-transform before:duration-300 hover:before:scale-x-100"
                >
                  <span className="relative z-10 whitespace-nowrap">{item.label}</span>
                </button>
              ) : (
                <Link
                  href={item.href ?? "#"}
                  role="menuitem"
                  tabIndex={0}
                  onClick={() => close()}
                  className="block px-4 py-2 text-[14px] text-gray-800 hover:text-primary relative
                    before:absolute before:inset-0 before:bg-primary/10 before:scale-x-0 before:origin-left
                    before:transition-transform before:duration-300 hover:before:scale-x-100"
                >
                  <span className="relative z-10 whitespace-nowrap">{item.label}</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default NavDropdown;
