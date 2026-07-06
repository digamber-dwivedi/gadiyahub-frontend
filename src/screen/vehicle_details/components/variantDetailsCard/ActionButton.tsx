import React from "react";
import Link from "next/link";
import { FaAngleDoubleRight } from "react-icons/fa";

const ActionButton = ({
  href,
  text,
  outline = false,
}: {
  href: string;
  text: string;
  outline?: boolean;
}) => (
  <Link
    href={href}
    className={`btn btn-primary rounded-full btn-md relative group overflow-hidden flex text-nowrap w-[47%] sm:w-[49%] ${outline ? "btn-outline" : ""}`}
  >
    {text} <FaAngleDoubleRight />
  </Link>
);

export default ActionButton;
