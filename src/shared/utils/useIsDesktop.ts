"use client";
import React, { useMemo, useState } from "react";
import { useMediaQuery } from "usehooks-ts";
export default function useIsDesktop(breakpoint = 1024) {
  const query = useMemo(() => `(min-width: ${breakpoint}px)`, [breakpoint]);
  const [isMounted, setIsMounted] = useState(false);
  const matches = useMediaQuery(query);
  React.useEffect(() => {
    setIsMounted(true);
  }, []);
  return isMounted ? matches : false;
}
