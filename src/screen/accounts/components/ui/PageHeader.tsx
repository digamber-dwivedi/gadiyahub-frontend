"use client";

import Link from "next/link";
import { FaBars } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { useMediaQuery } from "usehooks-ts";
import { openSidebar } from "@/redux/slices/accountUiSlice";

type Breadcrumb = {
  label: string;
  href?: string;
};

interface PageHeaderProps {
  title: string;
  breadcrumbs?: Breadcrumb[];
  rootLabel?: string;
  rootHref?: string;
}

export const PageHeader = ({
  title,
  breadcrumbs = [],
  rootLabel = "Accounts",
  rootHref = "/account",
}: PageHeaderProps) => {
  const dispatch = useDispatch();
  const isMobile = useMediaQuery("(max-width: 1023px)");

  return (
    <div className="flex  gap-2 flex-row items-center justify-between mb-3">
      {/* ===== Left ===== */}
      <h2 className="text-lg sm:text-xl font-extrabold text-gray-800">
        {title}
      </h2>
      {isMobile ? (
        <button
          onClick={() => dispatch(openSidebar())}
          className="p-2 rounded-md bg-gray-100"
        >
          <FaBars />
        </button>
      ) : (
        breadcrumbs.length > 0 && (
          <nav className="text-xs sm:text-sm text-gray-600">
            <ol className="flex flex-wrap items-center gap-1">
              <li>
                <Link href={rootHref} className="hover:text-primary">
                  {rootLabel}
                </Link>
              </li>
              <span className="mx-1 text-gray-400">/</span>

              {breadcrumbs.map((item, index) => (
                <li key={index} className="flex items-center gap-1">
                  {item.href ? (
                    <Link href={item.href} className="hover:text-primary">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-gray-800">{item.label}</span>
                  )}
                  {index < breadcrumbs.length - 1 && (
                    <span className="mx-1 text-gray-400">/</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )
      )}
    </div>
  );
};
