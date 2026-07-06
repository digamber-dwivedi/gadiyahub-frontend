"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    // Har route change par page top se start hoga
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}
