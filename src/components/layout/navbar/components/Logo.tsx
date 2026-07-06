import Link from "next/link";
import Image from "next/image";
import React from "react";
const Logo: React.FC = () => (
  <span className="md:w-35 lg:w-40 w-25 ml-2 relative z-7">
    <Link href="/" aria-label="Home">
      <Image
        src="/assets/logo.svg"
        alt="Logo"
        width={350}
        height={40}
        priority
        className="w-full md:!h-[45px] !h-[40px]"
      />
    </Link>
  </span>
);

export default Logo;
